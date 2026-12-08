#!/usr/bin/env python3
"""Cache licensed existing tracks on the website, with original attribution."""
import concurrent.futures as cf
import hashlib
import html
import json
import os
from pathlib import Path
import re
import subprocess
import tempfile
import time
from urllib.parse import quote
import requests
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/"assets/focus-audio"
ROWS=json.loads((ROOT/"scripts/focus-audio-sources.json").read_text())
UA="PsicoTeca/1.0 (educational website; estudospsico.com.br; caching attributed Creative Commons audio)"
def fetch(row,dst):
    name=row["file"].replace(" ","_")
    h=hashlib.md5(name.encode()).hexdigest()
    original="https://upload.wikimedia.org/wikipedia/commons/"+h[0]+"/"+h[:2]+"/"+quote(name)
    if row.get("provider")=="freesound":
        # The public CC0 preview is enough for ambient playback; no account or API key.
        response=requests.get(row["url"],headers={"User-Agent":UA},timeout=(15,30))
        response.raise_for_status()
        page=html.unescape(response.text).replace("\\/","/")
        sid=str(row["soundId"])
        matches=re.findall(r'https?://(?:cdn\.|www\.)?freesound\.org/previews/\d+/'+sid+r'_\d+-(?:hq|lq)\.(?:mp3|ogg)',page)
        urls=sorted(set(matches),key=lambda u:("-hq.mp3" not in u,"-hq" not in u))
        if not urls:raise RuntimeError("Prévia pública Freesound não localizada")
    else:
        urls=list(dict.fromkeys([row["url"],*row.get("fallbackUrls",[]),original,"https://commons.wikimedia.org/wiki/Special:FilePath/"+quote(name)]))
    errors=[]
    for url in urls:
        for attempt in range(2):
            try:
                with requests.get(url,headers={"User-Agent":UA},stream=True,timeout=(15,60)) as r:
                    r.raise_for_status()
                    if "text/html" in r.headers.get("Content-Type",""):raise ValueError("HTML em vez de áudio")
                    total=0
                    with dst.open("wb") as f:
                        for chunk in r.iter_content(131072):
                            total+=len(chunk)
                            if total>100_000_000:raise ValueError("Arquivo excede 100 MB")
                            f.write(chunk)
                if total<1000:raise ValueError("Arquivo vazio")
                probe(dst)
                return url
            except Exception as e:
                errors.append(str(e)[:180]);time.sleep(2)
    raise RuntimeError("; ".join(errors[-3:]))
def probe(path):
    data=json.loads(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration:stream=codec_type,codec_name","-of","json",str(path)],timeout=30))
    duration=float(data["format"]["duration"])
    if duration<=0 or not any(x["codec_type"]=="audio" for x in data.get("streams",[])):raise ValueError("Áudio inválido")
    return duration
def process(row):
    id=row["id"]
    if not re.fullmatch("[a-z0-9-]+",id):raise ValueError("ID inválido")
    target=OUT/(id+".mp3")
    if target.exists():
        duration=probe(target)
        return {**row,"file":target.name,"originalFile":row["file"],"duration":round(duration,2),"bytes":target.stat().st_size,"conversion":"MP3"}
    with tempfile.TemporaryDirectory() as td:
        src=Path(td)/"original.audio";dest=Path(td)/"optimized.mp3"
        url=fetch(row,src);duration=probe(src)
        # Only the replacement track is trimmed; preserve the other original recordings.
        fast_start=id=="jazz-brunch"
        audio_filter=["-af","silenceremove=start_periods=1:start_duration=0.08:start_threshold=-45dB:start_silence=0.04"] if fast_start else (["-af","lowpass=f=3800,acompressor=threshold=0.10:ratio=2:attack=15:release=220,volume=0.65"] if id=="cafe-quiet" else [])
        subprocess.run(["ffmpeg","-nostdin","-hide_banner","-loglevel","error","-y","-i",str(src),"-map","0:a:0","-vn",*audio_filter,"-c:a","libmp3lame","-b:a","96k" if fast_start or not row.get("group") else "128k","-ar","44100","-ac","2",str(dest)],timeout=180,check=True)
        actual=probe(dest)
        if fast_start and (actual>duration+1.5 or duration-actual>12):
            # A failed trim must not make an otherwise valid licensed track unavailable.
            subprocess.run(["ffmpeg","-nostdin","-hide_banner","-loglevel","error","-y","-i",str(src),"-map","0:a:0","-vn","-c:a","libmp3lame","-b:a","96k","-ar","44100","-ac","2",str(dest)],timeout=180,check=True)
            actual=probe(dest)
        if actual>duration+1.5 or duration-actual>(12 if fast_start else 1.5):raise ValueError("Duração alterada além do limite")
        dest.replace(target)
        return {**row,"file":target.name,"originalFile":row["file"],"sourceUrl":url,"duration":round(actual,2),"bytes":target.stat().st_size,"conversion":"MP3"}
def main():
    OUT.mkdir(parents=True,exist_ok=True)
    items={};failed=[]
    with cf.ThreadPoolExecutor(max_workers=3) as pool:
        jobs={pool.submit(process,r):r for r in ROWS}
        for f in cf.as_completed(jobs):
            row=jobs[f]
            try:
                item=f.result();items[row["id"]]=item;print(row["id"],item["bytes"],"bytes",flush=True)
            except Exception as e:failed.append(row["id"]);print("Falha:",row["id"],e,flush=True)
    if not items:raise RuntimeError("Nenhuma faixa acessível")
    (OUT/"catalog.json").write_text(json.dumps({"items":[items[r["id"]] for r in ROWS if r["id"] in items],"pending":failed},ensure_ascii=False,indent=2)+"\n")
    print(f"{len(items)}/{len(ROWS)} faixas verificadas; pendentes: {failed}",flush=True)
if __name__=="__main__":main()
