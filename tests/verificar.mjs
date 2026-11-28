// Verificación de la página: zonas contra datos.json, red sin peticiones externas,
// sin conexión, accesibilidad (axe) y capturas para revisión.
// Uso: node tests/verificar.mjs [url_base]   (por omisión http://localhost:8765/)
import { chromium } from 'playwright-core';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const CHROME = process.env.CHROME || '/usr/bin/google-chrome';
import fs from 'node:fs';
import path from 'node:path';

const RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const BASE = process.argv[2] || 'http://localhost:8765/';
const datos = JSON.parse(fs.readFileSync(path.join(RAIZ, 'sitio/data/datos.json'), 'utf8'));
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const OUT = path.join(RAIZ, 'capturas');
fs.mkdirSync(OUT, { recursive: true });
let fallas = 0;
const ok = (c, m) => { console.log((c ? 'OK   ' : 'FALLA') + ' ' + m); if (!c) fallas++; };

const browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox'] });

async function pagina(vp, opts = {}) {
  const ctx = await browser.newContext({ viewport: vp, reducedMotion: opts.reduce ? 'reduce' : 'no-preference', offline: !!opts.offline });
  const p = await ctx.newPage();
  const externas = [], errores = [];
  p.on('request', r => { const u = r.url(); if (!u.startsWith(BASE) && !u.startsWith('data:') && !u.startsWith('file:')) externas.push(u); });
  p.on('pageerror', e => errores.push(e.message));
  p.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
  return { ctx, p, externas, errores };
}
async function mostrarTodo(p) {
  await p.evaluate(() => document.querySelectorAll('[data-animar],.escalera-cuerpo').forEach(n => n.classList.add('visible')));
  await p.waitForTimeout(1300);
}

// a) las diez zonas contra datos.json
{
  const { ctx, p, externas, errores } = await pagina({ width: 1280, height: 900 });
  await p.goto(BASE); await p.waitForTimeout(800);
  for (const z of datos.zonas) {
    await p.click(`.zona-btn[data-zona="${z.codigo}"]`);
    await p.waitForTimeout(150);
    const txt = await p.locator('#tarjetas').innerText();
    const fmt = n => new Intl.NumberFormat('es-MX', { maximumFractionDigits: 1 }).format(n);
    let bien = txt.includes(z.codigo);
    for (const c of z.corredores) {
      bien = bien && txt.includes(fmt(c.tg_min)) && txt.includes(c.hora_referencia) && txt.includes(c.ruta);
      const tgJs = await p.evaluate(([zz, r]) => window.__dijkstraTg(zz, r), [z.codigo, c.ruta]);
      ok(Math.abs(tgJs - c.tg_min) < 1e-6, `${z.codigo} ${c.ruta}: Dijkstra en el navegador = ${tgJs}, Tg publicado = ${c.tg_min}`);
    }
    if (z.punto) bien = bien && txt.includes(fmt(z.punto.minutos)) && txt.includes(z.punto.nombre);
    else if (!z.sin_transporte) bien = bien && txt.includes('sin punto: menos de 10 respuestas en la encuesta');
    if (z.sin_transporte) bien = bien && txt.includes('sin transporte público a las') && !/Tg/.test(txt);
    ok(bien, `${z.codigo}: la tarjeta coincide con datos.json`);
  }
  // enlace profundo
  await p.goto(BASE + '#z08'); await p.waitForTimeout(500);
  ok((await p.locator('#tarjetas').innerText()).includes('Z08'), 'Enlace profundo #z08 abre la zona');
  // comparar
  await p.click('.zona-btn[data-zona="Z01"]'); await p.click('#tarjetas .chip'); await p.click('.zona-btn[data-zona="Z06"]');
  ok(await p.locator('#tarjetas .tarjeta').count() === 2, 'Comparar muestra dos tarjetas');
  // buscador
  await p.fill('#buscar', 'caucel'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
  ok((await p.locator('#tarjetas').innerText()).includes('Z06'), 'Buscador «caucel» lleva a Z06');
  // inglés
  await p.goto(BASE + '?lang=en#z06'); await p.waitForTimeout(500);
  ok((await p.locator('html').getAttribute('lang')) === 'en' && (await p.locator('#tarjetas').innerText()).includes('Estimated network time'), 'Versión en inglés');
  ok(externas.length === 0, 'Sin peticiones externas: ' + JSON.stringify(externas));
  ok(errores.length === 0, 'Sin errores de JavaScript: ' + JSON.stringify(errores));
  // texto visible: sin términos prohibidos
  await p.goto(BASE); await mostrarTodo(p);
  for (const l of ['es', 'en']) {
    if (l === 'en') { await p.goto(BASE + '?lang=en'); await mostrarTodo(p); }
    const todo = (await p.locator('body').innerText()).toLowerCase();
    const prohibidos = ['sal a las', 'recomendamos', 'te conviene', 'p01', 'p02', 'p03', 'p04', 'p05', 'influye', 'provoca', '[falta', '99.4', '22.4', 'undefined', 'nan', '{'];
    const hallados = prohibidos.filter(x => todo.includes(x));
    ok(hallados.length === 0, `Texto visible (${l}) sin términos prohibidos: ${JSON.stringify(hallados)}`);
    ok(!/r-805[^.]{0,60}(puntual|on time|a tiempo)/.test(todo.replace('punctuality reported on r-92', '')), `Sin puntualidad de la R-805 (${l})`);
  }
  await ctx.close();
}

// d) sin conexión (después de una carga)
{
  const { ctx, p } = await pagina({ width: 800, height: 700 });
  await p.goto(BASE); await p.waitForTimeout(300);
  await ctx.setOffline(true);
  await p.reload().catch(() => {});
  await p.waitForTimeout(500);
  const t = await p.locator('body').innerText().catch(() => '');
  await ctx.close();
  // http.server no se cachea: la prueba real sin red es abrir el archivo local
  const ctx2 = await browser.newContext({ offline: true });
  const p2 = await ctx2.newPage(); const err2 = []; p2.on('pageerror', e => err2.push(e.message));
  await p2.goto('file://' + path.join(RAIZ, 'sitio/index.html') + '#z06'); await p2.waitForTimeout(800);
  ok((await p2.locator('#tarjetas').innerText()).includes('Z06') && err2.length === 0, 'Funciona sin conexión abriendo sitio/index.html directamente');
  await ctx2.close();
}

// e) accesibilidad
for (const [nombre, url, reduce] of [['portada', BASE, false], ['z06', BASE + '#z06', true], ['en', BASE + '?lang=en#z03', false]]) {
  const { ctx, p } = await pagina({ width: 1280, height: 900 }, { reduce });
  await p.goto(url); await mostrarTodo(p);
  await p.addScriptTag({ content: AXE });
  const r = await p.evaluate(async () => await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'best-practice'] }));
  const graves = r.violations.filter(v => ['serious', 'critical'].includes(v.impact));
  r.violations.forEach(v => console.log('   axe', v.impact, v.id, v.nodes.length, v.nodes.slice(0, 2).map(n => n.target.join(' ')).join(' | ')));
  ok(graves.length === 0, `axe (${nombre}${reduce ? ', reduced motion' : ''}): ${r.violations.length} avisos, ${graves.length} graves`);
  await ctx.close();
}

// c) capturas
const tamanos = [[360, 800], [768, 1024], [1920, 1080]];
for (const [w, h] of tamanos) {
  for (const [nombre, sufijo, selector] of [['portada', '', null], ['z01', '#z01', '#tu-zona'], ['z06', '#z06', '#tu-zona'], ['z08', '#z08', '#tu-zona'], ['z10', '#z10', '#tu-zona'], ['mapa', '#z01', '#mapa']]) {
    const { ctx, p } = await pagina({ width: w, height: h });
    await p.goto(BASE + sufijo); await mostrarTodo(p);
    if (selector) await p.locator(selector).scrollIntoViewIfNeeded();
    if (selector === '#mapa') { await p.locator('#mapa').evaluate(e => e.scrollIntoView()); await p.waitForTimeout(4300); }
    await p.screenshot({ path: path.join(OUT, `${w}x${h}_${nombre}.png`) });
    await ctx.close();
  }
}
{
  const { ctx, p } = await pagina({ width: 1920, height: 1080 });
  await p.goto(BASE + '?modo=presentacion'); await mostrarTodo(p);
  await p.screenshot({ path: path.join(OUT, 'presentacion_1.png') });
  await p.keyboard.press('ArrowDown'); await p.waitForTimeout(1200);
  await p.screenshot({ path: path.join(OUT, 'presentacion_2.png') });
  await ctx.close();
}
{
  const { ctx, p } = await pagina({ width: 1920, height: 1080 });
  await p.clock.install();
  await p.goto(BASE + '?modo=stand'); await p.waitForTimeout(300);
  await p.clock.runFor(26000); await p.waitForTimeout(800); await p.clock.runFor(6500); await p.waitForTimeout(800);
  const z = await p.locator('#tarjetas').innerText();
  ok(/Z0[12]/.test(z) && await p.locator('#stand-aviso').isVisible(), 'Modo stand recorre las zonas tras 25 s');
  await mostrarTodo(p);
  await p.screenshot({ path: path.join(OUT, 'stand.png') });
  await ctx.close();
}
await browser.close();
console.log(fallas ? `\n${fallas} fallas` : '\nTodo en orden');
process.exit(fallas ? 1 : 0);
