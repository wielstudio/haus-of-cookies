"""
Full Menu (V2) en INGLÉS: toma el HTML en español de build_full_menu_pdf.py, traduce los textos con TRANSLATIONS
y lo exporta igual que la versión en español.

Salida (client/public/menu/):
  - full-menu-en-haus-of-cookies.pdf
  - full-menu-en-1.webp .. full-menu-en-3.webp

Uso:  python scripts/menu/build_full_menu_en.py
Para cambiar una traducción: editá TRANSLATIONS (clave = texto en español tal como está en build_full_menu_pdf.py).
"""
import io
import re
import sys
from pathlib import Path

import fitz
from PIL import Image
from playwright.sync_api import sync_playwright

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build_full_menu_pdf as base  # noqa: E402

OUT_DIR = base.OUT_DIR
OUT_PDF = OUT_DIR / "full-menu-en-haus-of-cookies.pdf"

TRANSLATIONS = {
    "Nuestras cookies son artesanales y horneadas en el día": "Our cookies are handcrafted and baked fresh every day",
    "Full Menu · Noviembre 2026": "Full Menu · November 2026",
    "Cocinadas en el día": "Baked fresh daily",
    "Decoradas en el momento, listas para vos.": "Decorated on the spot, ready for you.",
    "Horarios &amp; Local": "Hours &amp; Location",
    "Lun, Mar, Jue a Dom · 13 a 20 hs": "Mon, Tue, Thu to Sun · 1 to 8 pm",
    "Sánchez de Bustamante 511 · Almagro": "Sánchez de Bustamante 511 · Almagro",
    "La vida es más rica con una cookie calentita": "Life is sweeter with a warm cookie",
    "Horneadas cada día": "Baked every day",
    "Choco Dubai · Deluxe": "Choco Dubai · Deluxe",
    "Cookies Clásicas": "Classic Cookies",
    "Todas $5.500": "All $5,500",
    "Galleta artesanal de vainilla con trozos de chocolate con leche.": "Artisan vanilla cookie with milk chocolate chunks.",
    "Galleta artesanal de red velvet con trozos de chocolate blanco.": "Artisan red velvet cookie with white chocolate chunks.",
    "Galleta artesanal de canela con frosting de queso crema.": "Artisan cinnamon cookie with cream cheese frosting.",
    "Galleta artesanal de chocolate con trozos de chocolate con leche.": "Artisan chocolate cookie with milk chocolate chunks.",
    "Galleta artesanal con trozos de Oreo, chocolate con leche y blanco.": "Artisan cookie with Oreo, milk and white chocolate chunks.",
    "Galleta artesanal de vainilla con centro de pie de lima y merenguitos.": "Artisan vanilla cookie with a lemon pie center and mini meringues.",
    "Clásicas Especiales": "Special Classics",
    "Todas $6.500": "All $6,500",
    "Galleta artesanal de vainilla con trozos de pistacho y chocolate blanco.": "Artisan vanilla cookie with pistachio and white chocolate chunks.",
    "Choco Tiramisú": "Choco Tiramisu",
    "Galleta artesanal de chocolate con centro de crema de café.": "Artisan chocolate cookie with a coffee cream center.",
    "Galleta artesanal de vainilla y avellanas con chocolate con leche y blanco.": "Artisan vanilla and hazelnut cookie with milk and white chocolate.",
    "· Precios directos de mostrador y WhatsApp": "· Direct counter and WhatsApp prices",
    "Página 1 / 3": "Page 1 / 3",
    "Página 2 / 3": "Page 2 / 3",
    "Página 3 / 3": "Page 3 / 3",
    "Rellenos irresistibles en cada bocado": "Irresistible fillings in every bite",
    "Rellenas · Deluxe · Brookie": "Filled · Deluxe · Brookie",
    "Cookies Rellenas": "Filled Cookies",
    "Todas $7.500": "All $7,500",
    "Galleta artesanal de vainilla con trozos de chocolate con leche y relleno de Nutella.": "Artisan vanilla cookie with milk chocolate chunks and a Nutella filling.",
    "Galleta artesanal de red velvet con trozos de chocolate con leche y relleno de Nutella.": "Artisan red velvet cookie with milk chocolate chunks and a Nutella filling.",
    "Red Velvet Rellena": "Filled Red Velvet",
    "Galleta artesanal de red velvet con trozos de chocolate blanco, rellena de frosting de queso crema.": "Artisan red velvet cookie with white chocolate chunks, filled with cream cheese frosting.",
    "Galleta artesanal de chocolate con trozos de chocolate con leche, rellena de crema chocotorta.": "Artisan chocolate cookie with milk chocolate chunks, filled with chocotorta cream.",
    "Oreo Rellena": "Filled Oreo",
    "Galleta artesanal de vainilla con trozos de Oreo, chocolate con leche y blanco, rellena de crema de Oreo.": "Artisan vanilla cookie with Oreo, milk and white chocolate chunks, filled with Oreo cream.",
    "Choco Volcán": "Choco Volcano",
    "Galleta artesanal de chocolate con trozos de chocolate con leche, rellena de crema de chocolate semiamargo.": "Artisan chocolate cookie with milk chocolate chunks, filled with semisweet chocolate cream.",
    "Galleta artesanal de vainilla con trozos de chocolate con leche, rellena de dulce de leche.": "Artisan vanilla cookie with milk chocolate chunks, filled with dulce de leche.",
    "Cookies Deluxe": "Deluxe Cookies",
    "Todas $8.500": "All $8,500",
    "Vainilla y chocolate con trozos de chocolate con leche, rellena de Ferrero Rocher y Nutella.": "Vanilla and chocolate with milk chocolate chunks, filled with Ferrero Rocher and Nutella.",
    "Pistacho Rellena": "Filled Pistachio",
    "Galleta artesanal de vainilla con trozos de pistacho y chocolate blanco, rellena de crema de pistacho.": "Artisan vanilla cookie with pistachio and white chocolate chunks, filled with pistachio cream.",
    "Kinder Rellena": "Filled Kinder",
    "Vainilla y avellanas con trozos de chocolate con leche y blanco, rellena de crema de avellanas.": "Vanilla and hazelnut with milk and white chocolate chunks, filled with hazelnut cream.",
    "Chocolate con trozos de chocolate con leche, rellena de crema de pistacho y kadaif tostado crocante.": "Chocolate with milk chocolate chunks, filled with pistachio cream and crispy toasted kadaif.",
    "150gr · Favorito de la casa": "150gr · House favorite",
    "Brookie Artesanal": "Artisan Brookie",
    "Brownie artesanal marmoleado con trozos de galleta choco chips. Intenso, húmedo por dentro y crocante por fuera.": "Artisan marbled brownie with choco chip cookie chunks. Intense, moist inside and crispy outside.",
    "Tip Haus:": "Haus Tip:",
    "Pidiendo directo en el local o por WhatsApp ahorrás hasta un": "Ordering directly at the shop or via WhatsApp you save up to",
    "30% de comisión": "30% in fees",
    "frente a las apps de delivery.": "compared to delivery apps.",
    "· Todas nuestras cookies salen calentitas (avisá en caja si las preferís a temp. ambiente)": "· All our cookies come out warm (tell us at the counter if you prefer room temperature)",
    "Para compartir o disfrutar con un buen café": "To share or enjoy with a good coffee",
    "Combos · Cafetería · Bebidas": "Combos · Coffee · Drinks",
    "Combos Box": "Combo Boxes",
    "Combo Clásico": "Classic Combo",
    "Box x6": "Box x6",
    "Seis cookies clásicas a elección (*sólo una especial).": "Six classic cookies of your choice (*only one special).",
    "Combo Relleno": "Filled Combo",
    "Seis cookies rellenas a elección.": "Six filled cookies of your choice.",
    "Combo Deluxe": "Deluxe Combo",
    "Box x4": "Box x4",
    "Cuatro cookies deluxe a elección.": "Four deluxe cookies of your choice.",
    "Combo Mix": "Mix Combo",
    "Tres cookies clásicas y tres cookies rellenas a elección (**clásicas especiales no incluidas).": "Three classic and three filled cookies of your choice (**special classics not included).",
    "Promo Merienda": "Afternoon Snack Promo",
    "Café + Cookie": "Coffee + Cookie",
    "Café + Cookie Clásica": "Coffee + Classic Cookie",
    "Incluye café clásico a elección + 1 cookie clásica.": "Includes a classic coffee of your choice + 1 classic cookie.",
    "Café + Clásica Especial": "Coffee + Special Classic",
    "Incluye café clásico a elección + 1 clásica especial.": "Includes a classic coffee of your choice + 1 special classic.",
    "Café + Cookie Rellena": "Coffee + Filled Cookie",
    "Incluye café clásico a elección + 1 cookie rellena.": "Includes a classic coffee of your choice + 1 filled cookie.",
    "Café + Cookie Deluxe": "Coffee + Deluxe Cookie",
    "Incluye café clásico a elección + 1 cookie deluxe.": "Includes a classic coffee of your choice + 1 deluxe cookie.",
    "Cafés incluidos:": "Coffees included:",
    "Espresso, Americano, Cortado, Cappuccino o Café con Leche.": "Espresso, Americano, Cortado, Cappuccino or Coffee with Milk.",
    "Cafetería": "Coffee",
    "Café con Leche": "Coffee with Milk",
    "Lattes Especiales": "Special Lattes",
    "Latte Vainilla": "Vanilla Latte",
    "Latte Caramelo": "Caramel Latte",
    "Latte Pistacho": "Pistachio Latte",
    "Latte Avellana": "Hazelnut Latte",
    "Bebidas Frías": "Cold Drinks",
    "Gaseosas": "Soft Drinks",
    "Agua Levité": "Levité Water",
    "Agua Mineral": "Mineral Water",
    "¿Cómo recalentar?": "How to reheat?",
    "Airfryer:": "Air fryer:",
    "5 min a 160–180°C (recomendado).": "5 min at 160–180°C (recommended).",
    "Hornito:": "Toaster oven:",
    "5 min a 180°C.": "5 min at 180°C.",
    "Microondas:": "Microwave:",
    "intervalos de 10 seg.": "10-second intervals.",
    "Horarios &amp; Ubicación": "Hours &amp; Location",
    "Lun, Mar, Jue a Dom:": "Mon, Tue, Thu to Sun:",
    "13:00 a 20:00 hs.": "1:00 pm to 8:00 pm.",
    "Miércoles:": "Wednesday:",
    "cerrado.": "closed.",
    "Sánchez de Bustamante 511, Almagro, CABA.": "Sánchez de Bustamante 511, Almagro, CABA.",
    "Pedidos Directos": "Direct Orders",
    "· Menú Noviembre 2026": "· November 2026 Menu",
    "¡Gracias por elegirnos!": "Thank you for choosing us!",
}


def translate(html: str) -> str:
    missing = []
    for es, en in TRANSLATIONS.items():
        pattern = re.compile(r"(>\s*)" + re.escape(es) + r"(\s*<)")
        html, n = pattern.subn(lambda m: m.group(1) + en + m.group(2), html)
        if n == 0:
            missing.append(es)
    if missing:
        print("Sin coincidencia (revisar):", *missing, sep="\n  - ")
    return html.replace('lang="es"', 'lang="en"')


def main():
    html = translate(base.build_html())
    preview = base.PREVIEW_DIR
    preview.mkdir(parents=True, exist_ok=True)
    (preview / "full-menu-en.html").write_text(html, encoding="utf-8")
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        page.set_content(html, wait_until="networkidle")
        page.evaluate("() => document.fonts.ready")
        page.pdf(path=str(OUT_PDF), format="A4", print_background=True, margin={"top": "0", "right": "0", "bottom": "0", "left": "0"}, prefer_css_page_size=True)
        browser.close()
    doc = fitz.open(str(OUT_PDF))
    for idx, pdf_page in enumerate(doc, start=1):
        img = Image.open(io.BytesIO(pdf_page.get_pixmap(dpi=150).tobytes("png")))
        img.save(OUT_DIR / f"full-menu-en-{idx}.webp", format="WEBP", quality=88, method=6)
        print(f"full-menu-en-{idx}.webp", img.size)
    doc.close()


if __name__ == "__main__":
    main()
