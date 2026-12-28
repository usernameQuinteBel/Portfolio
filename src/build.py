"""Bouwt de site. Gebruik: python src/build.py

- leest src/site.html, src/parts/* en src/content/site.json
- zet de inhoud (projecten, traject, tekst over mij, skills, soft skills) al als HTML in de pagina,
  zodat ze zonder JavaScript leesbaar is voor bezoekers, zoekmachines en AI-crawlers
- kopieert src/css/* naar css/
- schrijft index.html in de map erboven
"""
import json
import re
import shutil
from html import escape
from pathlib import Path

here = Path(__file__).resolve().parent
root = here.parent
parts = here / 'parts'
data = json.loads((here / 'content' / 'site.json').read_text(encoding='utf-8'))


def e(s):
    return escape(str(s), quote=True)


ARROW = ('<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">'
         '<path d="M4 14 14 4M6 4h8v8" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>')


def go_link(href, label):
    ext = ' target="_blank" rel="noopener"' if href.startswith('http') else ''
    return f'<a class="go" href="{e(href)}"{ext}><i>{ARROW}</i><span>{e(label)}</span></a>'


def detail(p):
    return f'/project/{p["slug"]}/'


def info(p):
    return f'<h2>{e(p["name"])}</h2><p>{e(p["text"])}</p>{go_link(detail(p), "Bekijk project")}'


def thumb(p):
    img = root / 'img' / 'projecten' / f'{p["id"]}.jpg'
    if img.exists():
        return (f'<div class="th" style="--c:var(--color-project-{p["id"]});'
                f'background-image:url(img/projecten/{p["id"]}.jpg)"></div>')
    return f'<div class="th" style="--c:var(--color-project-{p["id"]})"><b>{e(p["name"])}</b></div>'


def proj_list(ps):
    out = []
    for i, p in enumerate(ps):
        out.append(
            f'<div class="item"><button type="button" data-i="{i}" aria-pressed="{"true" if i == 0 else "false"}">'
            f'<span class="nm"><h3>{e(p["name"])}</h3><span>{e(p["meta"])}</span></span>'
            f'<span class="ar">{ARROW}</span></button>'
            f'<div class="more"><div><div class="in">{thumb(p)}<div><p>{e(p["text"])}</p><a class="ul more-go" href="{detail(p)}">Lees het hele verhaal</a></div></div></div></div></div>')
    return ''.join(out)


def track(ts):
    n = len(ts)
    return ''.join(
        f'<article class="{"now" if i == n - 1 else ""}"><time>{e(t["jaar"])}</time>'
        f'<div><h3>{e(t["titel"])}</h3><p>{e(t["tekst"])}</p></div></article>'
        for i, t in enumerate(ts))




def fill(s, marker, html):
    """zet html tussen de opening- en sluittag van het element dat met marker begint"""
    i = s.index(marker)
    j = s.index('>', i) + 1
    k = s.index('</', j)
    return s[:j] + html + s[k:]


ps = data['projecten']

s = (here / 'site.html').read_text(encoding='utf-8')
s = fill(s, '<div class="info" id="homeInfo" tabindex="-1"', info(ps[0]))
s = fill(s, '<div class="info" id="projInfo"', info(ps[0]))
s = fill(s, '<div class="list reveal" id="projList"', proj_list(ps))
s = fill(s, '<ul class="skrows reveal" id="skills"', ''.join(
    f'<li class="skrow"><h3>{e(t["thema"])}</h3><ul>' + ''.join(f'<li>{e(v)}</li>' for v in t['items']) + '</ul></li>'
    for t in data['skills']))
s = fill(s, '<div class="bio reveal" id="bio"', ''.join(f'<p>{e(x)}</p>' for x in data['overmij']))
# soft skills als woordwolk: vaste afwisseling van groottes (1 = klein, 4 = groot), zodat het geen rij wordt
CLOUD = [3, 1, 4, 2, 1, 3, 2, 4, 1, 2, 3, 1]
s = fill(s, '<ul class="cloud reveal" id="soft"', ''.join(
    f'<li class="c{CLOUD[i % len(CLOUD)]}">{e(x)}</li>' for i, x in enumerate(data['softskills'])))
# traject en jaartabs: na de vaste kinderen (rail, indicator) toevoegen
i = s.index('id="track"'); i = s.index('</span>', s.index('class="rail"', i)) + len('</span>')
s = s[:i] + track(data['traject']) + s[i:]

s = (s.replace('{{DATA}}', json.dumps(data, ensure_ascii=False))
      .replace('{{CVPDF}}', 'true' if (root / 'cv.pdf').exists() else 'false')
      .replace('{{DEVICES}}', '')
      .replace('{{SOCIAL}}', (parts / 'social.html').read_text(encoding='utf-8').strip())
      .replace('{{DEVICESJS}}', (parts / 'macos.js').read_text(encoding='utf-8') + '\n' + (parts / 'devices.js').read_text(encoding='utf-8'))
      .replace('{{FIREBASE}}', (parts / 'firebase-config.js').read_text(encoding='utf-8'))
      .replace('{{WORLDJS}}', (parts / 'world.js').read_text(encoding='utf-8'))
      .replace('{{CHESSJS}}', (parts / 'chess.js').read_text(encoding='utf-8')))
# versie achter elk css-bestand, zodat browsers na een update meteen de nieuwe css laden
import hashlib
def ver(name):
    return hashlib.md5((here / 'css' / name).read_bytes()).hexdigest()[:8]
def bust(html):
    return re.sub(r'(href="(?:\.\./|/)*css/)([\w-]+\.css)"', lambda m: f'{m.group(1)}{m.group(2)}?v={ver(m.group(2))}"', html)
s = bust(s)
(root / 'index.html').write_text(s, encoding='utf-8')

css_src = here / 'css'
if css_src.exists():
    (root / 'css').mkdir(exist_ok=True)
    for f in css_src.glob('*.css'):
        shutil.copy2(f, root / 'css' / f.name)

print('index.html gebouwd')

# ---------- projectpagina's: project/<slug>/index.html ----------
ICONS = re.findall(r'<link rel="(?:icon|apple-touch-icon)"[^>]*>', (here / 'site.html').read_text(encoding='utf-8'))
BACK = ('<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M15 9H3M8 4 3 9l5 5" '
        'fill="none" stroke="currentColor" stroke-width="1.8"/></svg>')
ARROW_UP = ('<svg width="20" height="20" viewBox="0 0 18 18" aria-hidden="true"><path d="M4 14 14 4M6 4h8v8" '
            'fill="none" stroke="currentColor" stroke-width="1.8"/></svg>')
NEXT = ('<svg width="20" height="20" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9h12M10 4l5 5-5 5" '
        'fill="none" stroke="currentColor" stroke-width="1.8"/></svg>')


def todo_text(t):
    """'Echte tekst. TODO: vraag' -> echte tekst + gemarkeerde vraag"""
    if 'TODO:' not in t:
        return e(t)
    a, q = t.split('TODO:', 1)
    return (e(a.strip()) + ' ' if a.strip() else '') + f'<mark class="todo">Nog aan te vullen: {e(q.strip())}</mark>'


def li(t):
    if t.startswith('TODO:'):
        return f'<li class="todo"><span>Nog aan te vullen: {e(t[5:].strip())}</span></li>'
    return f'<li>{e(t)}</li>'


def page(p, nxt):
    pg = p['pagina']
    up = '../../'
    fotos = pg.get('fotos', [])
    def ph(f, cls):
        if f.get('src'):
            w, h = (1264, 711) if cls == 'big' else (1200, 900)
            load = '' if cls == 'big' else ' loading="lazy"'
            return f'<figure class="{cls}"><img src="{up}{e(f["src"])}" alt="{e(f["alt"])}" width="{w}" height="{h}"{load}></figure>'
        return f'<figure class="{cls}"><div class="empty">Foto volgt</div><figcaption>{e(f["todo"])}</figcaption></figure>'
    beelden = ''
    if fotos:
        beelden = f'<div class="shots">{ph(fotos[0], "big")}' + ''.join(ph(f, "small") for f in fotos[1:3]) + '</div>'
    link = pg.get('links', [])
    first = go_link(link[0]["url"], link[0]["label"]) if link else ''
    rest = ''.join(f'<a class="btn" href="{e(l["url"])}" target="_blank" rel="noopener">{e(l["label"])}</a>' for l in link[1:])
    desc = pg['intro'].split('. ')[0].rstrip('.') + '.'
    return f"""<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(p['name'])} · Quinte Belmans</title>
<meta name="description" content="{e(desc)}">
{chr(10).join(ICONS)}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Syne:wght@800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{up}css/tokens.css">
<link rel="stylesheet" href="{up}css/project.css">
<script>try{{if(window.top!==window.self&&innerWidth<=500)document.documentElement.classList.add('gsm')}}catch(e){{}}</script>
</head>
<body>
<a class="skip" href="#main">Naar de inhoud</a>
<header class="top"><div class="wrap"><a class="back" href="/projecten">{BACK}<span>Alle projecten</span></a><a class="mark" href="/">Quinte Belmans</a></div></header>
<main id="main" class="wrap pp" tabindex="-1">
  <h1>{e(p['name'])}</h1>
  <p class="meta">{e(p['meta'])}</p>
  {beelden}
  <p class="lead">{todo_text(pg['intro'])}</p>
  <section aria-labelledby="rol"><h2 id="rol">Mijn rol</h2><p>{todo_text(pg['rol'])}</p></section>
  <section aria-labelledby="leer"><h2 id="leer">Wat ik leerde</h2><p>{todo_text(pg['leerde'])}</p></section>
  <div class="links">{first}{rest}</div>
  <a class="next" href="../{e(nxt['slug'])}/"><span><small>Volgend project</small><strong>{e(nxt['name'])}</strong></span>{ARROW_UP}</a>
</main>
</body>
</html>
"""


for i, p in enumerate(ps):
    if not p.get('pagina'):
        continue
    nxt = ps[(i + 1) % len(ps)]
    out = root / 'project' / p['slug']
    out.mkdir(parents=True, exist_ok=True)
    (out / 'index.html').write_text(bust(page(p, nxt)), encoding='utf-8')
print('projectpagina\'s gebouwd:', ', '.join(p['slug'] for p in ps if p.get('pagina')))
