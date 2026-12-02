"""Prepare a bounded, same-origin PPTX collection for the static site.
No secrets, private data, paid APIs or runtime proxy. Only validated public files.
"""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.request import Request, urlopen, HTTPRedirectHandler, build_opener
from urllib.parse import urlsplit
from zipfile import ZipFile, ZIP_DEFLATED
from io import BytesIO
from xml.etree import ElementTree as ET
from xml.sax.saxutils import escape
import json, re, time

OUT = Path("templates-pptx")
OUT.mkdir(exist_ok=True)
INDEX = "https://raw.githubusercontent.com/ai-ppt-template/free-ppt-template/main/index.json"
MAX_FILE = 10 * 1024 * 1024
MAX_TOTAL = 70 * 1024 * 1024
MAX_EXTERNAL = 40
SLUG = re.compile(r"^[a-z0-9-]{1,100}$")
P = "http://schemas.openxmlformats.org/presentationml/2006/main"
A = "http://schemas.openxmlformats.org/drawingml/2006/main"
R = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
PR = "http://schemas.openxmlformats.org/package/2006/relationships"
CT = "http://schemas.openxmlformats.org/package/2006/content-types"
XML = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'

def allowed(url, hosts):
    u = urlsplit(url)
    return u.scheme == "https" and u.hostname in hosts and not u.username and not u.password and u.port in (None,443)

def get(url, limit, hosts):
    if not allowed(url, hosts):
        raise ValueError("unapproved URL")
    class Redirect(HTTPRedirectHandler):
        def redirect_request(self, req, fp, code, msg, headers, newurl):
            if not allowed(newurl, hosts):
                raise ValueError("unapproved redirect")
            return super().redirect_request(req,fp,code,msg,headers,newurl)
    with build_opener(Redirect()).open(Request(url,headers={"User-Agent":"Psicoteca-CC-BY-template-collection/1.0"}),timeout=7) as res:
        if int(res.headers.get("Content-Length","0")) > limit:
            raise ValueError("file too large")
        data = res.read(limit+1)
        if len(data)>limit:
            raise ValueError("file too large")
        return data

def inspect(data):
    with ZipFile(BytesIO(data)) as z:
        infos=z.infolist()
        if len(infos)>4000 or sum(x.file_size for x in infos)>100_000_000 or any(x.file_size>20_000_000 or x.flag_bits&1 for x in infos):
            raise ValueError("archive limits")
        names=z.namelist()
        if "ppt/presentation.xml" not in names or any("vbaProject" in x or x.startswith("ppt/embeddings/") for x in names):
            raise ValueError("unsupported archive")
        slides=[x for x in names if re.fullmatch(r"ppt/slides/slide\d+\.xml",x)]
        if not 1<=len(slides)<=80:
            raise ValueError("slide limit")
        # Require actual text boxes with geometry (not merely full-slide images).
        for name in slides:
            root=ET.fromstring(z.read(name))
            editable=False
            for sp in root.findall(".//{"+P+"}sp"):
                if sp.find("./{"+P+"}spPr/{"+A+"}xfrm") is not None and any((t.text or "").strip() for t in sp.findall(".//{"+A+"}t")):
                    editable=True
                    break
            if not editable:
                raise ValueError("slide lacks supported editable text")
        return len(slides)

def relationships(items):
    return XML+'<Relationships xmlns="'+PR+'">'+''.join('<Relationship Id="'+i+'" Type="'+R+'/'+t+'" Target="'+escape(target)+'"/>' for i,t,target in items)+'</Relationships>'

def shape(i,x,y,w,h,text,color,size,fill=None):
    # Slide coordinates expressed as percentages.
    X,Y,W,H=(round(x*121920),round(y*68580),round(w*121920),round(h*68580))
    f='<a:solidFill><a:srgbClr val="'+fill+'"/></a:solidFill>' if fill else '<a:noFill/>'
    return f'<p:sp><p:nvSpPr><p:cNvPr id="{i}" name="Elemento {i}"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="{X}" y="{Y}"/><a:ext cx="{W}" cy="{H}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom>{f}<a:ln><a:noFill/></a:ln></p:spPr><p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:r><a:rPr lang="pt-BR" sz="{size*100}"><a:solidFill><a:srgbClr val="{color}"/></a:solidFill></a:rPr><a:t>{escape(text)}</a:t></a:r><a:endParaRPr lang="pt-BR"/></a:p></p:txBody></p:sp>'

def group():
    return '<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>'

def own_pptx(title, palette, headings, layout):
    bg,ink,accent,soft=palette
    slides=[]
    for i,heading in enumerate([title]+headings):
        if i==0:
            if layout%2:
                objects=[shape(2,0,0,32,100,"",accent,12,accent),shape(3,38,15,54,12,"PSICOTECA",accent,17),shape(4,38,33,55,32,heading,ink,38),shape(5,38,75,55,13,"Nome · Disciplina · Data",ink,19)]
            else:
                objects=[shape(2,7,13,15,2,"",accent,12,accent),shape(3,7,20,86,10,"PSICOTECA",accent,17),shape(4,7,36,86,30,heading,ink,40),shape(5,7,76,86,12,"Nome · Disciplina · Data",ink,19)]
        else:
            objects=[shape(2,7,6,86,8,title,accent,16),shape(3,7,17,86,15,heading,ink,30),shape(4,7,36,86,1,"",accent,10,accent),shape(5,7,43,52,42,"Desenvolva os pontos principais.",ink,22,soft),shape(6,64,43,29,12,"DESTAQUE",accent,17),shape(7,64,56,29,27,"Insira um exemplo ou síntese.",ink,19)]
        slides.append(XML+f'<p:sld xmlns:p="{P}" xmlns:a="{A}" xmlns:r="{R}"><p:cSld><p:bg><p:bgPr><a:solidFill><a:srgbClr val="{bg}"/></a:solidFill><a:effectLst/></p:bgPr></p:bg><p:spTree>{group()}{"".join(objects)}</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>')
    b=BytesIO()
    with ZipFile(b,"w",ZIP_DEFLATED) as z:
        overrides='<Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>'+''.join(f'<Override PartName="/ppt/slides/slide{i}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>' for i in range(1,len(slides)+1))
        z.writestr("[Content_Types].xml",XML+f'<Types xmlns="{CT}"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>{overrides}</Types>')
        z.writestr("_rels/.rels",relationships([("rId1","officeDocument","ppt/presentation.xml")]))
        z.writestr("ppt/presentation.xml",XML+f'<p:presentation xmlns:p="{P}" xmlns:a="{A}" xmlns:r="{R}"><p:sldIdLst>'+''.join(f'<p:sldId id="{255+i}" r:id="rId{i}"/>' for i in range(1,len(slides)+1))+'</p:sldIdLst><p:sldSz cx="12192000" cy="6858000" type="screen16x9"/><p:notesSz cx="6858000" cy="9144000"/></p:presentation>')
        z.writestr("ppt/_rels/presentation.xml.rels",relationships([(f"rId{i}","slide",f"slides/slide{i}.xml") for i in range(1,len(slides)+1)]))
        for i,slide in enumerate(slides,1):
            z.writestr(f"ppt/slides/slide{i}.xml",slide)
    return b.getvalue()

def originals():
    # Genuine locally generated PPTX interchange files, clearly distinct from external assets.
    palettes=[("Editorial",("F4F0E8","262C32","A34F3C","E4D9CD")),("Botânico",("F3F6F0","233D32","42775A","DCE9DB")),("Noturno",("172638","F5F7FA","72C9CB","2F455B")),("Lavanda",("F7F3FC","35264C","7955A9","E8DDF6")),("Científico",("F2F7FC","18314E","2468A2","D5E6F7")),("Terracota",("FFF4EB","472C29","B65D42","F1D5C7"))]
    uses=[("Seminário",["Introdução","Fundamentação","Discussão","Conclusão"]),("Pesquisa",["Problema","Método","Resultados","Referências"]),("Estudo de caso",["Contexto","Demanda","Hipóteses","Conclusão"]),("Revisão",["Objetivos","Conceitos","Exemplos","Síntese"])]
    entries=[]
    for u,(use,heads) in enumerate(uses):
        for p,(style,pal) in enumerate(palettes):
            slug=f"psicoteca-{u}-{p}"
            title=f"{use} · {style}"
            data=own_pptx(title,pal,heads,p)
            count=inspect(data)
            (OUT/(slug+".pptx")).write_bytes(data)
            # Simple original raster-free cover SVG is not served through external image importer.
            entries.append({"slug":slug,"title":title,"category_name":"PPTX da Psicoteca","template_type":"presentation","slide_count":count,"tags":[use,style],"pptx_url":f"./templates-pptx/{slug}.pptx","cover":"","source":"psicoteca","palette":list(pal)})
    return entries

def candidate(row):
    try:
        slug=str(row.get("slug",""))
        if not SLUG.fullmatch(slug) or slug.startswith("psicoteca-"):
            return None
        url=row.get("pptx_url","")
        if not urlsplit(url).path.lower().endswith(".pptx"):
            return None
        data=get(url,MAX_FILE,{"cdn.ppttemplate.ai"})
        count=inspect(data)
        cover=b""
        try:
            cover=get(row.get("cover",""),350_000,{"cdn.ppttemplate.ai"})
            if not cover.startswith(b"\xff\xd8"):
                cover=b""
        except Exception:
            pass
        entry={"slug":slug,"title":str(row.get("title") or slug)[:180],"category_name":str(row.get("category_name") or "Outros")[:80],"template_type":"presentation","slide_count":count,"tags":[str(x)[:100] for x in (row.get("tags") or [])[:30]],"pptx_url":f"./templates-pptx/{slug}.pptx","cover":f"./templates-pptx/{slug}.jpg" if cover else "","source":"ppttemplate.ai"}
        return entry,data,cover
    except Exception:
        return None

def main():
    entries=originals()
    # Reuse verified cached external assets where possible; never depend on them for a release.
    cached=OUT/"index.json"
    if cached.exists():
        try:
            for row in json.loads(cached.read_text()):
                if row.get("source")!="ppttemplate.ai" or not SLUG.fullmatch(str(row.get("slug",""))):
                    continue
                name=row["slug"]; p=OUT/(name+".pptx")
                if p.exists() and p.stat().st_size<=MAX_FILE:
                    inspect(p.read_bytes())
                    entries.append(row)
        except Exception:
            pass
    external=[r for r in entries if r.get("source")=="ppttemplate.ai"]
    total=sum((OUT/(r["slug"]+".pptx")).stat().st_size for r in external)
    if len(external)<MAX_EXTERNAL:
        try:
            rows=json.loads(get(INDEX,8_000_000,{"raw.githubusercontent.com"}))
            known={r["slug"] for r in entries}
            focus={"thesis-defense":0,"education":1,"medical":2,"aesthetic-and-minimal":3,"general":4}
            rows=sorted((r for r in rows if isinstance(r,dict) and r.get("template_type")=="presentation" and r.get("slug") not in known),key=lambda r:(focus.get(r.get("category"),5),str(r.get("slug"))))[:64]
            deadline=time.monotonic()+90
            with ThreadPoolExecutor(max_workers=4) as pool:
                for start in range(0,len(rows),4):
                    if time.monotonic()>deadline or len(external)>=MAX_EXTERNAL or total>=MAX_TOTAL:
                        break
                    for result in pool.map(candidate,rows[start:start+4]):
                        if not result:
                            continue
                        row,data,cover=result
                        if len(external)>=MAX_EXTERNAL or total+len(data)+len(cover)>MAX_TOTAL:
                            continue
                        slug=row["slug"]
                        (OUT/(slug+".pptx")).write_bytes(data)
                        if cover:
                            (OUT/(slug+".jpg")).write_bytes(cover)
                        entries.append(row);external.append(row);total+=len(data)+len(cover)
        except Exception as e:
            print("External catalog unavailable:",type(e).__name__)
    (OUT/"index.json").write_text(json.dumps(entries,ensure_ascii=False),encoding="utf-8")
    (OUT/"CREDITS.txt").write_text("Original templates: Psicoteca. External templates: Templates by ppttemplate.ai (CC BY 4.0), https://creativecommons.org/licenses/by/4.0/ . Original PPTX files mirrored unchanged.",encoding="utf-8")
    print(f"Published PPTX catalog: {len(entries)-len(external)} original + {len(external)} external.")

if __name__=="__main__":
    main()
