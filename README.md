# Haus of Cookies

Rediseño editorial retro-contemporáneo del sitio web de **Haus of Cookies**, desarrollado con **HTML, CSS, JavaScript, React y Node.js**.

## Qué se mantuvo

- Todas las secciones del sitio original: **Hero**, **Nuestras Cookies**, **Menú (PDFs)**, **Recalentá**, **Preguntas Frecuentes**, **¿Dónde estamos? (mapa)** y **Footer**.
- Todos los productos reales, pesos, descripciones y enlaces (WhatsApp catálogo, PedidosYa, Instagram `@hausofcookies.ar`, Google Maps y PDFs).
- El logotipo original de Haus of Cookies y la fotografía real de producto.

## Qué se rediseñó

- **Header**: transparente sobre el hero y barra compacta fija color crema al hacer scroll, más menú móvil a pantalla completa.
- **Hero**: fotografía a pantalla completa con zoom lento ambiental, parallax suave en desktop, brillo rosa-violeta y CTA principal.
- **Identidad y Menú**: grilla editorial asimétrica con filtros por categoría, fondos variables derivados de la paleta de marca y hover interactivo.
- **Recalentá y FAQ**: guía visual numerada en 3 pasos y acordeón accesible con `aria-expanded`.
- **Footer**: fondo chocolate oscuro con textura sutil y tipografía decorativa de fondo.

## Dónde editar cada recurso

- **Colores, tipografías, espaciados y radios**: `client/src/styles/tokens.css`
- **Estilos de secciones y responsive**: `client/src/styles/index.css`
- **Textos, productos, FAQs, pasos de recalentado y enlaces**: `client/src/data/hausData.js`
- **Imágenes y logotipo**: `client/public/images/`

## Comandos

```bash
# Instalar dependencias
npm run install:all

# Iniciar React (5173) y Node (3001) en paralelo
npm run dev

# Compilar frontend para producción
npm run build
```
