"""
Menú V3 de Haus of Cookies: recreación EXACTA del menú original (los 2 PDF de referencias/),
convertida a SVG con texto real (editable), imágenes sueltas y las mismas fuentes del PDF.

  referencias/*.pdf  --(este script)-->  scripts/menu-v3/pages/pN.html  (SVG inline, texto editable)
                                        scripts/menu-v3/pages/img/*      (fotos recortadas del PDF)
                                        client/public/menu/v3-N.webp + v3-haus-of-cookies.pdf  (para el sitio)

Uso:   python -I scripts/menu-v3/build.py
Para cambiar un precio o un texto: abrí scripts/menu-v3/pages/pN.html y editá el texto dentro de <text>...</text>,
después corré  python -I scripts/menu-v3/build.py --render  (regenera PDF y WebP desde los HTML sin tocar el PDF original).
Requiere: pymupdf, pillow, fonttools y Google Chrome.
"""
import base64
import io
import os
import re
import subprocess
import sys

import pymupdf
from fontTools.fontBuilder import FontBuilder
from fontTools.cffLib import CFFFontSet
from fontTools.pens.basePen import NullPen
from fontTools.ttLib.tables.C_F_F_ import table_C_F_F_
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
REF = os.path.join(ROOT, 'referencias')
PAGES = os.path.join(HERE, 'pages')
IMG = os.path.join(PAGES, 'img')
FONTS = os.path.join(PAGES, 'fonts')
PUBLIC = os.path.join(ROOT, 'client', 'public', 'menu')
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'

SOURCES = [
    (os.path.join(REF, 'Menú Haus Of Cookies Noviembre 2026 precios.pdf'), [0, 1]),
    (os.path.join(REF, 'Menú Bebidas y Café Noviembre.pdf'), [0, 1]),
]
LABELS = ['Cookies 1', 'Cookies 2', 'Cafés', 'Bebidas']
GLYPH_UNI = {'space': 32, 'eacute': 233}


def extract_fonts(doc, found):
    """Saca las fuentes incrustadas del PDF y las deja como archivos (ttf / otf)."""
    for page in doc:
        for fo in page.get_fonts():
            xref, name = fo[0], fo[3]
            if name in found:
                continue
            _, ext, _, buf = doc.extract_font(xref)
            if not buf:
                continue
            safe = re.sub(r'[^A-Za-z0-9-]', '_', name)
            if 'Poppins' in name:  # los subsets del PDF no cargan bien en el navegador: se usa Poppins completo (carpeta fonts/)
                found[name] = re.sub(r'^.*\+', '', name) + '.ttf'
                continue
            if ext == 'cff' and 'NEXTART' in name:
                path = os.path.join(FONTS, safe + '.otf')
                if not cff_to_otf(buf, path):
                    continue
            else:
                continue
            found[name] = os.path.basename(path)


def cff_to_otf(buf, path):
    """Envuelve una fuente CFF suelta (como NEXTART-Heavy del PDF) en un .otf que el navegador pueda cargar."""
    try:
        cff = CFFFontSet()
        cff.decompile(io.BytesIO(buf), None)
        top = cff[cff.fontNames[0]]
        order = list(top.charset)
        fb = FontBuilder(1000, isTTF=False)
        fb.setupGlyphOrder(order)
        cmap = {}
        for g in order:
            if g in GLYPH_UNI:
                cmap[GLYPH_UNI[g]] = g
            elif len(g) == 1:
                cmap[ord(g)] = g
        # el PDF solo trae minúsculas/mayúsculas usadas; duplicamos mayúscula<->minúscula para poder editar
        for g in order:
            if len(g) == 1 and g.isalpha():
                cmap.setdefault(ord(g.swapcase()), g)
        fb.setupCharacterMap(cmap)
        table = table_C_F_F_()
        table.cff = cff
        fb.font['CFF '] = table
        metrics = {}
        for g in order:
            cs = top.CharStrings[g]
            cs.draw(NullPen())
            metrics[g] = (int(getattr(cs, 'width', 600)), 0)
        fb.setupHorizontalMetrics(metrics)
        fb.setupHorizontalHeader(ascent=800, descent=-200)
        fb.setupNameTable({'familyName': 'NextArtHeavy', 'styleName': 'Regular'})
        fb.setupOS2(sTypoAscender=800, sTypoDescender=-200, usWinAscent=800, usWinDescent=200)
        fb.setupPost()
        fb.save(path)
        return True
    except Exception as e:  # noqa: BLE001
        print('  (no pude convertir la fuente CFF:', e, ')')
        return False


def externalize_images(svg, n):
    """Cambia los data:image base64 gigantes por archivos sueltos y livianos."""
    count = [0]

    def repl(m):
        raw = base64.b64decode(m.group(2).replace('\n', ''))
        im = Image.open(io.BytesIO(raw))
        im.load()
        if im.mode not in ('L', '1'):   # las máscaras no se reducen (evita bordes finos alrededor de las fotos)
            im.thumbnail((1400, 1400))
        count[0] += 1
        name = f'p{n}-{count[0]:02d}'
        if im.mode in ('L', '1', 'LA', 'RGBA', 'P'):   # máscaras y transparencias: PNG
            fn = name + '.png'
            im.save(os.path.join(IMG, fn), optimize=True)
        else:                                          # fotos (RGB / CMYK): JPEG en RGB
            fn = name + '.jpg'
            im.convert('RGB').save(os.path.join(IMG, fn), quality=90, optimize=True)
        return f'xlink:href="img/{fn}"'

    return re.sub(r'xlink:href="data:image/(png|jpeg);base64,([^"]+)"', repl, svg)


def short(name):
    """Quita el prefijo de subset del PDF (ABCDEF+Nombre): con el '+' el navegador no reconoce la fuente."""
    return re.sub(r'^[A-Z]{6}\+', '', name)


def bake_masks(svg, n):
    """Une cada foto con su máscara en un solo PNG con transparencia (evita bordes finos de la máscara SVG)."""
    masks = {}
    for m in re.finditer(r'<mask id="(mask_\d+)">\s*<g transform="[^"]+">\s*<image id="[^"]+" width="\d+" height="\d+" xlink:href="img/([^"]+)"/>\s*</g>\s*</mask>', svg):
        masks[m.group(1)] = m.group(2)
    done = set()

    def repl(m):
        mid, tr, w, h, color = m.group(1), m.group(2), int(m.group(3)), int(m.group(4)), m.group(5)
        if mid not in masks:
            return m.group(0)
        # resolución real necesaria: tamaño con que se dibuja en la página x3 (así el PDF no pesa decenas de MB)
        scale = float(tr.split('(')[1].split(',')[0])
        tw = max(64, min(w, int(w * scale * 3)))
        th = max(64, int(tw * h / w))
        rgb = Image.open(os.path.join(IMG, color)).convert('RGB').resize((tw, th), Image.LANCZOS)
        alpha = Image.open(os.path.join(IMG, masks[mid])).convert('L').resize((tw, th), Image.LANCZOS)
        rgb.putalpha(alpha)
        fn = f'{os.path.splitext(color)[0]}-a.png'
        rgb.save(os.path.join(IMG, fn), optimize=True)
        done.add(mid)
        return f'<g transform="{tr}"><image width="{w}" height="{h}" xlink:href="img/{fn}"/></g>'

    svg = re.sub(r'<g mask="url\(#(mask_\d+)\)">\s*<g transform="([^"]+)">\s*<image id="[^"]+" width="(\d+)" height="(\d+)" xlink:href="img/([^"]+)"/>\s*</g>\s*</g>', repl, svg)
    for mid in done:
        svg = re.sub(r'<mask id="%s">.*?</mask>' % mid, '', svg, flags=re.S)
    return svg


def font_css(found):
    out = []
    for name, fn in found.items():
        weight = 'normal'
        style = 'italic' if 'Italic' in name else 'normal'
        out.append(f'@font-face{{font-family:"{short(name)}";src:url("fonts/{fn}");font-weight:{weight};font-style:{style}}}')
    return '\n'.join(out)


def make_html(svg, n, w, h, found):
    svg = re.sub(r'font-family="[A-Z]{6}\+', 'font-family="', svg)
    svg = re.sub(r'<svg [^>]*>', f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 {w} {h}" width="{w}" height="{h}">', svg, count=1)
    return (f'<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Menú V3 · {LABELS[n - 1]}</title>'
            f'<style>{font_css(found)}\n@page{{size:{w}px {h}px;margin:0}}html,body{{margin:0;background:#fff}}svg{{display:block}}'
            f'text{{font-kerning:none}}</style></head><body>\n{svg}\n</body></html>')


def build_pages():
    os.makedirs(IMG, exist_ok=True)
    os.makedirs(FONTS, exist_ok=True)
    found = {}
    n = 0
    sizes = []
    for path, pgs in SOURCES:
        doc = pymupdf.open(path)
        extract_fonts(doc, found)
        for p in pgs:
            n += 1
            page = doc[p]
            svg = page.get_svg_image(text_as_path=False)
            svg = bake_masks(externalize_images(svg, n), n)
            w, h = page.rect.width, page.rect.height
            sizes.append((w, h))
            open(os.path.join(PAGES, f'p{n}.html'), 'w', encoding='utf-8').write(make_html(svg, n, round(w, 2), round(h, 2), found))
            print(f'p{n}.html', round(w), 'x', round(h))
    return sizes


def chrome(args):
    subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--allow-file-access-from-files', *args], check=True, capture_output=True)


def render(sizes):
    """HTML -> PDF (1 página por HTML, se juntan) + WebP por página para el visor del sitio."""
    os.makedirs(PUBLIC, exist_ok=True)
    merged = pymupdf.open()
    for i, (w, h) in enumerate(sizes, 1):
        html = os.path.join(PAGES, f'p{i}.html')
        pdf = os.path.join(PAGES, f'p{i}.pdf')
        url = 'file:///' + html.replace('\\', '/')
        chrome(['--no-pdf-header-footer', f'--print-to-pdf={pdf}', url])
        part = pymupdf.open(pdf)
        merged.insert_pdf(part, from_page=0, to_page=0)
        scale = (1800 if w > h else 1100) / part[0].rect.width
        pix = part[0].get_pixmap(matrix=pymupdf.Matrix(scale, scale))
        im = Image.frombytes('RGB', (pix.width, pix.height), pix.samples)
        im.save(os.path.join(PUBLIC, f'v3-{i}.webp'), quality=88)
        print(f'v3-{i}.webp', im.size)
    merged.save(os.path.join(PUBLIC, 'v3-haus-of-cookies.pdf'), garbage=4, deflate=True)


if __name__ == '__main__':
    if '--render' in sys.argv:
        sizes = []
        for i in range(1, 5):
            m = re.search(r'viewBox="0 0 ([\d.]+) ([\d.]+)"', open(os.path.join(PAGES, f'p{i}.html'), encoding='utf-8').read())
            sizes.append((float(m.group(1)), float(m.group(2))))
    else:
        sizes = build_pages()
    render(sizes)
