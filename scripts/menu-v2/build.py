"""
Menú V2 de Haus of Cookies (editable a mano, sin Drive ni Canva).

  menu-data.json  -> precios, nombres y descripciones
  menu.css        -> colores, tipografías y tamaños
  build.py        -> arma el HTML y lo exporta a PDF + PNG

Uso:  python scripts/menu-v2/build.py
Salida (scripts/menu-v2/out/):  carta-completa.pdf/.html, carta-cafes.pdf/.html, y un PNG por página.
Requiere Google Chrome y:  pip install pymupdf
"""
import html
import json
import os
import subprocess

import pymupdf

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'out')
IMG = '../../../client/public/images/menu/'
LOGO = '../../../client/public/images/logo-haus.svg'   # logo solo texto, sin círculo rosa
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
D = json.load(open(os.path.join(HERE, 'menu-data.json'), encoding='utf-8'))
e = html.escape


def head(title):
    return (f'<!doctype html><html lang="es"><head><meta charset="utf-8"><title>{e(title)}</title>'
            f'<link rel="stylesheet" href="../menu.css"></head><body>')


def top(tag, sub, big=False):
    return (f'<div class="top{" big" if big else ""}"><img src="{LOGO}" alt="Haus of Cookies">'
            f'<div class="tag">{e(sub)}<b>{e(tag)}</b></div></div>')


def foot():
    c = D['contacto']
    return (f'<div class="foot">'
            f'<div><span class="big">{e(c["instagram"])}</span><br>{e(c["direccion"])} · {e(c["horario"])}<br>Precios {e(D["mes"])}</div>'
            f'<div style="text-align:right"><b>{e(c["web"])}</b><br>WhatsApp {e(c["whatsapp"])}<br>{e(c["canales"])}</div></div>')


def item(i):
    img = f'<img src="{IMG}{i["img"]}" alt="">' if i.get('img') else ''
    pr = f'<span class="p">{e(i["p"])}</span>' if i.get('p') else ''
    return f'<div class="item">{img}<div class="t"><h3>{e(i["n"])}</h3><p>{e(i["d"])}</p></div>{pr}</div>'


def section(s):
    nota = f'<div class="nota">{e(s["nota"])}</div>' if s.get('nota') else ''
    items = ''.join(item(i) for i in s['items'])
    return (f'<div class="sec {s["tema"]}"><div class="sec-h"><div><h2>{e(s["titulo"])}</h2>{nota}</div>'
            f'<span class="pr">{e(s["precio"])}</span></div><div class="grid">{items}</div></div>')


def rows(lst, cls=''):
    body = ''.join(f'<div class="row"><span>{e(r["n"])}</span><b>{e(r["p"])}</b></div>' for r in lst)
    return f'<div class="list {cls}">{body}</div>'


def cafe_cookie():
    cc = D['cafe_cookie']
    return (f'<div class="sec white"><div class="sec-h"><div><h2>Café + Cookie</h2>'
            f'<div class="nota">{e(cc["cafes"])}</div></div></div>{rows(cc["items"])}</div>')


def combos():
    cards = ''.join(
        f'<div class="combo"><h3>{e(c["n"])}<i>{e(c["p"])}</i></h3><p>{e(c["d"])}</p>'
        + (f'<small>*{e(c["nota"])}</small>' if c.get('nota') else '') + '</div>' for c in D['combos'])
    return (f'<div class="sec cream"><div class="sec-h"><h2>Combos</h2>'
            f'<div class="nota">Cajas para compartir</div></div><div class="combos">{cards}</div>'
            f'<div class="foot-note">Clásicas especiales: {e(D["clasicas_especiales"])}</div></div>')


def cafes_block(big=False):
    return f'<div class="sec pink"><div class="sec-h"><h2>Cafés</h2></div>{rows(D["cafes"], "lg" if big else "")}</div>'


def bebidas_block():
    return f'<div class="sec cream"><div class="sec-h"><h2>Bebidas</h2></div>{rows(D["bebidas"])}</div>'


def pages_full():
    c = {s['id']: s for s in D['cookies']}
    t = top('La carta', 'Cookies artesanales')
    p1 = f'<div class="page">{t}{section(c["clasicas"])}{section(c["rellenas"])}{foot()}</div>'
    p2 = f'<div class="page">{t}{section(c["deluxe"])}{section(c["brookie"])}{combos()}{foot()}</div>'
    p3 = (f'<div class="page">{top("Café y bebidas", "Para acompañar")}{cafes_block(True)}<div class="cols">{cafe_cookie()}{bebidas_block()}</div>{foot()}</div>')
    return head('Haus of Cookies · Carta completa') + p1 + p2 + p3 + '</body></html>'


def pages_cafes():
    p = (f'<div class="page">{top("Cafés", "Carta de", big=True)}{cafes_block(True)}'
         f'<div class="cols">{cafe_cookie()}{bebidas_block()}</div>{foot()}</div>')
    return head('Haus of Cookies · Carta de cafés') + p + '</body></html>'


def render(name, content):
    os.makedirs(OUT, exist_ok=True)
    h = os.path.join(OUT, name + '.html')
    pdf = os.path.join(OUT, name + '.pdf')
    open(h, 'w', encoding='utf-8').write(content)
    subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--no-pdf-header-footer',
                    f'--print-to-pdf={pdf}', '--allow-file-access-from-files', 'file:///' + h.replace('\\', '/')],
                   check=True, capture_output=True)
    doc = pymupdf.open(pdf)
    for n, pg in enumerate(doc, 1):
        pg.get_pixmap(dpi=130).save(os.path.join(OUT, f'{name}-{n}.png'))
    print(name, len(doc), 'páginas')


if __name__ == '__main__':
    render('carta-completa', pages_full())
    render('carta-cafes', pages_cafes())
