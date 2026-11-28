"""
Arma el menú descargable y las imágenes del visor del sitio, SIN depender de Google Drive.

Entrada  (referencias/):  los dos PDF del menú (cookies y cafés/bebidas).
Salida   (client/public/menu/):
  - menu-haus-of-cookies.pdf   PDF liviano: menú de cookies + cafés + bebidas + página final de contacto con QR
  - menu-1.webp ... menu-N.webp  una imagen por página, para el visor del sitio

Uso:   python scripts/menu/build_menu_assets.py
Dependencias:  pip install pymupdf segno pillow
Cuando cambien los precios del mes: reemplazar los PDF de `referencias/` y volver a correr este script.
"""
import io
import math
import os
import re
import sys
import urllib.request

import pymupdf
import segno
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
REF = os.path.join(ROOT, 'referencias')
OUT = os.path.join(ROOT, 'client', 'public', 'menu')
FONTS = os.path.join(os.path.dirname(__file__), '.fonts')

IN_MAIN = os.path.join(REF, 'Menú Haus Of Cookies Noviembre 2026 precios.pdf')
IN_CAFE = os.path.join(REF, 'Menú Bebidas y Café Noviembre.pdf')

# Mantener sincronizado con client/src/data/hausData.js (SITE_URL, LOCATION, HOURS, LINKS)
SITE_URL = 'https://www.hausofcookies.com.ar'
MENU_URL = f'{SITE_URL}/menu'
ADDRESS = 'Almagro, Buenos Aires'
ADDRESS_REF = 'A unas 3 cuadras del Abasto Shopping y de la estación Carlos Gardel (línea B)'
HOURS = 'Lunes a domingo: 13:00 a 20:00'
HOURS_NOTE = 'Cerrado los miércoles'
WHATSAPP = '+54 9 11 3051-5801'
INSTAGRAM = '@hausofcookies.ar'
CHANNELS = 'PedidosYa · Rappi · Mercado Pago'

BROWN = (0.4707, 0.1685, 0.0848)   # marrón de los títulos y etiquetas del menú
BROWN_SOFT = (0.63, 0.34, 0.27)    # marrón de las filas de texto
PINK = (0.9616, 0.59, 0.6229)      # #F59BA4

FONT_FILES = {
    'PopR': 'Poppins-Regular.ttf',
    'PopM': 'Poppins-Medium.ttf',
    'PopB': 'Poppins-Bold.ttf',
    'PopX': 'Poppins-ExtraBold.ttf',
}


def ensure_fonts():
    os.makedirs(FONTS, exist_ok=True)
    for fn in FONT_FILES.values():
        path = os.path.join(FONTS, fn)
        if not os.path.exists(path):
            url = f'https://cdn.jsdelivr.net/gh/google/fonts@main/ofl/poppins/{fn}'
            print('descargando', fn)
            urllib.request.urlretrieve(url, path)


def qr_png(url, scale=14):
    buf = io.BytesIO()
    segno.make(url, error='m').save(buf, kind='png', scale=scale, border=1, dark='#3A2116', light='#FFFFFF')
    return buf.getvalue()


def logo_png():
    """Logo circular de la marca (client/public/images/logo-circle.svg) como PNG."""
    svg = os.path.join(ROOT, 'client', 'public', 'images', 'logo-circle.svg')
    with open(svg, encoding='utf-8') as f:
        data = f.read()
    d = pymupdf.open(stream=data.encode('utf-8'), filetype='svg')
    img = Image.open(io.BytesIO(d[0].get_pixmap(dpi=300, alpha=False).tobytes('png'))).convert('RGBA')
    # recorte circular explícito (el render del SVG no respeta el clip-path)
    mask = Image.new('L', img.size, 0)
    from PIL import ImageDraw
    ImageDraw.Draw(mask).ellipse((0, 0, img.size[0] - 1, img.size[1] - 1), fill=255)
    img.putalpha(mask)
    out = io.BytesIO()
    img.save(out, 'PNG')
    return out.getvalue()


def contact_page(cafe_doc):
    """Página final en el mismo estilo del menú: fondo de ondas de la página de cafés + datos + QR."""
    tmp = pymupdf.open()
    tmp.insert_pdf(cafe_doc, from_page=0, to_page=0)
    pg = tmp[0]
    w, h = pg.rect.width, pg.rect.height

    # Se quitan textos, etiquetas de precio, logo y foto; las ondas (más grandes que la zona) se conservan.
    pg.add_redact_annot(pymupdf.Rect(0, 30, w, 540))
    pg.apply_redactions(
        images=pymupdf.PDF_REDACT_IMAGE_REMOVE,
        graphics=pymupdf.PDF_REDACT_LINE_ART_REMOVE_IF_COVERED,
        text=pymupdf.PDF_REDACT_TEXT_REMOVE,
    )

    for name, fn in FONT_FILES.items():
        pg.insert_font(fontname=name, fontfile=os.path.join(FONTS, fn))

    measure = {n: pymupdf.Font(fontfile=os.path.join(FONTS, f)) for n, f in FONT_FILES.items()}

    def text(rect, s, font, size, color=BROWN, align=1):
        """Escribe texto en (x0, y0, x1, _) con alto calculado según el largo; devuelve el borde inferior."""
        x0, y0, x1, _ = rect
        lines = max(1, math.ceil(measure[font].text_length(s, size) / ((x1 - x0) * 0.96)))
        box = pymupdf.Rect(x0, y0, x1, y0 + lines * size * 1.7 + 3)
        rc = pg.insert_textbox(box, s, fontname=font, fontsize=size, color=color, align=align)
        if rc < 0:
            print('  aviso: texto no entra', s[:30], rc)
        return box.y1

    text((20, 38, w - 20, 80), 'VISITANOS', 'PopX', 31)

    # Tarjeta blanca con el QR
    qr_size = 122
    cx = w / 2
    card = pymupdf.Rect(cx - qr_size / 2 - 12, 88, cx + qr_size / 2 + 12, 88 + qr_size + 24)
    pg.draw_rect(card, color=None, fill=(1, 1, 1), radius=0.08)
    pg.insert_image(pymupdf.Rect(cx - qr_size / 2, 100, cx + qr_size / 2, 100 + qr_size), stream=qr_png(MENU_URL))
    text((20, card.y1 + 6, w - 20, card.y1 + 26), 'Escaneá y mirá el menú online', 'PopM', 10.5)

    # Datos
    left, right = 52, w - 52
    y = card.y1 + 34
    rows = [
        ('DIRECCIÓN', ADDRESS, ADDRESS_REF),
        ('HORARIOS', HOURS, HOURS_NOTE),
        ('WHATSAPP', WHATSAPP, None),
        ('INSTAGRAM', INSTAGRAM, None),
        ('TAMBIÉN PEDÍ POR', CHANNELS, None),
    ]
    for label, value, note in rows:
        y = text((left, y, right, 0), label, 'PopB', 7.5, BROWN, align=0) - 2
        y = text((left, y, right, 0), value, 'PopM', 11.5, BROWN_SOFT, align=0)
        if note:
            y = text((left, y - 2, right, 0), note, 'PopR', 8.5, BROWN_SOFT, align=0)
        y += 3

    # Logo y sitio
    pg.insert_image(pymupdf.Rect(cx - 18, h - 72, cx + 18, h - 36), stream=logo_png())
    text((20, h - 32, w - 20, h - 16), 'hausofcookies.com.ar', 'PopM', 9, BROWN)
    return tmp


def render_webp(page, path, width_px, quality=82):
    zoom = width_px / page.rect.width
    pix = page.get_pixmap(matrix=pymupdf.Matrix(zoom, zoom), alpha=False)
    img = Image.frombytes('RGB', (pix.width, pix.height), pix.samples)
    img.save(path, 'WEBP', quality=quality, method=6)
    return os.path.getsize(path)


def main():
    for p in (IN_MAIN, IN_CAFE):
        if not os.path.exists(p):
            sys.exit(f'Falta el archivo: {p}')
    ensure_fonts()
    os.makedirs(OUT, exist_ok=True)

    main_doc = pymupdf.open(IN_MAIN)
    cafe_doc = pymupdf.open(IN_CAFE)

    final = pymupdf.open()
    final.insert_pdf(main_doc)
    final.insert_pdf(cafe_doc)
    contact = contact_page(cafe_doc)
    final.insert_pdf(contact)

    # Imágenes pesadas (hasta 8 MB cada una en el original) -> 150 dpi, calidad 80
    final.rewrite_images(dpi_threshold=170, dpi_target=150, quality=80)
    final.set_metadata({
        'title': 'Menú Haus of Cookies',
        'author': 'Haus of Cookies',
        'subject': 'Menú de cookies, cafés y bebidas',
    })
    pdf_path = os.path.join(OUT, 'menu-haus-of-cookies.pdf')
    final.ez_save(pdf_path)
    print(f'PDF: {os.path.getsize(pdf_path) / 1e6:.1f} MB, {len(final)} páginas ->', pdf_path)

    # Una imagen por página para el visor (las apaisadas más anchas)
    for old in os.listdir(OUT):
        if re.fullmatch(r'menu-\d+\.webp', old):
            os.remove(os.path.join(OUT, old))
    for i, page in enumerate(final, start=1):
        width = 1800 if page.rect.width > page.rect.height else 1100
        size = render_webp(page, os.path.join(OUT, f'menu-{i}.webp'), width)
        print(f'  página {i}: {page.rect.width:.0f}x{page.rect.height:.0f}pt -> menu-{i}.webp ({size / 1024:.0f} KB)')


if __name__ == '__main__':
    main()
