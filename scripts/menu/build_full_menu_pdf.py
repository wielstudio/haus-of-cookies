"""
Generates the redesigned Haus of Cookies Full Menu PDF (3-page A4 editorial carta)
inspired by the reference designs in /cart, using the brand logo, palette, and real
product photos from client/public/images.

Outputs:
  - client/public/menu/full-menu-haus-of-cookies.pdf
  - client/public/menu/full-menu-1.webp .. full-menu-3.webp (for the in-site viewer)
"""

import base64
import mimetypes
from pathlib import Path
from playwright.sync_api import sync_playwright
import fitz  # PyMuPDF
from PIL import Image
import io

ROOT = Path(__file__).resolve().parents[2]
PUBLIC_DIR = ROOT / "client" / "public"
OUT_DIR = PUBLIC_DIR / "menu"
OUT_PDF = OUT_DIR / "full-menu-haus-of-cookies.pdf"
PREVIEW_DIR = ROOT / "scripts" / "menu" / "_preview"


def img_uri(rel_path: str) -> str:
    """Convert a path relative to client/public into a base64 data URI."""
    full = PUBLIC_DIR / rel_path.lstrip("/")
    if not full.exists():
        raise FileNotFoundError(f"Missing image: {full}")
    mime, _ = mimetypes.guess_type(str(full))
    if not mime:
        mime = "image/webp" if full.suffix.lower() == ".webp" else "image/jpeg"
    data = base64.b64encode(full.read_bytes()).decode("ascii")
    return f"data:{mime};base64,{data}"


def build_html() -> str:
    logo = img_uri("/images/logo-haus.png")

    # Feature strip photos (Page 1)
    feat1 = img_uri("/images/hero-cookies.jpg")
    feat2 = img_uri("/images/cookie-red-velvet-nutella.jpg")
    feat3 = img_uri("/images/hero/choco-dubai-plato.jpg")

    # Cookies Clasicas
    clasicas = [
        ("Choco Chips", "Galleta artesanal de vainilla con trozos de chocolate con leche.", "120/125gr", "$5.500", "/images/cookie-chocochips.jpg"),
        ("Red Velvet", "Galleta artesanal de red velvet con trozos de chocolate blanco.", "", "$5.500", "/images/cookie-red-velvet.jpg"),
        ("Cinnamon Roll", "Galleta artesanal de canela con frosting de queso crema.", "", "$5.500", "/images/cookie-cinnamonroll.jpg"),
        ("Chocolate", "Galleta artesanal de chocolate con trozos de chocolate con leche.", "", "$5.500", "/images/menu/05-cookie-chocolate.webp"),
        ("Classic Oreo", "Galleta artesanal con trozos de Oreo, chocolate con leche y blanco.", "", "$5.500", "/images/menu/08-cookie-classic-oreo.webp"),
        ("Lemon Pie", "Galleta artesanal de vainilla con centro de pie de lima y merenguitos.", "", "$5.500", "/images/menu/10-cookie-lemon-pie.webp"),
    ]

    # Clasicas Especiales
    especiales = [
        ("Classic Pistacho", "Galleta artesanal de vainilla con trozos de pistacho y chocolate blanco.", "120/125gr", "$6.500", "/images/menu/07-cookie-classic-pistacho.webp"),
        ("Choco Tiramisú", "Galleta artesanal de chocolate con centro de crema de café.", "", "$6.500", "/images/menu/02-cookie-choco-tiramisu.webp"),
        ("Classic Kinder", "Galleta artesanal de vainilla y avellanas con chocolate con leche y blanco.", "", "$6.500", "/images/menu/03-cookie-classic-kinder.webp"),
    ]

    # Cookies Rellenas
    rellenas = [
        ("Nutella", "Galleta artesanal de vainilla con trozos de chocolate con leche y relleno de Nutella.", "", "$7.500", "/images/cookie-nutella.jpg"),
        ("Red Velvet Nutella", "Galleta artesanal de red velvet con trozos de chocolate con leche y relleno de Nutella.", "140/145gr", "$7.500", "/images/cookie-red-velvet-nutella.jpg"),
        ("Red Velvet Rellena", "Galleta artesanal de red velvet con trozos de chocolate blanco, rellena de frosting de queso crema.", "", "$7.500", "/images/menu/17-cookie-red-velvet-rellena.webp"),
        ("Chocotorta", "Galleta artesanal de chocolate con trozos de chocolate con leche, rellena de crema chocotorta.", "", "$7.500", "/images/cookie-chocotorta.jpg"),
        ("Oreo Rellena", "Galleta artesanal de vainilla con trozos de Oreo, chocolate con leche y blanco, rellena de crema de Oreo.", "", "$7.500", "/images/menu/14-cookie-oreo-chocoblanco.webp"),
        ("Choco Volcán", "Galleta artesanal de chocolate con trozos de chocolate con leche, rellena de crema de chocolate semiamargo.", "", "$7.500", "/images/menu/16-cookie-choco-volcan.webp"),
        ("Dulce de Leche", "Galleta artesanal de vainilla con trozos de chocolate con leche, rellena de dulce de leche.", "", "$7.500", "/images/menu/13-cookie-dulce-de-leche.webp"),
    ]

    # Cookies Deluxe
    deluxe = [
        ("Ferrero Duo", "Vainilla y chocolate con trozos de chocolate con leche, rellena de Ferrero Rocher y Nutella.", "", "$8.500", "/images/menu/21-cookie-ferrero-duo.webp"),
        ("Pistacho Rellena", "Galleta artesanal de vainilla con trozos de pistacho y chocolate blanco, rellena de crema de pistacho.", "", "$8.500", "/images/menu/19-cookie-pistacho-rellena.webp"),
        ("Kinder Rellena", "Vainilla y avellanas con trozos de chocolate con leche y blanco, rellena de crema de avellanas.", "", "$8.500", "/images/menu/18-cookie-kinder.webp"),
        ("Choco Dubai", "Chocolate con trozos de chocolate con leche, rellena de crema de pistacho y kadaif tostado crocante.", "140/145gr", "$8.500", "/images/hero/choco-dubai-plato.jpg"),
    ]

    brookie_img = img_uri("/images/hero/brookie-corte.jpg")

    # Combos Box
    combos = [
        ("Combo Clásico", "Seis cookies clásicas a elección (*sólo una especial).", "Box x6", "$32.300", "/images/menu/22-combo-clasico.webp"),
        ("Combo Relleno", "Seis cookies rellenas a elección.", "Box x6", "$42.700", "/images/menu/24-combo-rellenas.webp"),
        ("Combo Deluxe", "Cuatro cookies deluxe a elección.", "Box x4", "$32.300", "/images/menu/25-combo-deluxe.webp"),
        ("Combo Mix", "Tres cookies clásicas y tres cookies rellenas a elección (**clásicas especiales no incluidas).", "Box x6", "$37.000", "/images/menu/23-combo-mix-degustacion.webp"),
    ]

    # Promo Merienda
    meriendas = [
        ("Café + Cookie Clásica", "Incluye café clásico a elección + 1 cookie clásica.", "$8.500"),
        ("Café + Clásica Especial", "Incluye café clásico a elección + 1 clásica especial.", "$9.500"),
        ("Café + Cookie Rellena", "Incluye café clásico a elección + 1 cookie rellena.", "$10.500"),
        ("Café + Cookie Deluxe", "Incluye café clásico a elección + 1 cookie deluxe.", "$11.500"),
    ]

    cafeteria = [
        ("Espresso", "$3.000"),
        ("Americano", "$3.000"),
        ("Cortado", "$4.000"),
        ("Café con Leche", "$4.000"),
        ("Cappuccino", "$4.000"),
        ("Mocaccino", "$4.500"),
        ("Latte", "$5.000"),
    ]

    lattes = [
        ("Latte Vainilla", "$6.000"),
        ("Latte Caramelo", "$6.000"),
        ("Latte Pistacho", "$6.000"),
        ("Latte Avellana", "$6.000"),
    ]

    bebidas = [
        ("Gaseosas", "$2.500"),
        ("Agua Levité", "$2.100"),
        ("Agua Mineral", "$2.000"),
    ]

    def render_cookie_card(item, compact=False):
        name, desc, meta, price, path = item
        uri = img_uri(path)
        meta_html = f'<span class="item-meta">{meta}</span>' if meta else ""
        cls = "item-card compact" if compact else "item-card"
        return f"""
        <div class="{cls}">
          <div class="item-thumb"><img src="{uri}" alt="{name}" /></div>
          <div class="item-info">
            <div class="item-top">
              <div class="item-title-wrap">
                <span class="item-name">{name}</span>
                {meta_html}
              </div>
              <span class="item-price">{price}</span>
            </div>
            <p class="item-desc">{desc}</p>
          </div>
        </div>
        """

    def render_zebra_rows(rows):
        out = []
        for i, (name, price) in enumerate(rows):
            cls = "zebra-row is-pink" if i % 2 == 0 else "zebra-row"
            out.append(f'<div class="{cls}"><span class="z-name">{name}</span><span class="z-price">{price}</span></div>')
        return "\n".join(out)

    wave_svg = """<svg class="wave-accent" viewBox="0 0 80 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 7C12 1 22 11 32 6C42 1 52 11 62 6C69 2.5 74 5 78 6" stroke="#c8436e" stroke-width="2.2" stroke-linecap="round"/></svg>"""

    clasicas_html = "\n".join(render_cookie_card(c) for c in clasicas)
    especiales_html = "\n".join(render_cookie_card(c, compact=True) for c in especiales)
    rellenas_html = "\n".join(render_cookie_card(c) for c in rellenas)
    deluxe_html = "\n".join(render_cookie_card(c, compact=True) for c in deluxe)

    combos_html = ""
    for name, desc, meta, price, path in combos:
        uri = img_uri(path)
        combos_html += f"""
        <div class="combo-row">
          <div class="combo-thumb"><img src="{uri}" alt="{name}" /></div>
          <div class="combo-info">
            <div class="combo-top">
              <span class="combo-name">{name} <span class="combo-tag">{meta}</span></span>
              <span class="combo-price">{price}</span>
            </div>
            <p class="combo-desc">{desc}</p>
          </div>
        </div>
        """

    meriendas_html = ""
    for name, desc, price in meriendas:
        meriendas_html += f"""
        <div class="merienda-row">
          <div>
            <div class="merienda-name">{name}</div>
            <div class="merienda-desc">{desc}</div>
          </div>
          <div class="merienda-price">{price}</div>
        </div>
        """

    return f"""<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<title>Haus of Cookies — Full Menu</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600;700&family=Fraunces:ital,opsz,wght@0,9..144,600..800;1,9..144,600..700&family=Lato:wght@400;700&family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
<style>
  @page {{
    size: A4 portrait;
    margin: 0;
  }}

  * {{
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }}

  :root {{
    --cream: #fffaf3;
    --cream-warm: #fdf3e6;
    --blush: #fad7e4;
    --blush-soft: #fdebf2;
    --blush-row: #f7cfde;
    --rose: #c43f6b;
    --rose-deep: #9e2c53;
    --rose-stripe-a: #c94670;
    --rose-stripe-b: #d6557f;
    --butter: #f7e1a5;
    --choco: #3b2217;
    --choco-soft: #644233;
  }}

  body {{
    font-family: 'Poppins', 'Lato', sans-serif;
    color: var(--choco);
    background: #fff;
  }}

  .page {{
    width: 210mm;
    height: 297mm;
    background: var(--cream);
    position: relative;
    overflow: hidden;
    page-break-after: always;
    display: flex;
    flex-direction: column;
  }}
  .page:last-child {{
    page-break-after: auto;
  }}

  /* Top micro-strip (La Panera Rosa inspiration #2) */
  .micro-strip {{
    background: var(--cream-warm);
    color: var(--rose-deep);
    font-size: 7.2pt;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 4.5mm 12mm 3mm;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid rgba(196, 63, 107, 0.14);
  }}

  /* Scalloped bakery awning header (Image 2 inspiration) */
  .awning-wrap {{
    position: relative;
    background: repeating-linear-gradient(
      90deg,
      var(--rose-stripe-a) 0mm,
      var(--rose-stripe-a) 10.5mm,
      var(--rose-stripe-b) 10.5mm,
      var(--rose-stripe-b) 21mm
    );
    padding: 5.5mm 12mm 7mm;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6mm;
  }}

  .awning-scallops {{
    height: 5.5mm;
    width: 100%;
    background:
      radial-gradient(circle at 5.25mm 0, var(--rose-stripe-a) 5.25mm, transparent 5.45mm) 0 0 / 21mm 5.5mm repeat-x,
      radial-gradient(circle at 15.75mm 0, var(--rose-stripe-b) 5.25mm, transparent 5.45mm) 0 0 / 21mm 5.5mm repeat-x;
    margin-bottom: 1.5mm;
  }}

  .awning-left {{
    flex: 1;
    color: #fff6e8;
    font-size: 7.5pt;
    line-height: 1.45;
  }}
  .awning-left .pill-tag {{
    display: inline-block;
    background: rgba(255, 250, 243, 0.2);
    border: 1px solid rgba(255, 242, 179, 0.55);
    color: var(--butter);
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    font-size: 6.8pt;
    padding: 1.2mm 3.2mm;
    border-radius: 999px;
    margin-bottom: 1.8mm;
  }}
  .awning-left strong {{
    display: block;
    font-size: 8.5pt;
    color: #fff;
  }}

  .awning-logo {{
    flex: 0 0 auto;
    text-align: center;
  }}
  .awning-logo img {{
    height: 27mm;
    width: auto;
    display: block;
    filter: drop-shadow(0 2px 6px rgba(59, 34, 23, 0.25));
  }}

  .awning-right {{
    flex: 1;
    text-align: right;
    color: #fff6e8;
    font-size: 7.4pt;
    line-height: 1.45;
  }}
  .awning-right .loc-box {{
    display: inline-block;
    text-align: right;
    background: rgba(59, 34, 23, 0.18);
    border: 1px solid rgba(255, 255, 255, 0.26);
    border-radius: 3mm;
    padding: 2mm 3.5mm;
  }}
  .awning-right .loc-title {{
    font-size: 6.6pt;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--butter);
    font-weight: 700;
  }}

  /* Secondary page compact header */
  .sub-header {{
    background: repeating-linear-gradient(
      90deg,
      var(--rose-stripe-a) 0mm,
      var(--rose-stripe-a) 10.5mm,
      var(--rose-stripe-b) 10.5mm,
      var(--rose-stripe-b) 21mm
    );
    padding: 3.5mm 12mm 4mm;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }}
  .sub-header img {{
    height: 13mm;
    width: auto;
    display: block;
  }}
  .sub-header-quote {{
    font-family: 'Dancing Script', cursive;
    font-size: 16pt;
    font-weight: 700;
    color: var(--butter);
    text-shadow: 0 1px 3px rgba(59, 34, 23, 0.25);
  }}
  .sub-header-tag {{
    background: rgba(255, 250, 243, 0.2);
    border: 1px solid rgba(255, 242, 179, 0.5);
    color: #fff;
    font-size: 7pt;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 1.2mm 3.5mm;
    border-radius: 999px;
  }}

  /* Page body padding */
  .page-body {{
    padding: 3.5mm 11mm 5mm;
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 5.5mm;
  }}

  /* Script tagline (Image 1 inspiration) */
  .script-tagline {{
    text-align: center;
    font-family: 'Dancing Script', cursive;
    font-size: 23pt;
    font-weight: 700;
    color: var(--rose);
    line-height: 1.1;
    margin-top: 0.5mm;
  }}

  /* 3-Photo feature strip (Image 1 Tortas top banner) */
  .photo-strip {{
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 4mm;
  }}
  .photo-card {{
    position: relative;
    height: 38mm;
    border-radius: 4.5mm;
    overflow: hidden;
    border: 2px solid var(--blush);
    box-shadow: 0 2mm 4.5mm rgba(158, 44, 83, 0.1);
  }}
  .photo-card img {{
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }}
  .photo-caption {{
    position: absolute;
    bottom: 2mm;
    left: 2.2mm;
    background: rgba(255, 250, 243, 0.92);
    color: var(--rose-deep);
    font-size: 6.8pt;
    font-weight: 700;
    letter-spacing: 0.04em;
    padding: 0.9mm 2.6mm;
    border-radius: 999px;
  }}

  /* Section header (Image 1 inspiration: bold rose title + wavy flourish + price badge) */
  .sec-head {{
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 3mm;
  }}
  .sec-title-group {{
    display: flex;
    align-items: center;
    gap: 2.5mm;
  }}
  .sec-title {{
    font-family: 'Fraunces', Georgia, serif;
    font-size: 16.5pt;
    font-weight: 700;
    color: var(--rose);
    line-height: 1.05;
  }}
  .wave-accent {{
    width: 15mm;
    height: 3mm;
    display: block;
  }}
  .sec-badge {{
    background: var(--rose);
    color: #fff;
    font-size: 8pt;
    font-weight: 700;
    padding: 1.2mm 3.8mm;
    border-radius: 999px;
    letter-spacing: 0.04em;
  }}
  .sec-badge.soft {{
    background: #fff;
    color: var(--rose-deep);
    border: 1.2px solid var(--rose);
  }}

  /* 2-Column cookie grid with circular thumbnails (Image 1 Tortas) */
  .items-grid {{
    display: grid;
    grid-template-columns: 1fr 1fr;
    column-gap: 6.5mm;
    row-gap: 5.5mm;
  }}
  .items-grid.cols-3 {{
    grid-template-columns: repeat(3, 1fr);
    column-gap: 4mm;
  }}

  .item-card {{
    display: flex;
    align-items: flex-start;
    gap: 3.5mm;
  }}
  .item-thumb {{
    width: 18mm;
    height: 18mm;
    flex: 0 0 18mm;
    border-radius: 50%;
    overflow: hidden;
    border: 1.8px solid var(--blush);
    background: #fff;
    box-shadow: 0 1.2mm 3mm rgba(59, 34, 23, 0.12);
  }}
  .item-card.compact .item-thumb {{
    width: 16.5mm;
    height: 16.5mm;
    flex: 0 0 16.5mm;
    border-color: #fff;
  }}
  .item-thumb img {{
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }}
  .item-info {{
    flex: 1;
    min-width: 0;
  }}
  .item-top {{
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 2mm;
    border-bottom: 1px dotted rgba(196, 63, 107, 0.28);
    padding-bottom: 0.9mm;
    margin-bottom: 1.1mm;
  }}
  .item-title-wrap {{
    display: flex;
    align-items: baseline;
    gap: 1.5mm;
    flex-wrap: wrap;
  }}
  .item-name {{
    font-size: 9.2pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.02em;
    color: var(--rose-deep);
  }}
  .item-meta {{
    font-size: 6.8pt;
    font-weight: 600;
    color: var(--choco-soft);
    background: rgba(255, 255, 255, 0.8);
    padding: 0.3mm 1.8mm;
    border-radius: 999px;
  }}
  .item-price {{
    font-size: 9.6pt;
    font-weight: 800;
    color: var(--choco);
    white-space: nowrap;
  }}
  .item-desc {{
    font-family: 'Lato', sans-serif;
    font-size: 8pt;
    line-height: 1.38;
    color: var(--choco-soft);
  }}

  /* Soft Blush Pink Highlight Box (Image 1 Waffles / Copas Heladas inspiration) */
  .pink-panel {{
    background: var(--blush);
    border-radius: 5.5mm;
    padding: 5.5mm 6mm;
    border: 1.2px solid rgba(196, 63, 107, 0.2);
  }}
  .pink-panel .item-top {{
    border-bottom-color: rgba(158, 44, 83, 0.22);
  }}
  .pink-panel .item-desc {{
    color: #4f2c22;
  }}

  /* Brookie Warm Spotlight Card (Page 2 bottom) */
  .brookie-panel {{
    background: linear-gradient(135deg, #fdf0d5 0%, #fce3ec 100%);
    border-radius: 5.5mm;
    padding: 5.5mm 6mm;
    border: 1.5px solid rgba(182, 104, 50, 0.25);
    display: flex;
    align-items: center;
    gap: 6mm;
  }}
  .brookie-photo {{
    width: 42mm;
    height: 30mm;
    flex: 0 0 42mm;
    border-radius: 4mm;
    overflow: hidden;
    border: 2.2px solid #fff;
    box-shadow: 0 2mm 4.5mm rgba(59, 34, 23, 0.15);
  }}
  .brookie-photo img {{
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }}
  .brookie-body {{
    flex: 1;
  }}
  .brookie-eyebrow {{
    display: inline-block;
    background: var(--choco);
    color: var(--butter);
    font-size: 6.5pt;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 0.8mm 2.5mm;
    border-radius: 999px;
    margin-bottom: 1.2mm;
  }}
  .brookie-head {{
    display: flex;
    align-items: baseline;
    justify-content: space-between;
  }}
  .brookie-title {{
    font-family: 'Fraunces', Georgia, serif;
    font-size: 16pt;
    font-weight: 700;
    color: var(--choco);
  }}
  .brookie-price {{
    font-size: 14pt;
    font-weight: 800;
    color: var(--rose-deep);
  }}
  .brookie-desc {{
    font-family: 'Lato', sans-serif;
    font-size: 8.5pt;
    color: var(--choco-soft);
    margin-top: 1mm;
  }}

  /* Page 3: Combos + Promo Merienda two-column editorial split */
  .p3-top-split {{
    display: grid;
    grid-template-columns: 1.22fr 0.78fr;
    gap: 5mm;
    align-items: stretch;
  }}

  .combos-card {{
    background: var(--blush-soft);
    border: 1.4px solid var(--blush);
    border-radius: 5mm;
    padding: 4.5mm 5mm;
    display: flex;
    flex-direction: column;
  }}

  /* Ribbon banner header (Image 2 CAFETERIA / BRUNCH TIME inspiration) */
  .ribbon-title {{
    display: inline-block;
    background: var(--rose);
    color: #fff;
    font-family: 'Fraunces', Georgia, serif;
    font-size: 12.5pt;
    font-weight: 700;
    padding: 1.3mm 5mm;
    border-radius: 2mm;
    letter-spacing: 0.03em;
    margin-bottom: 3mm;
    align-self: flex-start;
  }}

  .combo-row {{
    display: flex;
    align-items: center;
    gap: 3mm;
    padding: 2mm 0;
    border-bottom: 1px dashed rgba(196, 63, 107, 0.24);
  }}
  .combo-row:last-of-type {{
    border-bottom: none;
  }}
  .combo-thumb {{
    width: 12.5mm;
    height: 12.5mm;
    flex: 0 0 12.5mm;
    border-radius: 2.5mm;
    overflow: hidden;
    border: 1.4px solid #fff;
    box-shadow: 0 1mm 2mm rgba(59, 34, 23, 0.1);
  }}
  .combo-thumb img {{
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }}
  .combo-info {{
    flex: 1;
  }}
  .combo-top {{
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 2mm;
  }}
  .combo-name {{
    font-size: 8.5pt;
    font-weight: 700;
    text-transform: uppercase;
    color: var(--rose-deep);
  }}
  .combo-tag {{
    font-size: 6.5pt;
    font-weight: 600;
    background: #fff;
    color: var(--rose);
    padding: 0.3mm 1.8mm;
    border-radius: 999px;
    margin-left: 1mm;
    vertical-align: middle;
  }}
  .combo-price {{
    font-size: 9.2pt;
    font-weight: 800;
    color: var(--choco);
    white-space: nowrap;
  }}
  .combo-desc {{
    font-family: 'Lato', sans-serif;
    font-size: 7.2pt;
    color: var(--choco-soft);
    line-height: 1.3;
    margin-top: 0.5mm;
  }}

  /* Promo Merienda Box (Image 2 BRUNCH TIME framed box inspiration) */
  .merienda-card {{
    background: var(--blush);
    border: 2px solid var(--rose);
    border-radius: 5mm;
    padding: 4.5mm 4.5mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }}
  .merienda-header {{
    text-align: center;
    border-bottom: 1.5px solid rgba(196, 63, 107, 0.3);
    padding-bottom: 2.5mm;
    margin-bottom: 2.5mm;
  }}
  .merienda-eyebrow {{
    font-size: 6.8pt;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--rose-deep);
  }}
  .merienda-title {{
    font-family: 'Fraunces', Georgia, serif;
    font-size: 14.5pt;
    font-weight: 800;
    color: var(--rose);
    line-height: 1.1;
    margin-top: 0.6mm;
  }}
  .merienda-row {{
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 2mm;
    padding: 2mm 0;
    border-bottom: 1px dotted rgba(158, 44, 83, 0.25);
  }}
  .merienda-row:last-of-type {{
    border-bottom: none;
  }}
  .merienda-name {{
    font-size: 8.2pt;
    font-weight: 700;
    color: var(--choco);
    text-transform: uppercase;
  }}
  .merienda-desc {{
    font-family: 'Lato', sans-serif;
    font-size: 6.9pt;
    color: #5a3428;
    line-height: 1.25;
  }}
  .merienda-price {{
    font-size: 9.5pt;
    font-weight: 800;
    color: var(--rose-deep);
    white-space: nowrap;
  }}
  .merienda-foot {{
    margin-top: 2mm;
    background: rgba(255, 250, 243, 0.8);
    border-radius: 2.5mm;
    padding: 1.8mm 2.5mm;
    font-size: 6.8pt;
    color: var(--choco-soft);
    text-align: center;
    line-height: 1.35;
  }}

  /* Zebra-striped drinks section (Image 3 JUGOS & BATIDOS inspiration!) */
  .drinks-section {{
    margin-top: 1mm;
  }}
  .drinks-grid {{
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6mm;
  }}
  .drinks-cat-title {{
    font-family: 'Poppins', sans-serif;
    font-size: 12.5pt;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--rose);
    margin-bottom: 2.2mm;
    padding-bottom: 1mm;
    border-bottom: 1.4px solid var(--blush);
  }}
  .drinks-cat-title.spaced {{
    margin-top: 4mm;
  }}
  .zebra-row {{
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 2.6mm 3.8mm;
    border-radius: 1.8mm;
    font-size: 9.2pt;
  }}
  .zebra-row.is-pink {{
    background: var(--blush-row);
  }}
  .z-name {{
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    color: var(--choco);
  }}
  .z-price {{
    font-weight: 800;
    color: var(--rose-deep);
  }}

  /* Bottom Info Strip (Page 3) */
  .info-strip {{
    margin-top: auto;
    background: var(--cream-warm);
    border: 1.4px solid var(--blush);
    border-radius: 4.5mm;
    padding: 3.8mm 5mm;
    display: grid;
    grid-template-columns: 1.15fr 1fr 0.95fr;
    gap: 4.5mm;
  }}
  .info-col h4 {{
    font-size: 7.4pt;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--rose);
    margin-bottom: 1.2mm;
  }}
  .info-col p {{
    font-family: 'Lato', sans-serif;
    font-size: 7.2pt;
    line-height: 1.42;
    color: var(--choco-soft);
  }}
  .info-col strong {{
    color: var(--choco);
  }}

  /* Savings Callout Banner (Page 2) */
  .savings-pill {{
    background: var(--rose-deep);
    color: #fffaf3;
    border-radius: 999px;
    padding: 2mm 5mm;
    font-size: 7.6pt;
    text-align: center;
    letter-spacing: 0.02em;
  }}
  .savings-pill strong {{
    color: var(--butter);
  }}

  /* Consistent Page Footer */
  .page-footer {{
    background: var(--cream-warm);
    border-top: 1px solid rgba(196, 63, 107, 0.15);
    padding: 2.8mm 11mm;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 7pt;
    color: var(--choco-soft);
  }}
  .page-footer strong {{
    color: var(--rose-deep);
  }}
</style>
</head>
<body>

  <!-- ==================== PAGE 1 ==================== -->
  <section class="page">
    <div class="micro-strip">
      <span>Nuestras cookies son artesanales y horneadas en el día</span>
      <span>Almagro · Buenos Aires · @hausofcookies.ar</span>
    </div>

    <div class="awning-wrap">
      <div class="awning-left">
        <span class="pill-tag">Full Menu · Noviembre 2026</span>
        <strong>Cocinadas en el día</strong>
        Decoradas en el momento, listas para vos.
      </div>

      <div class="awning-logo">
        <img src="{logo}" alt="Haus of Cookies" />
      </div>

      <div class="awning-right">
        <div class="loc-box">
          <div class="loc-title">Horarios &amp; Local</div>
          Lun, Mar, Jue a Dom · 13 a 20 hs<br />
          Sánchez de Bustamante 511 · Almagro
        </div>
      </div>
    </div>
    <div class="awning-scallops"></div>

    <div class="page-body">
      <div class="script-tagline">La vida es más rica con una cookie calentita</div>

      <!-- Top 3-Photo Editorial Strip -->
      <div class="photo-strip">
        <div class="photo-card">
          <img src="{feat1}" alt="Cookies artesanales recién horneadas" />
          <span class="photo-caption">Horneadas cada día</span>
        </div>
        <div class="photo-card">
          <img src="{feat2}" alt="Red Velvet Nutella" />
          <span class="photo-caption">Red Velvet Nutella</span>
        </div>
        <div class="photo-card">
          <img src="{feat3}" alt="Choco Dubai con pistacho" />
          <span class="photo-caption">Choco Dubai · Deluxe</span>
        </div>
      </div>

      <!-- Cookies Clásicas -->
      <div>
        <div class="sec-head">
          <div class="sec-title-group">
            <h2 class="sec-title">Cookies Clásicas</h2>
            {wave_svg}
          </div>
          <span class="sec-badge">Todas $5.500</span>
        </div>
        <div class="items-grid">
          {clasicas_html}
        </div>
      </div>

      <!-- Clásicas Especiales (Soft Blush Pink Highlight Panel) -->
      <div class="pink-panel">
        <div class="sec-head" style="margin-bottom: 3.5mm;">
          <div class="sec-title-group">
            <h2 class="sec-title">Clásicas Especiales</h2>
            {wave_svg}
          </div>
          <span class="sec-badge soft">Todas $6.500</span>
        </div>
        <div class="items-grid">
          {especiales_html}
        </div>
      </div>
    </div>

    <footer class="page-footer">
      <span><strong>Haus of Cookies</strong> · Precios directos de mostrador y WhatsApp</span>
      <span>www.hausofcookies.com.ar</span>
      <span><strong>Página 1 / 3</strong></span>
    </footer>
  </section>

  <!-- ==================== PAGE 2 ==================== -->
  <section class="page">
    <div class="sub-header">
      <img src="{logo}" alt="Haus of Cookies" />
      <span class="sub-header-quote">Rellenos irresistibles en cada bocado</span>
      <span class="sub-header-tag">Rellenas · Deluxe · Brookie</span>
    </div>
    <div class="awning-scallops"></div>

    <div class="page-body" style="gap: 4.2mm;">
      <!-- Cookies Rellenas -->
      <div>
        <div class="sec-head">
          <div class="sec-title-group">
            <h2 class="sec-title">Cookies Rellenas</h2>
            {wave_svg}
          </div>
          <span class="sec-badge">Todas $7.500</span>
        </div>
        <div class="items-grid">
          {rellenas_html}
        </div>
      </div>

      <!-- Cookies Deluxe (Blush Pink Feature Card) -->
      <div class="pink-panel">
        <div class="sec-head" style="margin-bottom: 2.8mm;">
          <div class="sec-title-group">
            <h2 class="sec-title">Cookies Deluxe</h2>
            {wave_svg}
          </div>
          <span class="sec-badge soft">Todas $8.500</span>
        </div>
        <div class="items-grid">
          {deluxe_html}
        </div>
      </div>

      <!-- Brookie Spotlight -->
      <div class="brookie-panel">
        <div class="brookie-photo">
          <img src="{brookie_img}" alt="Brookie artesanal" />
        </div>
        <div class="brookie-body">
          <span class="brookie-eyebrow">150gr · Favorito de la casa</span>
          <div class="brookie-head">
            <h2 class="brookie-title">Brookie Artesanal</h2>
            <span class="brookie-price">$7.000</span>
          </div>
          <p class="brookie-desc">
            Brownie artesanal marmoleado con trozos de galleta choco chips. Intenso, húmedo por dentro y crocante por fuera.
          </p>
        </div>
      </div>

      <div class="savings-pill">
        <strong>Tip Haus:</strong> Pidiendo directo en el local o por WhatsApp ahorrás hasta un <strong>30% de comisión</strong> frente a las apps de delivery.
      </div>
    </div>

    <footer class="page-footer">
      <span><strong>Haus of Cookies</strong> · Todas nuestras cookies salen calentitas (avisá en caja si las preferís a temp. ambiente)</span>
      <span><strong>Página 2 / 3</strong></span>
    </footer>
  </section>

  <!-- ==================== PAGE 3 ==================== -->
  <section class="page">
    <div class="sub-header">
      <img src="{logo}" alt="Haus of Cookies" />
      <span class="sub-header-quote">Para compartir o disfrutar con un buen café</span>
      <span class="sub-header-tag">Combos · Cafetería · Bebidas</span>
    </div>
    <div class="awning-scallops"></div>

    <div class="page-body" style="gap: 4.5mm;">
      <!-- Top Split: Combos Box + Promo Merienda -->
      <div class="p3-top-split">
        <div class="combos-card">
          <span class="ribbon-title">Combos Box</span>
          {combos_html}
        </div>

        <div class="merienda-card">
          <div>
            <div class="merienda-header">
              <div class="merienda-eyebrow">Promo Merienda</div>
              <div class="merienda-title">Café + Cookie</div>
            </div>
            {meriendas_html}
          </div>
          <div class="merienda-foot">
            <strong>Cafés incluidos:</strong> Espresso, Americano, Cortado, Cappuccino o Café con Leche.
          </div>
        </div>
      </div>

      <!-- Zebra-Striped Cafés & Bebidas (Image 3 Inspiration) -->
      <div class="drinks-section">
        <div class="drinks-grid">
          <div>
            <h3 class="drinks-cat-title">Cafetería</h3>
            {render_zebra_rows(cafeteria)}
          </div>
          <div>
            <h3 class="drinks-cat-title">Lattes Especiales</h3>
            {render_zebra_rows(lattes)}

            <h3 class="drinks-cat-title spaced">Bebidas Frías</h3>
            {render_zebra_rows(bebidas)}
          </div>
        </div>
      </div>

      <!-- Bottom Info Strip -->
      <div class="info-strip">
        <div class="info-col">
          <h4>¿Cómo recalentar?</h4>
          <p>
            <strong>Airfryer:</strong> 5 min a 160–180°C (recomendado).<br />
            <strong>Hornito:</strong> 5 min a 180°C.<br />
            <strong>Microondas:</strong> intervalos de 10 seg.
          </p>
        </div>
        <div class="info-col">
          <h4>Horarios &amp; Ubicación</h4>
          <p>
            <strong>Lun, Mar, Jue a Dom:</strong> 13:00 a 20:00 hs.<br />
            <strong>Miércoles:</strong> cerrado.<br />
            Sánchez de Bustamante 511, Almagro, CABA.
          </p>
        </div>
        <div class="info-col">
          <h4>Pedidos Directos</h4>
          <p>
            <strong>WhatsApp:</strong> +54 9 11 3051-5801<br />
            <strong>Instagram:</strong> @hausofcookies.ar<br />
            <strong>Web:</strong> hausofcookies.com.ar
          </p>
        </div>
      </div>
    </div>

    <footer class="page-footer">
      <span><strong>Haus of Cookies</strong> · Menú Noviembre 2026</span>
      <span>¡Gracias por elegirnos!</span>
      <span><strong>Página 3 / 3</strong></span>
    </footer>
  </section>

</body>
</html>
"""


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    PREVIEW_DIR.mkdir(parents=True, exist_ok=True)

    html = build_html()
    html_path = PREVIEW_DIR / "full-menu.html"
    html_path.write_text(html, encoding="utf-8")

    print("Rendering PDF with Chromium via Playwright...")
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        page.set_content(html, wait_until="networkidle")
        page.evaluate("() => document.fonts.ready")
        page.pdf(
            path=str(OUT_PDF),
            format="A4",
            print_background=True,
            margin={"top": "0", "right": "0", "bottom": "0", "left": "0"},
            prefer_css_page_size=True,
        )
        browser.close()

    print(f"PDF written: {OUT_PDF} ({OUT_PDF.stat().st_size / 1024:.1f} KB)")

    # Render each page to WebP (for the site viewer) and PNG (for visual inspection)
    doc = fitz.open(str(OUT_PDF))
    print(f"Total PDF pages: {len(doc)}")
    for idx, pdf_page in enumerate(doc, start=1):
        pix = pdf_page.get_pixmap(dpi=150)
        img = Image.open(io.BytesIO(pix.tobytes("png")))
        webp_path = OUT_DIR / f"full-menu-{idx}.webp"
        img.save(webp_path, format="WEBP", quality=88, method=6)
        png_path = PREVIEW_DIR / f"full-menu-{idx}.png"
        img.save(png_path, format="PNG")
        print(f"  Page {idx}: {img.size[0]}x{img.size[1]} -> {webp_path.name} ({webp_path.stat().st_size / 1024:.1f} KB)")
    doc.close()


if __name__ == "__main__":
    main()
