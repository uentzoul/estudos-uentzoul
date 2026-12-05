#!/usr/bin/env python3
"""Index existing Canva PPTX media. Publish only thumbnails and source pointers."""
import concurrent.futures as cf
import hashlib, io, json, posixpath, re, tempfile, time, zipfile
from pathlib import Path
import requests
from defusedxml import ElementTree as ET
from PIL import Image, ImageStat
import cairosvg

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/"assets/canva-elements"
THUMBS=OUT/"thumbs"
NS={"p":"http://schemas.openxmlformats.org/presentationml/2006/main","a":"http://schemas.openxmlformats.org/drawingml/2006/main","r":"http://schemas.openxmlformats.org/officeDocument/2006/relationships"}
RID="{"+NS["r"]+"}embed"
MEDIA=re.compile(r"^ppt/media/[A-Za-z0-9_.-]+\.(png|jpe?g|webp|gif|bmp|svg)$",re.I)
GENERIC=re.compile(r"^(?:image|picture|graphic|shape|object|element|imagem|figura|forma|grupo|group|rectangle|retângulo|gráfico|freeform|autoshape|photo|media|asset|svg|png|vector|ilustração|illustration)[\s_-]*\d*[\s_-]*$",re.I)
EXCLUDE=re.compile(r"\b(background|wallpaper|slide background|fundo|watermark|marca d.água|logo|logotipo|placeholder|marca registrada|qr code)\b",re.I)
LABELS=[
 (r"\b(brain|cerebro|cérebro)\b","Cérebro"),(r"\b(neuron|neurônio|neurônio|synapse|sinapse)\b","Neurônio"),
 (r"\b(heart|coração)\b","Coração"),(r"\b(meditat\w*|mindfulness)\b","Meditação"),
 (r"\b(therap\w*|terapia|counsel\w*)\b","Terapia"),(r"\b(family|família)\b","Família"),
 (r"\b(child|children|kid|criança)\b","Criança"),(r"\b(people|person|woman|man|pessoa|mulher|homem)\b","Pessoa"),
 (r"\b(book|livro)\b","Livro"),(r"\b(leaf|leaves|folha|plant|planta|flower|flor)\b","Elemento botânico"),
 (r"\b(arrow|seta)\b","Seta"),(r"\b(star|estrela|sparkle)\b","Estrela"),
 (r"\b(speech bubble|chat bubble|balão de fala)\b","Balão de fala"),(r"\b(hand|mão|hands)\b","Mãos"),
 (r"\b(puzzle|quebra.cabeça)\b","Quebra-cabeça"),(r"\b(lightbulb|light bulb|lâmpada)\b","Lâmpada"),
 (r"\b(cloud|nuvem)\b","Nuvem"),(r"\b(eye|olho)\b","Olho"),(r"\b(sun|sol)\b","Sol"),
 (r"\b(moon|lua)\b","Lua"),(r"\b(wave|onda|abstract|abstrato)\b","Detalhe abstrato"),
 (r"\b(chart|diagram|gráfico|diagrama)\b","Diagrama"),(r"\b(computer|laptop|computador)\b","Computador")
]
Image.MAX_IMAGE_PIXELS=40_000_000

def download(row,dest):
    for attempt in range(3):
        try:
            with requests.get("https://drive.usercontent.google.com/download",params={"id":row["id"],"export":"download","confirm":"t"},stream=True,timeout=(15,100),headers={"User-Agent":"PsicoTeca-elements/1.0"}) as r:
                r.raise_for_status(); total=0
                with dest.open("wb") as f:
                    for chunk in r.iter_content(131072):
                        total+=len(chunk)
                        if total>55_000_000: raise ValueError("PPTX acima do limite")
                        f.write(chunk)
                if total!=row["bytes"] or not zipfile.is_zipfile(dest): raise ValueError("PPTX diferente do original")
                return
        except Exception:
            if attempt==2: raise
            time.sleep(2**attempt)

def labels(node):
    nv=node.find(".//p:cNvPr",NS)
    if nv is None: return ""
    parts=[]
    for attr in ("descr","title","name"):
        s=re.sub(r"\s+"," ",nv.get(attr,"")).strip()
        if s and not GENERIC.fullmatch(s) and not re.fullmatch(r"[\d\W_]+",s) and not re.match(r"^(?:[a-f0-9]{12,}|[A-Za-z0-9_-]{22,})$",s) and not re.search(r"https?://|www\.|@",s):
            parts.append(s[:140])
    return " ".join(dict.fromkeys(parts))[:180]

def relations(z,slide):
    folder,name=posixpath.split(slide); path=posixpath.join(folder,"_rels",name+".rels")
    if path not in z.namelist(): return {}
    return {x.get("Id"):posixpath.normpath(posixpath.join(folder,x.get("Target",""))) if not x.get("Target","").startswith("/") else x.get("Target","").lstrip("/") for x in ET.fromstring(z.read(path)) if x.get("TargetMode")!="External"}

def svg_png(raw):
    if len(raw)>4_000_000: raise ValueError("SVG grande")
    doc=ET.fromstring(raw)
    if doc.tag.rsplit("}",1)[-1]!="svg": raise ValueError("SVG inválido")
    for el in doc.iter():
        tag=el.tag.rsplit("}",1)[-1]
        if tag.lower() in ("script","foreignobject","iframe","object","embed","audio","video"): raise ValueError("SVG incompatível")
        for k,v in el.attrib.items():
            k=k.rsplit("}",1)[-1].lower(); v=v.strip()
            if k.startswith("on") or (k=="href" and not (v.startswith("#") or re.match(r"^data:image/(png|jpeg|webp|gif);base64,",v,re.I))) or re.search(r"@import|url\s*\(\s*['\"]?(?!#)[^)]",v,re.I): raise ValueError("SVG externo")
        if tag=="style" and re.search(r"@import|url\s*\(\s*['\"]?(?!#)[^)]",el.text or "",re.I): raise ValueError("CSS externo")
    vb=(doc.get("viewBox","").replace(","," ").split())
    try:
        w,h=(float(vb[2]),float(vb[3])) if len(vb)==4 else (float(re.match(r"[\d.]+",doc.get("width","256")).group()),float(re.match(r"[\d.]+",doc.get("height","256")).group()))
        if not (w>0 and h>0): raise ValueError()
        scale=256/max(w,h); size=(max(1,round(w*scale)),max(1,round(h*scale)))
    except Exception: size=(256,256)
    return cairosvg.svg2png(bytestring=raw,output_width=size[0],output_height=size[1],unsafe=False)

def preview(raw,media):
    is_svg=media.lower().endswith(".svg")
    with Image.open(io.BytesIO(svg_png(raw) if is_svg else raw)) as src:
        if min(src.size)<24 or max(src.size)>12000: raise ValueError("imagem muito pequena ou grande")
        img=src.convert("RGBA"); img.thumbnail((256,256),Image.Resampling.LANCZOS)
    alpha=img.getchannel("A"); bbox=alpha.getbbox()
    if not bbox: raise ValueError("vazia")
    transparent=alpha.getextrema()[0]<230
    if max(ImageStat.Stat(img.convert("RGB")).stddev)<3 and not transparent: raise ValueError("cor sólida")
    return img, transparent or is_svg

def extract(z,row):
    if len(z.infolist())>15000 or sum(x.file_size for x in z.infolist())>350_000_000: raise ValueError("PPTX acima do limite")
    pres=ET.fromstring(z.read("ppt/presentation.xml")); sz=pres.find("p:sldSz",NS)
    W,H=int(sz.get("cx")),int(sz.get("cy"))
    files=sorted([n for n in z.namelist() if re.fullmatch(r"ppt/slides/slide\d+\.xml",n)],key=lambda n:int(re.search(r"(\d+)\.xml$",n)[1]))
    items={}; examined=set(); slides=0
    for slide in files:
        root=ET.fromstring(z.read(slide)); rels=relations(z,slide); slides+=1
        tree=root.find("p:cSld/p:spTree",NS)
        if tree is None: continue
        for node in tree.iter():
            if node.tag not in ("{"+NS["p"]+"}pic","{"+NS["p"]+"}sp"): continue
            if any((t.text or "").strip() for t in node.findall(".//a:t",NS)): continue
            if node.find(".//p:ph",NS) is not None: continue
            label=labels(node)
            if EXCLUDE.search(label): continue
            ext=node.find("p:spPr/a:xfrm/a:ext",NS)
            if ext is None: continue
            try:w,h=int(ext.get("cx"))/W,int(ext.get("cy"))/H
            except (ValueError,TypeError):continue
            if w<=0 or h<=0 or w*h<.00015 or (w>=.85 and h>=.85) or w*h>.72:continue
            blip=node.find("p:blipFill/a:blip",NS)
            if blip is None:blip=node.find("p:spPr/a:blipFill/a:blip",NS)
            if blip is None:continue
            svg=next((x for x in blip.iter() if x.tag.rsplit("}",1)[-1]=="svgBlip"),None)
            media=rels.get(svg.get(RID)) if svg is not None else None
            if not media or not MEDIA.fullmatch(media):media=rels.get(blip.get(RID))
            if not media or not MEDIA.fullmatch(media) or media in examined:continue
            examined.add(media)
            try:
                info=z.getinfo(media)
                if info.file_size>20_000_000:continue
                raw=z.read(media); digest=hashlib.sha256(raw).hexdigest()
                if digest in items:continue
                img,art=preview(raw,media)
                category="Ícones e detalhes" if art and (w*h<.025 or min(img.size)<70) else "Ilustrações" if art else "Fotografias e imagens"
                if not art and w*h>.5:continue
                title=next((name for pattern,name in LABELS if re.search(pattern,label,re.I)),None)
                if not title:title=label if label else ("Detalhe" if category=="Ícones e detalhes" else "Ilustração" if art else "Imagem")+" "+str(len(items)+1)
                title=title[:100]
                dest=THUMBS/(digest+".webp")
                if not dest.exists():
                    with tempfile.NamedTemporaryFile(dir=THUMBS,suffix=".webp",delete=False) as tmp: temp=Path(tmp.name)
                    try:img.save(temp,"WEBP",quality=85,method=3);temp.replace(dest)
                    finally:temp.unlink(missing_ok=True)
                items[digest]={"id":digest,"model":row["id"],"modelTitle":row["title"],"media":media,"title":title,"category":category,"keywords":label,"slide":int(re.search(r"(\d+)\.xml$",slide)[1])}
            except (ValueError,KeyError,OSError,ET.ParseError):continue
            except Exception as e:print("Unsupported asset",media,type(e).__name__,flush=True)
    return list(items.values()),slides

def process(row):
    with tempfile.TemporaryDirectory(prefix="canva-elements-") as td:
        p=Path(td)/"source.pptx";download(row,p)
        with zipfile.ZipFile(p) as z:return extract(z,row)

def main():
    THUMBS.mkdir(parents=True,exist_ok=True)
    raw=(ROOT/"meu-espaco.html").read_text()
    catalog=json.loads(re.search(r"const ptDriveCatalog=(\[[^\n]+\]);",raw).group(1))
    metadata=json.loads((ROOT/"assets/canva-catalog/catalog.json").read_text()).get("items",[])
    names={x["id"]:x["title"] for x in metadata if x.get("title")}
    for x in catalog:x["title"]=names.get(x["id"],x["title"])
    manifest=OUT/"index.json"; old=json.loads(manifest.read_text()) if manifest.exists() else {}
    cached={x["id"]:x for x in old.get("models",[])}
    old_items={}
    for item in old.get("items",[]):old_items.setdefault(item["model"],[]).append(item)
    results={};failures=[]
    pending=[]
    for row in catalog:
        prior=cached.get(row["id"])
        items=old_items.get(row["id"],[])
        if prior and prior.get("bytes")==row["bytes"] and prior.get("complete") and all((THUMBS/(a["id"]+".webp")).is_file() for a in items):
            results[row["id"]]=(items,prior["slides"])
        else:pending.append(row)
    with cf.ThreadPoolExecutor(max_workers=5) as pool:
        tasks={pool.submit(process,row):row for row in pending}
        for n,future in enumerate(cf.as_completed(tasks),1):
            row=tasks[future]
            try:results[row["id"]]=future.result()
            except Exception as e:failures.append(row["id"]);print("Failed",row["id"],type(e).__name__,str(e)[:160],flush=True)
            print(f"{n}/{len(pending)} modelos processados",flush=True)
    unique={};models=[]
    for row in catalog:
        if row["id"] not in results:continue
        items,slides=results[row["id"]]
        models.append({"id":row["id"],"bytes":row["bytes"],"slides":slides,"complete":True})
        for item in items:
            if item["id"] not in unique:unique[item["id"]]=item
    summary={"total":len(catalog),"processed":len(models),"slides":sum(x["slides"] for x in models),"elements":len(unique),"failed":failures}
    manifest.write_text(json.dumps({"summary":summary,"models":models,"items":list(unique.values())},ensure_ascii=False,separators=(",",":"))+"\n")
    print(summary,flush=True)
    if not models:raise RuntimeError("Nenhum modelo processado")
    if failures: print("Catálogo parcial; as falhas podem ser reprocessadas.",flush=True)
if __name__=="__main__":main()
