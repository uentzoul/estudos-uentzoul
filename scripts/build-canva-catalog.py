#!/usr/bin/env python3
"""Build lightweight, searchable Canva catalog from the public Drive originals.

Original PPTX and embedded fonts are temporary; only cover WebP and metadata are published.
"""
import concurrent.futures as cf
import html
import io
import json
import os
import re
import struct
import subprocess
import tempfile
import time
import zipfile
from pathlib import Path
from collections import Counter
import requests
from defusedxml import ElementTree as ET
from PIL import Image, ImageStat
from langdetect import DetectorFactory, detect_langs

DetectorFactory.seed = 0
ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets/canva-catalog"
NS = {"p":"http://schemas.openxmlformats.org/presentationml/2006/main","a":"http://schemas.openxmlformats.org/drawingml/2006/main"}
OVERRIDES = {
  "1b5Fl-Mp3yER8wmX1bPHpWBxZ_GufWi96": [
    "Projeto de Psicologia",
    "Psychology Project"
  ],
  "1k_U5Gtw41DVBQ-9-wQK-kcayoTolTNN3": [
    "Mindfulness na Saúde Mental e Recuperação",
    "Mindfulness in Mental Health & Recovery"
  ],
  "1AVQ4kPnI-X3wm7Z9dMmFfC1RM5pbzpXk": [
    "Entendendo a Sobrecarga Mental",
    "Understanding Mental Clutter"
  ],
  "1GdH6PIroOAeioEpIR4zb_Sod7wmPm2c-": [
    "Psicologia das Decisões de Negócios",
    "Psychology of Business Decisions"
  ]
}

def title_case(s):
    s = re.sub(r"\s+", " ", s).strip(" .:–—")
    return s[0].upper()+s[1:] if s else s

def text_shapes(z, number=1):
    pres = ET.fromstring(z.read("ppt/presentation.xml"))
    sz = pres.find("p:sldSz", NS)
    W, H = int(sz.get("cx")), int(sz.get("cy"))
    root = ET.fromstring(z.read(f"ppt/slides/slide{number}.xml"))
    rows = []
    for sp in root.findall(".//p:sp",NS):
        tx = sp.find("p:txBody",NS)
        if tx is None: continue
        text = " ".join("".join(t.text or "" for t in p.findall(".//a:t",NS)) for p in tx.findall("a:p",NS))
        text = re.sub(r"\s+"," ",text).strip()
        if not text: continue
        sizes = [float(n.get("sz"))/100 for n in tx.iter() if (n.get("sz") or "").isdigit()]
        tr = sp.find("p:spPr/a:xfrm",NS)
        o = tr.find("a:off",NS) if tr is not None else None
        ext = tr.find("a:ext",NS) if tr is not None else None
        x,y = (int(o.get("x"))/W,int(o.get("y"))/H) if o is not None else (0,.5)
        w,h = (int(ext.get("cx"))/W,int(ext.get("cy"))/H) if ext is not None else (.5,.1)
        rows.append(dict(text=text,size=max(sizes,default=18),x=x,y=y,w=w,h=h))
    return rows

def is_heading(t):
    return (3<=len(t)<=150 and not re.search(r"lorem ipsum|www\.|https?://|@|^(presented by|by |apresentado por|por:|author:|page \d|slide \d|página \d|thank you|obrigad[oa]|nome do autor|your name)\b",t,re.I)
            and not re.fullmatch(r"[\d\W]+",t) and len(t.split())<=19)

def get_title(z):
    texts=[]
    for number in range(1, min(5,len([n for n in z.namelist() if re.fullmatch(r"ppt/slides/slide\d+\.xml",n)]))+1):
        try: rows=text_shapes(z,number)
        except Exception: continue
        texts.extend(x["text"] for x in rows if not re.search(r"lorem ipsum",x["text"],re.I))
        if number==1: first=rows
    first=locals().get("first",[])
    candidates=[r for r in first if is_heading(r["text"])]
    if not candidates: return next((t for t in texts if is_heading(t)),"")," ".join(texts)[:12000]
    main=max(candidates,key=lambda r:r["size"]*(1 if r["y"]<.78 else .65))
    chosen=[r for r in candidates if r["size"]>=main["size"]*.50 and abs(r["y"]-main["y"])<.45]
    for r in candidates:
        if r in chosen: continue
        above=main["y"]-r["y"]>=0 and main["y"]-r["y"]-r["h"]<.13
        overlap=min(main["x"]+main["w"],r["x"]+r["w"])-max(main["x"],r["x"])>-.03
        if above and overlap and r["size"]>=main["size"]*.30 and len(r["text"].split())<=5 and not re.search(r"^(primary clinic|clinic|school|university|universidade|company|brand)",r["text"],re.I):
            chosen.append(r)
    chosen.sort(key=lambda r:(round(r["y"]/.035),r["x"]))
    parts=[]
    for r in chosen:
        t=r["text"]
        if not any(t.casefold()==p.casefold() or t.casefold() in p.casefold() for p in parts):parts.append(t)
    title=" ".join(parts) or main["text"]
    if len(title)>135:title=main["text"]
    if title.isupper():title=title.title()
    return title_case(title)," ".join(texts)[:12000]

def download(id,dest,expected):
    url="https://drive.usercontent.google.com/download"
    for attempt in range(4):
        try:
            with requests.get(url,params={"id":id,"export":"download","confirm":"t"},stream=True,timeout=(15,100),headers={"User-Agent":"PsicoTeca-catalog/1.0"}) as r:
                r.raise_for_status()
                total=0
                with dest.open("wb") as f:
                    for chunk in r.iter_content(131072):
                        total+=len(chunk)
                        if total>55_000_000:raise ValueError("arquivo excede limite")
                        f.write(chunk)
                if total!=expected or not zipfile.is_zipfile(dest):raise ValueError("arquivo diferente do original")
                return
        except Exception:
            if attempt==3:raise
            time.sleep(2**attempt)

def extract_fonts(z,folder):
    folder.mkdir()
    for name in z.namelist():
        if not name.startswith("ppt/fonts/") or not name.endswith(".fntdata"):continue
        raw=z.read(name)
        if len(raw)<12 or len(raw)>12_000_000:continue
        size=struct.unpack_from("<I",raw,4)[0]
        sf=raw[-size:] if 12<=size<=len(raw)-12 else raw
        if sf[:4] not in (b"\x00\x01\x00\x00",b"OTTO"):continue
        count=struct.unpack_from(">H",sf,4)[0]
        if count>256 or 12+16*count>len(sf):continue
        allowed=True
        for i in range(count):
            tag,_,off,length=struct.unpack_from(">4sIII",sf,12+16*i)
            if tag==b"OS/2":
                if length<10 or off+length>len(sf) or struct.unpack_from(">H",sf,off+8)[0]&0x0202:allowed=False
        if allowed:(folder/(Path(name).stem+(".otf" if sf[:4]==b"OTTO" else ".ttf"))).write_bytes(sf)

def save_image(image,dest):
    image=image.convert("RGB")
    if min(image.size)<70 or max(ImageStat.Stat(image).stddev)<1.0:raise ValueError("miniatura vazia")
    image.thumbnail((800,800),Image.Resampling.LANCZOS)
    image.save(dest,"WEBP",quality=92,method=4)

def render_cover(z,ppt,tmp,dest):
    fonts=tmp/"fonts";extract_fonts(z,fonts)
    conf=tmp/"fonts.conf"
    conf.write_text('<?xml version="1.0"?><!DOCTYPE fontconfig SYSTEM "urn:fontconfig:fonts.dtd"><fontconfig><include ignore_missing="yes">/etc/fonts/fonts.conf</include><dir>'+html.escape(str(fonts))+'</dir><cachedir>'+html.escape(str(tmp/"fontcache"))+'</cachedir></fontconfig>')
    env=dict(os.environ,FONTCONFIG_FILE=str(conf),SAL_USE_VCLPLUGIN="svp")
    try:
        subprocess.run(["libreoffice","-env:UserInstallation="+(tmp/"lo").as_uri(),"--headless","--convert-to",'pdf:impress_pdf_Export:{"PageRange":{"type":"string","value":"1"}}',"--outdir",str(tmp),str(ppt)],env=env,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,timeout=85,check=True)
        subprocess.run(["pdftoppm","-f","1","-l","1","-scale-to","800","-png","-singlefile",str(ppt.with_suffix(".pdf")),str(tmp/"cover")],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,timeout=30,check=True)
        with Image.open(tmp/"cover.png") as im:save_image(im,dest)
        return "rendered"
    except Exception:
        # Only use a real, nonblank embedded preview, then Drive as last resort.
        try:
            with Image.open(io.BytesIO(z.read("docProps/thumbnail.jpeg"))) as im:save_image(im,dest)
            return "embedded"
        except Exception:pass
        response=requests.get("https://drive.google.com/thumbnail",params={"id":ppt.stem,"sz":"w800"},timeout=25)
        response.raise_for_status()
        with Image.open(io.BytesIO(response.content)) as im:save_image(im,dest)
        return "drive"

def process(row,prior):
    id=row["id"]
    if not re.fullmatch(r"[A-Za-z0-9_-]{10,100}",id):raise ValueError("identificador inválido")
    if prior and prior.get("complete") and prior.get("preview") and (OUT/prior["preview"]).is_file() and prior.get("bytes")==row["bytes"]:return dict(prior,cached=True)
    with tempfile.TemporaryDirectory(prefix="canva-cover-") as td:
        tmp=Path(td);ppt=tmp/(id+".pptx");download(id,ppt,row["bytes"])
        with zipfile.ZipFile(ppt) as z:
            if len(z.infolist())>15000 or sum(x.file_size for x in z.infolist())>350_000_000:raise ValueError("PPTX excessivamente grande")
            title,context=get_title(z)
            if id in OVERRIDES:title=OVERRIDES[id][1]
            preview=id+".webp"
            try: source=render_cover(z,ppt,tmp,OUT/preview)
            except Exception as e:preview=None;source="unavailable";print(f"Cover error {id}: {type(e).__name__}",flush=True)
            return dict(id=id,bytes=row["bytes"],originalTitle=title,context=context,preview=preview,previewSource=source)

def translate_rows(rows):
    import argostranslate.package as package
    import argostranslate.translate as translate
    languages={}
    try:
        package.update_package_index()
        choices=package.get_available_packages()
        for lang in ("en","es","fr"):
            model=next((x for x in choices if x.from_code==lang and x.to_code=="pt"),None)
            if model:
                try:
                    package.install_from_path(model.download())
                    languages[lang]=True
                except Exception as e:print(f"Translation package {lang}: {type(e).__name__}",flush=True)
    except Exception as e:print("Translation setup:",type(e).__name__,flush=True)
    for row in rows:
        if row.pop("cached",False):continue
        title=row.get("originalTitle","")
        context=row.pop("context","")
        if not title:row["title"]="Apresentação sem título";row["complete"]=False;continue
        if row["id"] in OVERRIDES:
            row["title"]=OVERRIDES[row["id"]][0];row["translation"]="verified"
        else:
            try:
                # Prefer the cover's language when confidently identified; otherwise use slide text.
                a=detect_langs(title);b=detect_langs(context or title)
                lang=a[0].lang if a[0].prob>.93 and len(title.split())>=4 else b[0].lang
            except Exception:lang="unknown"
            if lang=="pt":row["title"]=title_case(title);row["translation"]="original-pt"
            elif lang in languages:
                try:
                    value=translate.translate(title,lang,"pt").strip()
                    if not value:raise ValueError()
                    row["title"]=title_case(value);row["translation"]="automatic-pt"
                except Exception:row["title"]=title_case(title);row["translation"]="pending"
            else:row["title"]=title_case(title);row["translation"]="pending"
        row["title"]=row["title"][:140]
        row["originalTitle"]=title[:180]
        row["complete"]=bool(row.get("preview") and row["translation"]!="pending")
    return rows

def main():
    OUT.mkdir(parents=True,exist_ok=True)
    raw=(ROOT/"meu-espaco.html").read_text()
    catalog=json.loads(re.search(r"const ptDriveCatalog=(\[[^\n]+\]);",raw).group(1))
    old=OUT/"catalog.json"
    previous={x["id"]:x for x in json.loads(old.read_text()).get("items",[])} if old.exists() else {}
    results={};failures=[]
    with cf.ThreadPoolExecutor(max_workers=4) as pool:
        tasks={pool.submit(process,row,previous.get(row["id"])):row for row in catalog}
        for n,future in enumerate(cf.as_completed(tasks),1):
            row=tasks[future]
            try:results[row["id"]]=future.result()
            except Exception as e:
                failures.append(row["id"]);print(f"Failed {row['id']}: {type(e).__name__}: {e}",flush=True)
                if row["id"] in previous:results[row["id"]]=dict(previous[row["id"]],cached=True)
            print(f"{n}/{len(catalog)} processed",flush=True)
    rows=translate_rows([results[x["id"]] for x in catalog if x["id"] in results])
    counts=Counter(x.get("translation","unknown") for x in rows)
    summary={"total":len(catalog),"processed":len(rows),"previews":sum(bool(x.get("preview")) for x in rows),"translated":sum(x.get("translation") in ("verified","original-pt","automatic-pt") for x in rows),"downloadFailures":failures}
    old.write_text(json.dumps({"summary":summary,"items":rows},ensure_ascii=False,indent=2)+"\n")
    print(summary,dict(counts),flush=True)
    if os.getenv("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"],"a") as f:f.write("### Catálogo Canva\n"+ "\n".join(f"- {k}: {v}" for k,v in summary.items())+"\n")
    if len(rows)!=len(catalog) or summary["previews"]!=len(catalog) or summary["translated"]!=len(catalog):print("Catálogo parcial: reexecute o workflow para recuperar as entradas pendentes.",flush=True)

if __name__=="__main__":main()
