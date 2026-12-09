#!/usr/bin/env python3
"""Classify the actual public Canva thumbnails with CLIP; no user data or originals."""
import json
from pathlib import Path
from PIL import Image, ImageStat

ROOT = Path(__file__).resolve().parents[1]
CAT = ROOT / "assets/canva-elements"
# English CLIP concepts with searchable Portuguese/English synonyms.
CONCEPTS = """
brain|Cérebro|cérebro,mente,brain,neurociência
neuron or nerve cell|Neurônio|neurônio,neuron,sinapse,sistema nervoso
anatomical heart|Coração anatômico|coração,heart,anatomia
heart symbol|Coração|coração,heart,amor,afeto
human head in profile|Cabeça|cabeça,head,perfil,rosto
human face|Rosto|rosto,face,cara
human eye|Olho|olho,eye,visão
human ear|Orelha|orelha,ear,audição
human hand|Mão|mão,mãos,hand,hands
human mouth or lips|Boca|boca,lábios,mouth,lips
human body anatomy|Corpo humano|corpo,body,anatomia
person standing|Pessoa|pessoa,person,gente
person sitting|Pessoa sentada|pessoa,sentada,sitting,person
woman|Mulher|mulher,woman,feminino
man|Homem|homem,man,masculino
child|Criança|criança,child,infantil
baby|Bebê|bebê,baby,infância
group of people|Grupo de pessoas|grupo,pessoas,people,equipe
family with children|Família|família,family,pais,filhos
two people talking|Conversa|conversa,diálogo,comunicação,talking
person in psychotherapy|Terapia|terapia,psicoterapia,therapy,consulta
person meditating|Meditação|meditação,meditation,mindfulness,yoga
sad crying face|Tristeza|tristeza,choro,sad,emoção
happy smiling face|Sorriso|sorriso,alegria,happy,smile
angry face|Raiva|raiva,angry,emoção
question mark|Interrogação|interrogação,pergunta,dúvida,question
exclamation mark|Exclamação|exclamação,alerta,exclamation
speech bubble|Balão de fala|balão,fala,chat,diálogo,speech bubble
thought bubble|Balão de pensamento|balão,pensamento,thought
puzzle piece|Peça de quebra-cabeça|quebra-cabeça,puzzle,peça
light bulb|Lâmpada|lâmpada,ideia,lightbulb
open book|Livro aberto|livro,book,leitura,estudo
stack of books|Pilha de livros|livros,books,biblioteca,estudo
notebook or journal|Caderno|caderno,notebook,diário
pencil or pen|Lápis e caneta|lápis,caneta,pencil,pen
paper document|Documento|documento,papel,document,paper
clipboard checklist|Lista de tarefas|lista,checklist,prancheta
calendar|Calendário|calendário,calendar,agenda
clock or watch|Relógio|relógio,clock,tempo
magnifying glass|Lupa|lupa,pesquisa,search,magnifier
graduation cap|Capelo|capelo,formatura,graduation
school classroom|Sala de aula|escola,aula,classroom
computer laptop|Computador|computador,laptop,notebook
mobile phone|Celular|celular,phone,smartphone
camera|Câmera|câmera,camera,foto
headphones|Fones de ouvido|fone,headphones,áudio
microphone|Microfone|microfone,microphone,podcast
envelope or letter|Envelope|envelope,carta,email
gear cogwheel|Engrenagem|engrenagem,gear,configuração
lock or padlock|Cadeado|cadeado,lock,segurança
key|Chave|chave,key
shield|Escudo|escudo,shield,proteção
check mark|Marca de verificação|check,verificação,correto
cross mark X|Marca X|x,erro,cruz
arrow pointing in one direction|Seta|seta,arrow,direção
curved arrow|Seta curva|seta,curva,arrow
double arrows|Setas duplas|setas,arrow,dupla
star symbol|Estrela|estrela,star
sparkle or glitter|Brilho|brilho,sparkle,estrela
sun|Sol|sol,sun
moon|Lua|lua,moon
cloud|Nuvem|nuvem,cloud
rainbow|Arco-íris|arco-íris,rainbow
lightning bolt|Raio|raio,lightning
flame fire|Chama|fogo,chama,fire
water droplet|Gota|gota,água,water
ocean wave|Onda|onda,wave,mar
mountain|Montanha|montanha,mountain
tree|Árvore|árvore,tree,natureza
leaf|Folha|folha,leaf,botânico
flower|Flor|flor,flower,botânico
bouquet of flowers|Buquê|buquê,flores,flower
potted plant|Planta em vaso|planta,vaso,plant
mushroom|Cogumelo|cogumelo,mushroom
butterfly|Borboleta|borboleta,butterfly
bird|Pássaro|pássaro,ave,bird
cat|Gato|gato,cat
dog|Cachorro|cachorro,cão,dog
fish|Peixe|peixe,fish
apple fruit|Maçã|maçã,apple,fruta
coffee cup|Xícara|xícara,café,coffee
house or building|Casa|casa,house,edifício
chair|Cadeira|cadeira,chair
sofa couch|Sofá|sofá,couch
bed|Cama|cama,bed
globe planet earth|Globo terrestre|globo,terra,earth,mundo
map pin|Marcador de mapa|mapa,pin,localização
car vehicle|Carro|carro,car,veículo
airplane|Avião|avião,airplane
rocket|Foguete|foguete,rocket
gift box|Presente|presente,gift,caixa
trophy|Troféu|troféu,trophy,prêmio
balloon|Balão|balão,balloon
shopping bag|Sacola|sacola,bag,compras
money coins|Moedas|dinheiro,moedas,money
medical stethoscope|Estetoscópio|estetoscópio,medicina,stethoscope
medical syringe|Seringa|seringa,syringe,saúde
pill or capsule|Comprimido|comprimido,pílula,pill
DNA double helix|DNA|dna,genética,biologia
microscope|Microscópio|microscópio,microscope,ciência
laboratory flask|Frasco de laboratório|laboratório,ciência,flask
bar graph chart|Gráfico de barras|gráfico,barras,chart,dados
pie chart|Gráfico circular|gráfico,pizza,circular,chart
line graph|Gráfico de linhas|gráfico,linha,chart,dados
flowchart diagram|Fluxograma|fluxograma,diagrama,flowchart
circle or round ring|Círculo|círculo,redondo,circle,anel
triangle|Triângulo|triângulo,triangle
square or rectangle|Retângulo|retângulo,quadrado,rectangle,square
horizontal line or divider|Linha divisória|linha,divisória,line
dotted pattern|Pontos|pontos,bolinhas,dots,pattern
geometric abstract pattern|Padrão geométrico|padrão,geométrico,abstrato,pattern
organic abstract blob|Forma orgânica|forma,orgânica,abstrata,blob
wavy curved line|Linha ondulada|linha,onda,curva,wavy
decorative border frame|Moldura|moldura,borda,frame
ribbon banner|Faixa|faixa,ribbon,banner
paint brush stroke|Pincelada|pincelada,tinta,brush
abstract gradient texture|Textura abstrata|textura,gradiente,abstrato
""".strip()
LABELS = [line.split("|") for line in CONCEPTS.splitlines()]
# Include an explicit unknown class so weak matches need not receive a name.
UNKNOWN = "an unrecognizable miscellaneous decorative graphic"
MIN_SCORE = 0.24

def classify(scores):
    ranked = sorted(range(len(LABELS)), key=lambda i: float(scores[i]), reverse=True)
    best = ranked[0]
    top = float(scores[best])
    if top < MIN_SCORE or top < float(scores[-1]) + 0.015:
        return None
    chosen = [i for i in ranked[:3] if float(scores[i]) >= max(MIN_SCORE, top - 0.025)]
    tags = list(dict.fromkeys(tag.strip() for i in chosen for tag in LABELS[i][2].split(",")))
    return {"title": LABELS[best][1], "tags": tags, "confidence": round(top, 3)}

def open_image(path):
    with Image.open(path) as original:
        img = original.convert("RGBA")
        alpha = img.getchannel("A")
        mean = ImageStat.Stat(img.convert("L"), mask=alpha).mean[0] if alpha.getbbox() else 128
        bg = (36,36,36,255) if mean > 190 else (244,244,244,255)
        canvas = Image.new("RGBA", img.size, bg)
        canvas.alpha_composite(img)
        return canvas.convert("RGB")

def main():
    import torch
    from transformers import CLIPModel, CLIPProcessor
    import torch.nn.functional as F
    torch.set_num_threads(4)
    manifest = json.loads((CAT / "index.json").read_text())
    targets = [a for a in manifest["items"] if a["category"] in ("Ilustrações", "Ícones e detalhes")]
    if not targets:
        raise RuntimeError("Catálogo vazio")
    model_id = "openai/clip-vit-base-patch32"
    processor = CLIPProcessor.from_pretrained(model_id)
    model = CLIPModel.from_pretrained(model_id).eval()
    prompts = ["an illustration or icon of " + name for name, _, _ in LABELS] + [UNKNOWN]
    results = {}
    with torch.inference_mode():
        text = processor(text=prompts, padding=True, return_tensors="pt")
        tv = F.normalize(model.get_text_features(**text), dim=-1)
        for offset in range(0,len(targets),24):
            batch = targets[offset:offset+24]
            images = [open_image(CAT / "thumbs" / (a["id"]+".webp")) for a in batch]
            pixels = processor(images=images, return_tensors="pt")["pixel_values"]
            iv = F.normalize(model.get_image_features(pixel_values=pixels),dim=-1)
            for a,scores in zip(batch,(iv @ tv.T).tolist()):
                entry = classify(scores)
                if entry:
                    results[a["id"]] = entry
            if offset % 240 == 0:
                print(f"{offset}/{len(targets)} elementos analisados; {len(results)} identificados",flush=True)
    if not results:
        raise RuntimeError("Nenhuma identificação visual")
    data = {"model":model_id,"analyzed":len(targets),"tagged":len(results),"items":results}
    dest = CAT / "visual-tags.json"
    dest.write_text(json.dumps(data,ensure_ascii=False,separators=(",",":"))+"\n",encoding="utf-8")
    print(f"Identificados {len(results)} de {len(targets)} elementos",flush=True)

if __name__ == "__main__":
    main()
