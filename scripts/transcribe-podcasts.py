#!/usr/bin/env python3
"""Generate actual timestamped transcripts and RMS envelopes from public podcast audio."""
import argparse
import html
import json
import os
import re
import tempfile
import urllib.request
from pathlib import Path

import numpy as np
from faster_whisper import WhisperModel
from faster_whisper.audio import decode_audio

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://swseibmqoetnuctxyusj.supabase.co/storage/v1/object/public/study-podcasts/"
SUBJECTS = ("avaliacao", "familia", "grupos", "meta", "social", "tcc")
SR = 16000


def timestamp(seconds):
    ms = max(0, round(seconds * 1000))
    return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d}.{ms % 1000:03d}"


def write_atomic(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    temp = path.with_suffix(path.suffix + ".tmp")
    temp.write_text(data, encoding="utf-8")
    temp.replace(path)


def peaks(wav):
    step = 0.05
    window = round(step * SR)
    padded = np.pad(wav, (0, (-len(wav)) % window))
    rms = np.sqrt(np.mean(padded.reshape(-1, window) ** 2, axis=1))
    scale = max(float(np.quantile(rms, .95)), .025)
    values = np.round(np.clip(rms / scale, 0, 1), 3).tolist()
    return json.dumps({"step": step, "values": values}, separators=(",", ":")) + "\n"


def split_cues(segments):
    """Keep phrase-sized captions aligned to actual recognized word timestamps."""
    cues = []
    for seg in segments:
        words = [w for w in (seg.words or []) if w.word.strip() and w.end > w.start]
        if not words:
            if seg.text.strip() and seg.end > seg.start:
                cues.append((seg.start, seg.end, seg.text.strip()))
            continue
        group = []
        for word in words:
            if group and (word.end - group[0].start > 7 or word.start - group[-1].end > .8 or len(group) >= 18):
                cues.append((group[0].start, group[-1].end, "".join(w.word for w in group).strip()))
                group = []
            group.append(word)
            if len(group) >= 5 and re.search(r"[.!?…]$", word.word.strip()):
                cues.append((group[0].start, group[-1].end, "".join(w.word for w in group).strip()))
                group = []
        if group:
            cues.append((group[0].start, group[-1].end, "".join(w.word for w in group).strip()))
    return [(a, b, t) for a, b, t in cues if b > a and t]


def speaker_labels(wav, cues, encoder):
    """Conservative two-voice acoustic clustering; omit uncertain labels."""
    if encoder is None:
        return [""] * len(cues)
    try:
        from sklearn.cluster import KMeans
        from sklearn.metrics import silhouette_score
        embeddings, indices = [], []
        for i, (a, b, _) in enumerate(cues):
            if b - a < 1.6:
                continue
            clip = wav[max(0, int(a*SR)):min(len(wav), int(b*SR))]
            if len(clip) < SR or float(np.sqrt(np.mean(clip**2))) < .004:
                continue
            vector = encoder.embed_utterance(clip)
            if np.all(np.isfinite(vector)):
                embeddings.append(vector)
                indices.append(i)
        if len(embeddings) < 16:
            return [""] * len(cues)
        X = np.asarray(embeddings)
        clustering = KMeans(n_clusters=2, random_state=0, n_init=10).fit(X)
        group = clustering.labels_
        if min(np.bincount(group)) < max(4, len(group)*.1):
            return [""] * len(cues)
        if silhouette_score(X, group, metric="cosine", sample_size=min(400,len(X)), random_state=0) < .23:
            return [""] * len(cues)
        centers = clustering.cluster_centers_
        centers /= np.maximum(np.linalg.norm(centers, axis=1, keepdims=True), 1e-9)
        labels = [""] * len(cues)
        first = int(group[0])
        for idx, vec, label in zip(indices, X, group):
            similarities = centers @ (vec / max(float(np.linalg.norm(vec)), 1e-9))
            if abs(float(similarities[0] - similarities[1])) >= .08:
                labels[idx] = "Voz 1" if int(label) == first else "Voz 2"
        return labels
    except Exception as exc:
        print("Identificação de vozes indisponível:", type(exc).__name__, flush=True)
        return [""] * len(cues)


def transcribe(model, encoder, path, output):
    if not re.fullmatch(r"(avaliacao|familia|grupos|meta|social|tcc)/[A-Za-z0-9_-]+\.(m4a|mp3|wav|ogg)", path):
        raise ValueError("Invalid manifest path")
    dest = output / Path(path).with_suffix(".vtt")
    waveform = dest.with_suffix(".peaks.json")
    if dest.exists() and waveform.exists():
        print("Preservado:", path, flush=True)
        return
    with tempfile.TemporaryDirectory() as directory:
        audio = Path(directory) / Path(path).name
        req = urllib.request.Request(BASE + path, headers={"User-Agent":"PsicoTeca-transcription/1.0"})
        with urllib.request.urlopen(req, timeout=120) as resp, audio.open("wb") as handle:
            while chunk := resp.read(1024 * 1024):
                handle.write(chunk)
        wav = decode_audio(str(audio), sampling_rate=SR)
        if len(wav) < SR:
            raise ValueError("Audio too short")
        if not waveform.exists():
            write_atomic(waveform, peaks(wav))
        if dest.exists():
            return
        segments, _ = model.transcribe(wav, language="pt", beam_size=3, vad_filter=True,
                                        word_timestamps=True, condition_on_previous_text=False)
        cues = split_cues(segments)
        if not cues:
            raise ValueError("No speech recognized")
        labels = speaker_labels(wav, cues, encoder)
        lines = ["WEBVTT", "", "NOTE Transcrição automática; tempos aproximados e vozes estimadas quando possível.", ""]
        for (a,b,t), label in zip(cues, labels):
            lines.append(f"{timestamp(a)} --> {timestamp(b)}")
            escaped = html.escape(t, quote=False).replace("--&gt;", "—&gt;")
            lines.append(f"<v {label}>{escaped}</v>" if label else escaped)
            lines.append("")
        write_atomic(dest, "\n".join(lines) + "\n")
        print("Gerado:", path, len(cues), "trechos", flush=True)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--subject", choices=SUBJECTS, required=True)
    parser.add_argument("--out", type=Path, default=ROOT / "transcricoes")
    args = parser.parse_args()
    manifest = json.loads((ROOT / "scripts/podcast-audio-manifest.json").read_text(encoding="utf-8"))
    model = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=min(4, os.cpu_count() or 2))
    encoder = None
    try:
        import torch
        from resemblyzer import VoiceEncoder
        torch.set_num_threads(1)
        encoder = VoiceEncoder(device="cpu", verbose=False)
    except Exception as exc:
        print("Vozes não serão rotuladas:", type(exc).__name__, flush=True)
    failures = []
    for path in manifest:
        if path.split("/")[0] != args.subject:
            continue
        try:
            transcribe(model, encoder, path, args.out)
        except Exception as exc:
            failures.append(path)
            print("Falhou:", path, str(exc), flush=True)
    if failures:
        raise SystemExit("Falhas: " + ", ".join(failures))


if __name__ == "__main__":
    main()
