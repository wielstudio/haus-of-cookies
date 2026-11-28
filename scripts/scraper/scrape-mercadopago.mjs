import fs from 'fs';
import path from 'path';

const URL_MENU = 'https://www.mercadopago.com.ar/menu/67015897';
const OUT_DIR = 'scraped-data';
const FOTOS_DIR = `${OUT_DIR}/fotos`;

const HDRS = {
  'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  'accept-language': 'es-AR,es;q=0.9'
};

function parseArsPrice(str) {
  if (str == null) return null;
  if (typeof str === 'number') return str;
  const cleaned = String(str).replace(/[^0-9,.-]/g, '').replace(/\./g, '').replace(',', '.');
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : null;
}

function slugify(str) {
  return String(str || 'item')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function detectExt(contentType, url) {
  const ct = (contentType || '').toLowerCase();
  if (ct.includes('webp')) return '.webp';
  if (ct.includes('png')) return '.png';
  if (ct.includes('jpeg') || ct.includes('jpg')) return '.jpg';
  if (ct.includes('avif')) return '.avif';
  const ext = path.extname(new URL(url).pathname).toLowerCase();
  if (['.webp', '.png', '.jpg', '.jpeg', '.avif'].includes(ext)) return ext === '.jpeg' ? '.jpg' : ext;
  return '.webp';
}

function csvEscape(v) {
  const s = v == null ? '' : String(v);
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

async function downloadImage(url, destBase) {
  const res = await fetch(url, { headers: { ...HDRS, accept: 'image/avif,image/webp,image/*,*/*;q=0.8' } });
  if (!res.ok) return null;
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 500) return null;
  const ext = detectExt(res.headers.get('content-type') || '', url);
  const finalPath = `${destBase}${ext}`;
  fs.writeFileSync(finalPath, buf);
  return { path: finalPath.replace(/\\/g, '/'), bytes: buf.length };
}

async function main() {
  fs.mkdirSync(FOTOS_DIR, { recursive: true });

  const html = await (await fetch(URL_MENU, { headers: HDRS })).text();
  const marker = '_n.ctx.r=';
  const startIdx = html.indexOf(marker);
  if (startIdx === -1) throw new Error('No se encontró _n.ctx.r= en la página');
  const jsonStart = startIdx + marker.length;
  const endIdx = html.indexOf(';_n.ctx.r.', jsonStart);
  const rawStr = html.slice(jsonStart, endIdx !== -1 ? endIdx : html.indexOf('</script>', jsonStart)).trim();
  const storeData = JSON.parse(rawStr).appProps?.pageProps?.data;
  if (!storeData) throw new Error('No se encontró appProps.pageProps.data');

  const now = new Date().toISOString();
  const seenIds = new Set();
  const productos = [];

  for (const cat of storeData.catalog || []) {
    const categoria = cat.title || 'Sin categoría';
    for (const item of cat.items || []) {
      if (item.id && seenIds.has(item.id)) continue;
      if (item.id) seenIds.add(item.id);

      const precio = parseArsPrice(item.price);
      const precioOriginal = parseArsPrice(item.original_price);
      productos.push({
        id_externo: item.id || '',
        categoria,
        nombre: (item.title || '').trim(),
        descripcion: (item.subtitle || '').replace(/\u00a0/g, ' ').trim(),
        precio,
        precio_original: precioOriginal,
        descuento: item.discount || null,
        ahorro: precioOriginal && precio ? precioOriginal - precio : 0,
        moneda: 'ARS',
        disponible: item.enabled !== false,
        imagen_url: item.image_url || null,
        imagen_local: null,
        url_producto: item.link ? `https://www.mercadopago.com.ar${item.link}` : URL_MENU
      });
    }
  }

  let coverLocal = null;
  let logoLocal = null;
  if (storeData.cover) {
    const r = await downloadImage(storeData.cover, `${FOTOS_DIR}/_store-cover`);
    if (r) coverLocal = r.path;
  }
  if (storeData.logo) {
    const r = await downloadImage(storeData.logo, `${FOTOS_DIR}/_store-logo`);
    if (r) logoLocal = r.path;
  }

  // Descargar fotos de productos (6 en paralelo)
  let next = 0;
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (next < productos.length) {
      const idx = next++;
      const p = productos[idx];
      if (!p.imagen_url) continue;
      const prefix = String(idx + 1).padStart(2, '0');
      const r = await downloadImage(p.imagen_url, `${FOTOS_DIR}/${prefix}-${slugify(p.nombre)}`);
      if (r) {
        p.imagen_local = r.path;
        p.imagen_bytes = r.bytes;
      }
    }
  }));

  const catalogo = {
    fuente: 'mercadopago',
    url: URL_MENU,
    store_id: storeData.store_id,
    titulo: storeData.title,
    subtitulo: storeData.subtitle,
    cover_url: storeData.cover || null,
    cover_local: coverLocal,
    logo_url: storeData.logo || null,
    logo_local: logoLocal,
    total_categorias: (storeData.catalog || []).length,
    total_productos: productos.length,
    capturado_en: now,
    productos
  };

  fs.writeFileSync(`${OUT_DIR}/productos.json`, JSON.stringify(catalogo, null, 2));

  const headers = ['categoria', 'nombre', 'descripcion', 'precio', 'precio_original', 'descuento', 'ahorro', 'moneda', 'disponible', 'imagen_local', 'imagen_url', 'id_externo'];
  const csvLines = [
    headers.join(','),
    ...productos.map(p => [
      p.categoria, p.nombre, p.descripcion, p.precio, p.precio_original,
      p.descuento, p.ahorro, p.moneda, p.disponible, p.imagen_local || '', p.imagen_url || '', p.id_externo
    ].map(csvEscape).join(','))
  ];
  fs.writeFileSync(`${OUT_DIR}/productos.csv`, '\uFEFF' + csvLines.join('\n'), 'utf8');

  const promos = {
    generado_en: now,
    fuente: URL_MENU,
    resumen: {
      total_productos: productos.length,
      productos_con_20_off: productos.filter(p => p.descuento === '20% OFF').length,
      combos_con_25_off: productos.filter(p => p.descuento === '25% OFF').length
    },
    combos: productos.filter(p => p.categoria === 'Cookie Combos').map(p => ({
      nombre: p.nombre,
      descripcion: p.descripcion,
      precio: p.precio,
      precio_original: p.precio_original,
      ahorro: p.ahorro,
      descuento: p.descuento,
      imagen_local: p.imagen_local
    }))
  };
  fs.writeFileSync(`${OUT_DIR}/promos.json`, JSON.stringify(promos, null, 2));

  console.log(`OK: ${productos.length} productos, ${productos.filter(p => p.imagen_local).length + (coverLocal ? 1 : 0) + (logoLocal ? 1 : 0)} fotos en ${FOTOS_DIR}`);
}

main().catch(err => { console.error(err); process.exit(1); });
