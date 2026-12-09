#!/usr/bin/env python3
"""Describe each Canva thumbnail with an open-vocabulary vision-language model."""
import argparse
import json
import re
from pathlib import Path
from PIL import Image, ImageStat

ROOT = Path(__file__).resolve().parents[1]
CAT = ROOT / "assets/canva-elements"
VISION = "florence-community/Florence-2-base-ft"
TRANSLATION = "Helsinki-NLP/opus-mt-tc-big-en-pt"
VERSION = 2
PROMPT = "<MORE_DETAILED_CAPTION>"

def targets():
    data = json.loads((CAT / "index.json").read_text(encoding="utf-8"))
    items = [a for a in data["items"] if a["category"] in ("Ilustrações", "Ícones e detalhes")]
    if not items or len({a["id"] for a in items}) != len(items):
        raise RuntimeError("Catálogo vazio ou com IDs duplicados")
    return sorted(items, key=lambda a: a["id"])

def open_image(path):
    with Image.open(path) as original:
        img = original.convert("RGBA")
        alpha = img.getchannel("A")
        if not alpha.getbbox():
            raise ValueError("Miniatura vazia")
        img = img.crop(alpha.getbbox())
        alpha = img.getchannel("A")
        mean = ImageStat.Stat(img.convert("L"), mask=alpha).mean[0]
        bg = (48,48,48,255) if mean > 195 else (245,245,245,255)
        # Give the drawing breathing room without distorting its aspect ratio.
        side = max(img.size) + max(12, round(max(img.size)*.12))
        canvas = Image.new("RGBA", (side, side), bg)
        canvas.alpha_composite(img, ((side-img.width)//2,(side-img.height)//2))
        return canvas.convert("RGB")

def clean(text):
    return re.sub(r"\s+", " ", str(text)).strip(" .\n\t")

def make_entry(english, portuguese):
    en, pt = clean(english), clean(portuguese)
    if not en or not pt:
        raise ValueError("Descrição visual vazia")
    # Remove boilerplate without discarding the subject, style, action or detail.
    title = re.sub(r"^(?:a imagem|esta imagem|a ilustração|esta ilustração|o desenho|a figura)\s+(?:mostra|representa|apresenta|retrata|é de|é uma representação de|é um desenho de|é uma ilustração de)\s+", "", pt, flags=re.I)
    if len(title) > 220:
        # Use a complete sentence where possible; otherwise cut at a word boundary.
        prefix = title[:220]
        stop = max(prefix.rfind(". "), prefix.rfind("; "))
        title = prefix[:stop] if stop >= 65 else prefix.rsplit(" ",1)[0]
    title = title.strip(" .,;:")
    title = title[:1].upper() + title[1:]
    if not title:
        raise ValueError("Nome vazio")
    return {"title":title,"description":pt,"tags":[pt,en]}

def describe(shard, shards, output):
    import torch
    from transformers import AutoProcessor, Florence2ForConditionalGeneration, MarianMTModel, MarianTokenizer
    torch.set_num_threads(min(4,torch.get_num_threads()))
    all_items = targets()
    items = all_items[shard::shards]
    processor = AutoProcessor.from_pretrained(VISION)
    model = Florence2ForConditionalGeneration.from_pretrained(VISION).eval()
    translator = MarianMTModel.from_pretrained(TRANSLATION).eval()
    tokenizer = MarianTokenizer.from_pretrained(TRANSLATION)
    results = {}
    with torch.inference_mode():
        for offset in range(0,len(items),8):
            batch = items[offset:offset+8]
            images = [open_image(CAT/"thumbs"/(a["id"]+".webp")) for a in batch]
            inputs = processor(text=[PROMPT]*len(batch),images=images,return_tensors="pt",padding=True)
            tokens = model.generate(**inputs,max_new_tokens=100,num_beams=2,do_sample=False)
            raw = processor.batch_decode(tokens,skip_special_tokens=False)
            captions = [clean(processor.post_process_generation(value,task=PROMPT,image_size=img.size)[PROMPT]) for value,img in zip(raw,images)]
            if any(not caption for caption in captions) or len(captions)!=len(batch):
                raise RuntimeError("Modelo retornou descrição incompleta")
            encoded = tokenizer(captions,return_tensors="pt",padding=True,truncation=True,max_length=256)
            translated = translator.generate(**encoded,max_new_tokens=144,num_beams=2)
            pt = tokenizer.batch_decode(translated,skip_special_tokens=True)
            if len(pt)!=len(batch):
                raise RuntimeError("Tradução incompleta")
            for a,en,translation in zip(batch,captions,pt):
                results[a["id"]] = make_entry(en,translation)
            if offset%80==0:
                print(f"Lote {shard}: {len(results)}/{len(items)} imagens descritas",flush=True)
    if len(results)!=len(items):
        raise RuntimeError("Lote incompleto")
    output.parent.mkdir(parents=True,exist_ok=True)
    output.write_text(json.dumps(results,ensure_ascii=False,separators=(",",":")),encoding="utf-8")

def merge(folder):
    expected = {a["id"] for a in targets()}
    combined = {}
    for file in sorted(folder.rglob("part-*.json")):
        data = json.loads(file.read_text(encoding="utf-8"))
        if set(data)&set(combined):
            raise ValueError("IDs duplicados entre lotes")
        for key,value in data.items():
            if not value.get("title") or not value.get("description") or not value.get("tags"):
                raise ValueError("Metadado incompleto: "+key)
        combined.update(data)
    if set(combined)!=expected:
        raise RuntimeError(f"Cobertura incompleta: {len(combined)}/{len(expected)}")
    dest = CAT/"visual-tags.json"
    payload = {"version":VERSION,"model":VISION,"translation":TRANSLATION,"analyzed":len(expected),"tagged":len(combined),"items":combined}
    dest.write_text(json.dumps(payload,ensure_ascii=False,separators=(",",":"))+"\n",encoding="utf-8")
    print(f"Catálogo completo: {len(combined)} imagens descritas individualmente",flush=True)

def main():
    p=argparse.ArgumentParser()
    p.add_argument("--shard",type=int,default=0)
    p.add_argument("--shards",type=int,default=1)
    p.add_argument("--output",type=Path)
    p.add_argument("--merge",type=Path)
    args=p.parse_args()
    if args.merge:
        merge(args.merge)
    else:
        if not args.output or not 0<=args.shard<args.shards:
            p.error("Lote inválido")
        describe(args.shard,args.shards,args.output)

if __name__=="__main__":
    main()
