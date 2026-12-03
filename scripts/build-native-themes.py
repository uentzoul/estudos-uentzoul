#!/usr/bin/env python3
"""Build actual theme layouts, with rendered master graphics and editable text fields."""
import concurrent.futures as cf
import hashlib, io, json, os, re, subprocess, tempfile, time, zipfile, struct, html, sys
from pathlib import Path
import requests
from PIL import Image
from pptx import Presentation
from pptx.oxml.ns import qn
from lxml import etree
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/"assets/native-themes"
A="http://schemas.openxmlformats.org/drawingml/2006/main"
LABEL={"title":"Título","ctrTitle":"Título","subTitle":"Subtítulo","body":"Texto","obj":"Conteúdo","pic":"Imagem","chart":"Gráfico","tbl":"Tabela","dgm":"Diagrama","media":"Mídia"}
IGNORE={"dt","ftr","sldNum","hdr"}
def child(n,k):return n.find(qn(k)) if n is not None else None
def first(*args):return next((x for x in args if x is not None and x!=""),None)
def ph_type(sh):
    nodes=sh._element.xpath(".//p:ph")
    return nodes[0].get("type","obj") if nodes else "obj"
def title_pt(n):
    n=n or "Layout"
    for a,b in [("Title with Picture","Título com imagem"),("Content with Picture","Conteúdo com imagem"),("Agenda with Picture","Agenda com imagem"),("Title and Content","Título e conteúdo"),("Section Header","Cabeçalho de seção"),("Two Content","Dois conteúdos"),("Comparison","Comparação"),("Blank","Em branco"),("Title","Título"),("Content","Conteúdo"),("Picture","Imagem"),("Agenda","Agenda")]:
        if n.lower().startswith(a.lower()):return b+n[len(a):]
    return n
def download(row,dest):
    for attempt in range(3):
        try:
            with requests.get("https://drive.usercontent.google.com/download",params={"id":row["id"],"export":"download","confirm":"t"},stream=True,timeout=(15,45)) as r:
                r.raise_for_status()
                with dest.open("wb") as f:
                    for chunk in r.iter_content(131072):f.write(chunk)
            if dest.stat().st_size!=row["bytes"] or not zipfile.is_zipfile(dest):raise ValueError("Arquivo privado ou tamanho diferente do original")
            return
        except Exception:
            if attempt==2:raise
            time.sleep(2**attempt)
def theme_data(master):
    theme=None
    for rel in master.part.rels.values():
        if rel.reltype.endswith("/theme") and not rel.is_external:theme=etree.fromstring(rel.target_part.blob);break
    colors={"dk1":"000000","lt1":"FFFFFF","dk2":"333333","lt2":"EEEEEE"}
    if theme is not None:
        for n in theme.xpath(".//a:clrScheme/*",namespaces={"a":A}):
            if len(n):colors[etree.QName(n).localname]=n[0].get("lastClr") or n[0].get("val") or "000000"
    clr=child(master._element,"p:clrMap")
    if clr is not None:
        for k,v in clr.attrib.items():colors[k]=colors.get(v,v)
    else:colors.update(tx1=colors["dk1"],tx2=colors["dk2"],bg1=colors["lt1"],bg2=colors["lt2"])
    fonts={}
    for k in ("major","minor"):
        n=theme.find(".//{"+A+"}"+k+"Font/{"+A+"}latin") if theme is not None else None
        fonts[k]=n.get("typeface","Arial") if n is not None else "Arial"
    return first(master._element.cSld.get("name"),theme.get("name") if theme is not None else None),colors,fonts
def props(sh):
    tx=child(sh._element,"p:txBody") if sh is not None else None
    pp=child(child(tx,"a:p"),"a:pPr");lp=child(child(tx,"a:lstStyle"),"a:lvl1pPr");rp=child(child(child(tx,"a:p"),"a:r"),"a:rPr")
    return [x for x in (rp,child(pp,"a:defRPr"),child(lp,"a:defRPr")) if x is not None],[x for x in (pp,lp) if x is not None],child(tx,"a:bodyPr")
def placeholder(sh,layout,master,W,H,colors,fonts):
    k=ph_type(sh)
    if k in IGNORE:return None
    try:x,y,w,h=map(float,(sh.left,sh.top,sh.width,sh.height))
    except Exception:return None
    if w<=0 or h<=0:return None
    ls=next((p for p in layout.placeholders if p.placeholder_format.idx==sh.placeholder_format.idx),None)
    ms=next((p for p in master.placeholders if ph_type(p)==k or k in ("title","ctrTitle") and ph_type(p)=="title" or k in ("obj","body","subTitle") and ph_type(p)=="body"),None)
    style=child(child(child(master._element,"p:txStyles"),"p:titleStyle" if k in ("title","ctrTitle") else "p:bodyStyle" if k in ("body","obj","subTitle") else "p:otherStyle"),"a:lvl1pPr")
    runs=[];paras=[];bodies=[]
    for p in (sh,ls,ms):
        rs,ps,body=props(p);runs+=rs;paras+=ps
        if body is not None:bodies.append(body)
    if style is not None:
        paras.append(style);rr=child(style,"a:defRPr")
        if rr is not None:runs.append(rr)
    def attr(nodes,key,default):return first(*(n.get(key) for n in nodes),default)
    sz=float(attr(runs,"sz","3600" if k in ("title","ctrTitle") else "2000"))/100
    font=first(*(n.get("typeface") for r in runs for n in [child(r,"a:latin")] if n is not None),"+mj-lt" if k in ("title","ctrTitle") else "+mn-lt")
    if font.startswith("+"):font=fonts["major" if font.startswith("+mj") else "minor"]
    color="000000"
    for r in runs:
        fill=child(r,"a:solidFill")
        if fill is not None and len(fill):
            c=fill[0];v=c.get("val","");color=colors.get(v,v) if etree.QName(c).localname=="schemeClr" else v
            if not re.fullmatch("[0-9a-fA-F]{6}",color or ""):color="000000"
            break
    align={"ctr":"center","r":"right","just":"justify","l":"left"}.get(attr(paras,"algn","l"),"left")
    anchor={"ctr":"center","b":"bottom"}.get(attr(bodies,"anchor","t"),"top")
    l=int(attr(bodies,"lIns","91440"));r=int(attr(bodies,"rIns","91440"));t=int(attr(bodies,"tIns","45720"));b=int(attr(bodies,"bIns","45720"))
    x=max(0,x+l);y=max(0,y+t);w=min(max(1,w-l-r),W-x);h=min(max(1,h-t-b),H-y)
    if w<=0 or h<=0:return None
    return dict(x=x/W*100,y=y/H*100,w=w/W*100,h=h/H*100,size=max(.35,min(30,sz*12700/W*100)),color="#"+color.lower(),pptFamily=font,pptBold=attr(runs,"b","0") in ("1","true"),pptItalic=attr(runs,"i","0") in ("1","true"),pptWrap=attr(bodies,"wrap","square")!="none",pptAnchor=anchor,align=align,role="title" if k in ("title","ctrTitle") else "subtitle" if k=="subTitle" else "content",placeholder="Clique para adicionar "+LABEL.get(k,"conteúdo").lower(),placeholderType=k)
def extract_fonts(src,folder):
    folder.mkdir()
    with zipfile.ZipFile(src) as z:
        for name in z.namelist():
            if not name.startswith("ppt/fonts/") or not name.endswith(".fntdata"):continue
            raw=z.read(name)
            if not 12<=len(raw)<=12000000:continue
            size=struct.unpack_from("<I",raw,4)[0];sf=raw[-size:] if 12<=size<=len(raw)-12 else raw
            if sf[:4] not in (b"\x00\x01\x00\x00",b"OTTO"):continue
            count=struct.unpack_from(">H",sf,4)[0]
            if count>256 or 12+16*count>len(sf):continue
            ok=True
            for i in range(count):
                tag,_,off,length=struct.unpack_from(">4sIII",sf,12+16*i)
                if tag==b"OS/2" and (length<10 or off+length>len(sf) or struct.unpack_from(">H",sf,off+8)[0]&0x0202):ok=False
            if ok:(folder/(Path(name).stem+(".otf" if sf[:4]==b"OTTO" else ".ttf"))).write_bytes(sf)
def render(ppt,tmp,env,stem,width,count):
    subprocess.run(["libreoffice","-env:UserInstallation="+(tmp/("lo-"+stem)).as_uri(),"--headless","--convert-to","pdf","--outdir",str(tmp),str(ppt)],env=env,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,timeout=180,check=True)
    pdf=ppt.with_suffix(".pdf");info=subprocess.check_output(["pdfinfo",str(pdf)],text=True)
    actual=int(re.search(r"^Pages:\s+(\d+)",info,re.M).group(1))
    if actual!=count:raise ValueError(f"render incompleto: {actual}/{count}")
    subprocess.run(["pdftoppm","-scale-to",str(width),"-png",str(pdf),str(tmp/stem)],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,timeout=900,check=True)
    files=sorted(tmp.glob(stem+"-*.png"),key=lambda p:int(p.stem.rsplit("-",1)[-1]))
    if len(files)!=count:raise ValueError("contagem de imagens divergente")
    return files
def bg(file,directory):
    with Image.open(file) as im:
        im=im.convert("RGB")
        if min(im.size)<100:raise ValueError("imagem inválida")
        out=io.BytesIO();im.save(out,"WEBP",lossless=True,method=4)
    data=out.getvalue();name=hashlib.sha256(data).hexdigest()[:32]+".webp";(directory/name).write_bytes(data)
    return directory.name+"/"+name
def preview(file,directory,name):
    with Image.open(file) as im:
        im=im.convert("RGB");im.thumbnail((800,800),Image.Resampling.LANCZOS);im.save(directory/name,"WEBP",quality=93,method=4)
    return directory.name+"/"+name
def process(row,source):
    id=row["id"]
    if not re.fullmatch("[A-Za-z0-9_-]{10,100}",id):raise ValueError("ID inválido")
    with tempfile.TemporaryDirectory(prefix="native-theme-") as td:
        tmp=Path(td);src=tmp/"source.pptx";download(row,src)
        with zipfile.ZipFile(src) as z:
            if len(z.infolist())>15000 or sum(x.file_size for x in z.infolist())>300000000:raise ValueError("PPTX inválido")
        prs=Presentation(src);W,H=prs.slide_width,prs.slide_height
        if abs(W/H-16/9)>.015:raise ValueError("proporção não suportada sem deformação")
        for el in list(prs.slides._sldIdLst):
            prs.part.drop_rel(el.rId);prs.slides._sldIdLst.remove(el)
        layouts=[];names=[]
        for master in prs.slide_masters:
            name,colors,fonts=theme_data(master)
            if name:names.append(name)
            for layout in master.slide_layouts:
                slide=prs.slides.add_slide(layout);ph=[p for sh in slide.placeholders if (p:=placeholder(sh,layout,master,W,H,colors,fonts)) is not None]
                layouts.append(dict(title=title_pt(layout.name),originalTitle=layout.name,placeholders=ph))
        if not layouts or len(layouts)>160:raise ValueError("layouts ausentes ou excessivos")
        blank=tmp/"background.pptx";prs.save(blank);fontdir=tmp/"fonts";extract_fonts(src,fontdir)
        conf=tmp/"fonts.conf";conf.write_text('<?xml version="1.0"?><!DOCTYPE fontconfig SYSTEM "urn:fontconfig:fonts.dtd"><fontconfig><include ignore_missing="yes">/etc/fonts/fonts.conf</include><dir>'+html.escape(str(fontdir))+'</dir><cachedir>'+html.escape(str(tmp/"fontcache"))+'</cachedir></fontconfig>')
        env=dict(os.environ,FONTCONFIG_FILE=str(conf),SAL_USE_VCLPLUGIN="svp")
        backgrounds=render(blank,tmp,env,"bg",3840,len(layouts))
        for slide in prs.slides:
            for sh in slide.placeholders:
                k=ph_type(sh)
                if k not in IGNORE and k not in ("pic","chart","tbl","dgm","media") and sh.has_text_frame:sh.text_frame.paragraphs[0].text=LABEL.get(k,"Conteúdo")
        pp=tmp/"preview.pptx";prs.save(pp);covers=render(pp,tmp,env,"pv",800,len(layouts))
        directory=OUT/source;directory.mkdir(parents=True,exist_ok=True)
        for i,l in enumerate(layouts):
            l["background"]=bg(backgrounds[i],directory);l["preview"]=preview(covers[i],directory,id+"-"+str(i+1)+".webp")
        title=next((n for n in names if n.lower() not in ("office theme","office","tema do office","default theme")),None) or (names[0] if names else Path(row["file"]).stem)
        ci=next((i for i,l in enumerate(layouts) if l["originalTitle"].lower() in ("title","title slide","título")),0)
        return dict(id=id,title=title,originalTitle=title,preview=layouts[ci]["preview"],layouts=layouts,sourceFile=row["file"])
def main():
    source=sys.argv[1] if len(sys.argv)>1 else "powerpoint"
    expected={"powerpoint":49,"google":12}
    if source not in expected:raise ValueError("origem inválida")
    rows=json.loads((ROOT/"scripts"/(source+"-themes.json")).read_text());results={};errors=[]
    if len(rows)!=expected[source] or len({r["id"] for r in rows})!=len(rows):raise ValueError("quantidade de temas divergente")
    OUT.mkdir(parents=True,exist_ok=True)
    target=OUT/(source+".json")
    def verify_item(item):
        for layout in item["layouts"]:
            for k in ("preview","background"):
                with Image.open(OUT/layout[k]) as im:im.verify()
    # Preserve previously validated items; only retry missing themes.
    if target.exists():
        for item in json.loads(target.read_text()).get("items",[]):
            if not any(row["id"]==item["id"] for row in rows):continue
            try:verify_item(item);results[item["id"]]=item
            except Exception:pass
    todo=[row for row in rows if row["id"] not in results]
    if not todo:
        print(f"{source}: {len(results)} temas já verificados",flush=True)
        return
    with cf.ThreadPoolExecutor(max_workers=2) as pool:
        jobs={pool.submit(process,row,source):row for row in todo}
        for i,f in enumerate(cf.as_completed(jobs),1):
            row=jobs[f]
            try:
                v=f.result();verify_item(v);results[row["id"]]=v;print(f"{len(results)}/{len(rows)}: {v['title']} — {len(v['layouts'])} layouts",flush=True)
            except Exception as e:errors.append(row["file"]);print(f"Falha: {row['file']} — {e}",flush=True)
    if not results:raise RuntimeError("Nenhum tema validado.")
    if errors:print(f"Aviso: {len(errors)} temas pendentes; publicar apenas os que passaram.",flush=True)
    items=[results[r["id"]] for r in rows if r["id"] in results]
    for item in items:
        for layout in item["layouts"]:
            for k in ("preview","background"):
                with Image.open(OUT/layout[k]) as im:im.verify()
    summary={"themes":len(items),"expected":len(rows),"pending":len(rows)-len(items),"layouts":sum(len(x["layouts"]) for x in items),"bytes":sum((OUT/p).stat().st_size for p in {l[k] for item in items for l in item["layouts"] for k in ("background","preview")})}
    if summary["bytes"]>450000000:raise RuntimeError("Catálogo excede orçamento do site; não publicar.")
    (OUT/(source+".json")).write_text(json.dumps({"summary":summary,"items":items},ensure_ascii=False,indent=2)+"\n")
    print(summary)
    if os.getenv("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"],"a") as f:f.write("### Temas "+source+"\n"+"\n".join(f"- {k}: {v}" for k,v in summary.items())+"\n")
if __name__=="__main__":main()
