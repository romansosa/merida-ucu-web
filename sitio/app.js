/* Página Mérida–Ucú. Sin servidor, sin almacenamiento, sin peticiones externas.
   Toda cifra visible sale de window.DATOS (data/datos.js, generado por scripts/build_data.py). */
(function () {
  "use strict";
  var D = window.DATOS, TX = window.TEXTOS;
  var SVGNS = "http://www.w3.org/2000/svg";
  var params = new URLSearchParams(location.search);
  var lang = params.get("lang") === "en" ? "en" : "es";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var estado = { actual: null, fijada: null };
  var RUTAS = D.red.rutas.map(function (r) { return r.ruta; });
  var DESTINO = D.red.paradas.filter(function (p) { return p.nivel === "destino"; })[0];
  var LIMITE = D.meta.hora_limite_min;
  var zonasPorCodigo = {};
  D.zonas.forEach(function (z) { zonasPorCodigo[z.codigo] = z; });
  var paradaPorId = {};
  D.red.paradas.forEach(function (p) { paradaPorId[p.id] = p; });

  /* ---------- utilidades ---------- */
  function t(clave, p) {
    var s = (TX[lang] && TX[lang][clave] !== undefined) ? TX[lang][clave] : TX.es[clave];
    if (typeof s !== "string") return s;
    p = Object.assign({ limite: D.meta.hora_limite, u: D.meta.umbral_celda }, p || {});
    return s.replace(/\{(\w+)\}/g, function (m, k) { return p[k] !== undefined ? p[k] : m; });
  }
  function fmt(n, dec) {
    if (n === null || n === undefined) return "";
    return new Intl.NumberFormat(lang === "en" ? "en-US" : "es-MX", { minimumFractionDigits: dec || 0, maximumFractionDigits: dec || 0 }).format(n);
  }
  var SUF = function () { return lang === "en" ? "%" : "\u202f%"; };
  function pct(n, dec) { return fmt(n, dec === undefined ? 1 : dec) + SUF(); }
  function hora(min) { var h = Math.floor(min / 60), m = Math.round(min % 60); return h + ":" + (m < 10 ? "0" : "") + m; }
  function fecha(iso) {
    return new Intl.DateTimeFormat(lang === "en" ? "en-US" : "es-MX", { day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(iso + "T12:00:00Z"));
  }
  function el(tag, attrs, hijos) {
    var e = document.createElement(tag);
    for (var k in attrs || {}) {
      if (k === "texto") e.textContent = attrs[k];
      else if (k === "html") e.innerHTML = attrs[k];
      else if (k === "clase") e.className = attrs[k];
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    }
    (hijos || []).forEach(function (h) { if (h) e.appendChild(typeof h === "string" ? document.createTextNode(h) : h); });
    return e;
  }
  function s(tag, attrs) {
    var e = document.createElementNS(SVGNS, tag);
    for (var k in attrs || {}) {
      if (k === "texto") e.textContent = attrs[k];
      else if (k === "clase") e.setAttribute("class", attrs[k]);
      else e.setAttribute(k, attrs[k]);
    }
    return e;
  }
  function tag(id) { return el("button", { type: "button", clase: "tag", "data-fuente": id, texto: id }); }
  function claseRuta(ruta) { return RUTAS.indexOf(ruta) === 0 ? "ca" : "cb"; }
  function nombreZona(z) { return lang === "en" ? ((TX.en.zonas_nombre || {})[z.nombre] || z.nombre) : z.nombre; }
  function norm(x) { return x.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim(); }
  function marcarFalta(txt) { return /\[FALTA/.test(String(txt)); }
  function nombreParada(id) { var p = paradaPorId[id]; return p ? (p.corto || p.nombre) : id; }

  /* ---------- grafo y Dijkstra (mismo armado que src/red.py, por corredor) ---------- */
  function grafoCorredor(ruta) {
    var adj = {};
    function arista(a, b, w) { (adj[a] = adj[a] || []).push({ v: b, w: w }); adj[b] = adj[b] || []; }
    var intervalo = D.red.rutas.filter(function (r) { return r.ruta === ruta; })[0].intervalo_min;
    var espera = intervalo === null ? 0 : intervalo / 2;
    var enRuta = {};
    D.red.tramos.forEach(function (tr) {
      if (tr.ruta !== ruta) return;
      enRuta[tr.desde] = enRuta[tr.hasta] = true;
      if (tr.tiempo_min === null) return;
      arista(ruta + "@" + tr.desde, ruta + "@" + tr.hasta, tr.tiempo_min);
    });
    if (enRuta[DESTINO.id]) arista(ruta + "@" + DESTINO.id, "UPY", 0);
    D.red.accesos.forEach(function (a) {
      if (a.tiempo_min === null || !enRuta[a.paradero]) return;
      arista(a.zona, ruta + "@" + a.paradero, a.tiempo_min + (a.incluye_espera ? 0 : espera));
    });
    return adj;
  }
  function grafoRed() {
    var adj = {};
    RUTAS.forEach(function (r) {
      var g = grafoCorredor(r);
      Object.keys(g).forEach(function (u) { adj[u] = (adj[u] || []).concat(g[u]); });
    });
    return adj;
  }
  function dijkstra(adj, origen) {
    var dist = {}, prev = {}, fijo = {}, pasos = [], heap = [];
    function push(it) { heap.push(it); var i = heap.length - 1; while (i > 0) { var p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; var x = heap[p]; heap[p] = heap[i]; heap[i] = x; i = p; } }
    function pop() {
      var top = heap[0], last = heap.pop();
      if (heap.length) { heap[0] = last; var i = 0; for (;;) { var l = 2 * i + 1, r = l + 1, m = i; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === i) break; var x = heap[m]; heap[m] = heap[i]; heap[i] = x; i = m; } }
      return top;
    }
    dist[origen] = 0; push([0, origen]);
    while (heap.length) {
      var it = pop(), d = it[0], u = it[1];
      if (fijo[u]) continue;
      fijo[u] = true;
      pasos.push({ tipo: "fijar", nodo: u, d: d, cola: heap.slice().sort(function (a, b) { return a[0] - b[0]; }) });
      if (u === "UPY") break;
      (adj[u] || []).forEach(function (e) {
        var nd = d + e.w;
        if (dist[e.v] === undefined || nd < dist[e.v]) {
          dist[e.v] = nd; prev[e.v] = u; push([nd, e.v]);
          pasos.push({ tipo: "relajar", nodo: e.v, d: nd, cola: heap.slice().sort(function (a, b) { return a[0] - b[0]; }) });
        }
      });
    }
    var camino = [], x = "UPY";
    if (dist.UPY !== undefined) { while (x !== undefined) { camino.unshift(x); x = prev[x]; } }
    return { dist: dist, camino: camino, pasos: pasos };
  }
  function paradaDeVertice(v) { return v.indexOf("@") > 0 ? v.split("@")[1] : (v === "UPY" ? DESTINO.id : null); }
  window.__dijkstraTg = function (zona, ruta) { return dijkstra(grafoCorredor(ruta), zona).dist.UPY; }; // usado por las pruebas

  /* ---------- mapa esquemático ---------- */
  var E = D.esquema, GEO = !!(D.mapa && D.mapa.zonas);
  if (GEO) E = Object.assign({}, D.esquema, { viewBox: D.mapa.viewBox, paradas: D.mapa.paradas, etiquetas: D.mapa.etiquetas });
  function punto(r, ang) { var a = ang * Math.PI / 180; return [r * Math.cos(a), -r * Math.sin(a)]; }
  function sectorPath(cod) {
    if (GEO) return D.mapa.zonas[cod];
    var sec = E.sectores[cod], R = E.radios;
    if (sec.anillo === "centro") return "M " + (-R.circuito) + " 0 A " + R.circuito + " " + R.circuito + " 0 1 0 " + R.circuito + " 0 A " + R.circuito + " " + R.circuito + " 0 1 0 " + (-R.circuito) + " 0 Z";
    var r1 = sec.anillo === "interior" ? R.circuito : R.periferico, r2 = sec.anillo === "interior" ? R.periferico : R.exterior;
    var a = punto(r2, sec.desde), b = punto(r2, sec.hasta), c = punto(r1, sec.hasta), d = punto(r1, sec.desde);
    var large = (sec.hasta - sec.desde) > 180 ? 1 : 0;
    return "M " + a + " A " + r2 + " " + r2 + " 0 " + large + " 0 " + b + " L " + c + " A " + r1 + " " + r1 + " 0 " + large + " 1 " + d + " Z";
  }
  function tramosCompartidos() {
    var vistos = {}, comp = {};
    D.red.tramos.forEach(function (tr) { var k = tr.desde + ">" + tr.hasta; (vistos[k] = vistos[k] || {})[tr.ruta] = true; });
    for (var k in vistos) if (Object.keys(vistos[k]).length > 1) comp[k] = true;
    return comp;
  }
  var COMP = tramosCompartidos();
  function desplazar(a, b, off) {
    var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L * off, ny = dx / L * off;
    return [[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny]];
  }
  function puntosPublicados() {
    var set = {};
    D.zonas.forEach(function (z) { if (z.punto) set[z.punto.paradero] = true; });
    return set;
  }
  function dibujarMapa(cont, opts) {
    opts = opts || {};
    cont.innerHTML = "";
    var vb = E.viewBox;
    var svg = s("svg", { viewBox: vb.join(" "), role: opts.mini ? "img" : "group", "aria-label": t("mapa_titulo") });
    var ref = { svg: svg, sectores: {}, etq: {}, paradas: {}, dist: {}, capaSel: null, rutas: [] };
    var gS = s("g");
    Object.keys(E.sectores).forEach(function (cod) {
      var z = zonasPorCodigo[cod];
      var p = s("path", { d: sectorPath(cod), clase: "sector", "fill-rule": "evenodd" });
      if (!opts.mini && opts.alElegir) {
        p.setAttribute("tabindex", "0"); p.setAttribute("role", "button");
        p.setAttribute("aria-label", cod + " · " + nombreZona(z));
        p.addEventListener("click", function () { opts.alElegir(cod); });
        p.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); opts.alElegir(cod); } });
      }
      ref.sectores[cod] = p; gS.appendChild(p);
    });
    svg.appendChild(gS);
    if (GEO) {
      Object.keys(D.mapa.contexto).forEach(function (cod) {
        svg.insertBefore(s("path", { d: D.mapa.contexto[cod], clase: "contexto", "fill-rule": "evenodd" }), gS);
        var c = D.mapa.etiquetas[cod]; if (c) svg.appendChild(s("text", { x: c[0], y: c[1], "text-anchor": "middle", clase: "etq-z tenue-z", texto: cod }));
      });
      ["circuito", "periferico"].forEach(function (k) { if (D.mapa[k]) svg.appendChild(s("path", { d: D.mapa[k], clase: "anillo geo" })); });
    } else {
      ["circuito", "periferico", "exterior"].forEach(function (k) { svg.appendChild(s("circle", { r: E.radios[k], clase: "anillo" })); });
    }
    var gR = s("g");
    RUTAS.slice().reverse().forEach(function (ruta) {
      D.red.tramos.forEach(function (tr) {
        if (tr.ruta !== ruta) return;
        var a = E.paradas[tr.desde], b = E.paradas[tr.hasta];
        if (!a || !b) return;
        var comp = COMP[tr.desde + ">" + tr.hasta], clase = "ruta-l " + claseRuta(ruta) + (tr.tiempo_min === null ? " sin-tiempo" : "") + (comp ? " compartido" : ""), l;
        var traza = GEO && D.mapa.trazos ? D.mapa.trazos[ruta + "|" + tr.desde + "|" + tr.hasta] : null;
        if (traza) {
          l = s("polyline", { points: traza, clase: clase });
        } else {
          var ab = desplazar(a, b, comp ? (RUTAS.indexOf(ruta) === 0 ? -5 : 5) : 0);
          l = s("line", { x1: ab[0][0], y1: ab[0][1], x2: ab[1][0], y2: ab[1][1], clase: clase });
        }
        l.dataset.ruta = ruta; l.dataset.desde = tr.desde; l.dataset.hasta = tr.hasta;
        ref.rutas.push(l); gR.appendChild(l);
      });
    });
    svg.appendChild(gR);
    ref.capaSel = s("g"); svg.appendChild(ref.capaSel);
    var pub = puntosPublicados(), gP = s("g");
    var rutasDeParada = {};
    D.red.tramos.forEach(function (tr) { [tr.desde, tr.hasta].forEach(function (p) { (rutasDeParada[p] = rutasDeParada[p] || {})[tr.ruta] = true; }); });
    Object.keys(E.paradas).forEach(function (id) {
      var c = E.paradas[id], rs = Object.keys(rutasDeParada[id] || {});
      if (pub[id] && !opts.sinPuntos) gP.appendChild(s("circle", { cx: c[0], cy: c[1], r: GEO ? 10 : 15, clase: "punto-m" }));
      var g = s("g");
      if (id === DESTINO.id) {
        g.appendChild(s("circle", { cx: c[0], cy: c[1], r: GEO ? 8 : 13, clase: "parada upy" }));
      } else {
        var k = GEO ? 0.62 : 1;
        if (rs.indexOf(RUTAS[1]) >= 0) g.appendChild(s("rect", { x: c[0] - 6 * k, y: c[1] - 6 * k, width: 12 * k, height: 12 * k, clase: "parada" }));
        if (rs.indexOf(RUTAS[0]) >= 0) g.appendChild(s("circle", { cx: c[0], cy: c[1], r: (rs.length > 1 ? 4.5 : 6) * k, clase: "parada" }));
      }
      ref.paradas[id] = g; gP.appendChild(g);
      var titulo = s("title", { texto: nombreParada(id) }); g.appendChild(titulo);
      var lp = GEO ? (E.etq_geo || {})[id] : ((E.etq_paradas || {})[id] || [10, -10, "start"]);
      if (lp && !(GEO && opts.mini && !(E.etq_mini || []).includes(id))) gP.appendChild(s("text", { x: c[0] + lp[0], y: c[1] + lp[1], "text-anchor": lp[2] || "start", clase: "etq-p" + (opts.mini ? " chica" : "") + (GEO ? " geo" : ""), texto: nombreParada(id) }));
      if (opts.distancias) { var dt = s("text", { x: c[0], y: c[1] + 24, "text-anchor": "middle", clase: "nodo-d" }); ref.dist[id] = dt; gP.appendChild(dt); }
    });
    svg.appendChild(gP);
    Object.keys(E.etiquetas).forEach(function (cod) {
      var c = E.etiquetas[cod];
      var tx = s("text", { x: c[0], y: c[1], "text-anchor": "middle", clase: "etq-z", texto: cod });
      ref.etq[cod] = tx; svg.appendChild(tx);
    });
    if (GEO && !opts.mini) {
      var u = D.mapa.unidades_por_km * D.mapa.escala_km, vb2 = D.mapa.viewBox, x0 = 24, y0 = vb2[3] - 28;
      var ge = s("g", { "aria-hidden": "true" });
      ge.appendChild(s("line", { x1: x0, y1: y0, x2: x0 + u, y2: y0, clase: "escala-l" }));
      ge.appendChild(s("text", { x: x0 + u / 2, y: y0 - 8, "text-anchor": "middle", clase: "etq-p", texto: fmt(D.mapa.escala_km) + " km" }));
      ge.appendChild(s("path", { d: "M " + (vb2[2] - 30) + " 52 l -10 24 l 10 -6 l 10 6 Z", clase: "norte" }));
      ge.appendChild(s("text", { x: vb2[2] - 30, y: 44, "text-anchor": "middle", clase: "etq-p", texto: "N" }));
      svg.appendChild(ge);
    }
    cont.appendChild(svg);
    return ref;
  }

  /* ---------- mapa principal: selección y animación ---------- */
  var MAPA = null, animacion = null;
  function rutaDeZona(z, c) {
    var r = dijkstra(grafoCorredor(c.ruta), z.codigo);
    return r.camino.map(paradaDeVertice).filter(Boolean);
  }
  function resaltarMapa(cod) {
    if (!MAPA) return;
    Object.keys(MAPA.sectores).forEach(function (k) { MAPA.sectores[k].classList.toggle("activo", k === cod); MAPA.etq[k].classList.toggle("activo", k === cod); });
    MAPA.capaSel.innerHTML = "";
    if (animacion) cancelAnimationFrame(animacion);
    var z = zonasPorCodigo[cod];
    var usados = {};
    var maxTg = Math.max.apply(null, D.zonas.reduce(function (a, zz) { return a.concat(zz.corredores.map(function (c) { return c.tg_min; })); }, []));
    MAPA.rutas.forEach(function (l) { l.classList.toggle("tenue", !!z && z.corredores.length > 0); l.classList.remove("resalta"); });
    if (!z || !z.corredores.length) return;
    z.corredores.forEach(function (c, i) {
      var paradas = rutaDeZona(z, c);
      for (var j = 0; j + 1 < paradas.length; j++) usados[c.ruta + ":" + paradas[j] + ">" + paradas[j + 1]] = true;
      var ini = E.etiquetas[cod], p0 = E.paradas[paradas[0]];
      if (!ini || !p0 || paradas.some(function (pp) { return !E.paradas[pp]; })) return;
      MAPA.capaSel.appendChild(s("line", { x1: ini[0], y1: ini[1], x2: p0[0], y2: p0[1], clase: "acceso-l" }));
      var pts = [];
      for (var q = 0; q + 1 < paradas.length; q++) {
        var tz = GEO && D.mapa.trazos ? D.mapa.trazos[c.ruta + "|" + paradas[q] + "|" + paradas[q + 1]] : null;
        if (tz) tz.split(" ").forEach(function (xy) { pts.push(xy.split(",").map(Number)); });
        else { pts.push(E.paradas[paradas[q]]); pts.push(E.paradas[paradas[q + 1]]); }
      }
      var ruta = s("polyline", { points: pts.map(function (p) { return p.join(","); }).join(" "), fill: "none", stroke: "none" });
      MAPA.capaSel.appendChild(ruta);
      var dot = s("circle", { r: GEO ? 7 : 9, clase: "viajero" });
      MAPA.capaSel.appendChild(dot);
      var dur = Math.max(800, c.tg_min / maxTg * 4000), largo = ruta.getTotalLength(), t0 = null;
      function paso(ts) {
        if (t0 === null) t0 = ts;
        var f = reduce ? 1 : Math.min(1, (ts - t0) / dur), pt = ruta.getPointAtLength(f * largo);
        dot.setAttribute("cx", pt.x); dot.setAttribute("cy", pt.y);
        if (f < 1) animacion = requestAnimationFrame(paso);
      }
      if (i === 0) animacion = requestAnimationFrame(paso); else { var pt = ruta.getPointAtLength(largo); dot.setAttribute("cx", pt.x); dot.setAttribute("cy", pt.y); }
    });
    MAPA.rutas.forEach(function (l) {
      if (usados[l.dataset.ruta + ":" + l.dataset.desde + ">" + l.dataset.hasta]) { l.classList.remove("tenue"); l.classList.add("resalta"); }
    });
  }

  /* ---------- escalera de la portada ---------- */
  function escala() {
    var maxTg = 0;
    D.zonas.forEach(function (z) { z.corredores.forEach(function (c) { maxTg = Math.max(maxTg, c.tg_min); }); });
    var span = Math.ceil(maxTg / 30) * 30;
    return { inicio: LIMITE - span, span: span };
  }
  function dibujarEscalera() {
    var cont = document.getElementById("escalera"); cont.innerHTML = "";
    var esc = escala(), filas = [];
    D.zonas.forEach(function (z) {
      if (!z.corredores.length) filas.push({ z: z, c: null, tg: Infinity });
      z.corredores.forEach(function (c) { filas.push({ z: z, c: c, tg: c.tg_min }); });
    });
    filas.sort(function (a, b) { return a.tg - b.tg; });
    filas.forEach(function (f) {
      var etiqueta = f.z.codigo + (f.c ? " · " + f.c.ruta : "");
      var b = el("button", { type: "button", clase: "esc-fila", "aria-pressed": "false", "data-zona": f.z.codigo,
        "aria-label": etiqueta + ": " + (f.c ? fmt(f.c.tg_min) + " " + t("min") : t("sin_transporte", { hora: D.meta.hora_maps })),
        onclick: function () { elegirZona(f.z.codigo, true); } });
      var pista = el("span", { clase: "esc-pista" });
      if (f.c) {
        var barra = el("span", { clase: "esc-barra " + claseRuta(f.c.ruta), texto: fmt(f.c.tg_min) + " " + t("min") });
        barra.style.width = (f.c.tg_min / esc.span * 100) + "%";
        pista.appendChild(barra);
      } else {
        pista.appendChild(el("span", { clase: "esc-barra sin", texto: t("sin_transporte", { hora: D.meta.hora_maps }) }));
      }
      b.appendChild(el("span", { clase: "esc-etq", texto: etiqueta }));
      b.appendChild(pista);
      cont.appendChild(b);
    });
    var muro = el("div", { clase: "esc-muro", "aria-hidden": "true" }, [el("span", { texto: D.meta.hora_limite })]);
    var pistaRef = cont.querySelector(".esc-pista");
    cont.appendChild(muro);
    var eje = el("div", { clase: "esc-eje", "aria-hidden": "true" });
    for (var m = 0; m < esc.span; m += 30) { var sp = el("span", { texto: hora(esc.inicio + m) }); sp.style.left = (m / esc.span * 100) + "%"; eje.appendChild(sp); }
    cont.appendChild(eje);
    requestAnimationFrame(function () {
      if (pistaRef) { var r = pistaRef.getBoundingClientRect(), rc = cont.getBoundingClientRect(); muro.style.left = "auto"; muro.style.right = (rc.right - r.right) + "px"; }
    });
  }

  /* ---------- selector ---------- */
  function dibujarLista() {
    var ul = document.getElementById("lista-zonas"); ul.innerHTML = "";
    D.zonas.forEach(function (z) {
      var b = el("button", { type: "button", clase: "zona-btn", "aria-pressed": "false", "data-zona": z.codigo, onclick: function () { elegirZona(z.codigo, false); } },
        [el("span", { clase: "cod", texto: z.codigo }), el("span", { clase: "nom", texto: nombreZona(z) }), el("span", { clase: "ej", texto: z.ejemplos.slice(0, 3).join(", ") })]);
      ul.appendChild(el("li", {}, [b]));
    });
  }
  var opciones = [];
  function prepararBuscador() {
    opciones = [];
    D.zonas.forEach(function (z) {
      opciones.push({ texto: z.codigo + " · " + nombreZona(z), zona: z.codigo, clave: norm(z.codigo + " " + z.nombre + " " + nombreZona(z)) });
      z.ejemplos.forEach(function (c) { opciones.push({ texto: c, zona: z.codigo, clave: norm(c) }); });
    });
    var input = document.getElementById("buscar"), lista = document.getElementById("sugerencias"), activo = -1, actuales = [];
    input.placeholder = t("buscar_ph");
    function cerrar() { lista.hidden = true; input.setAttribute("aria-expanded", "false"); input.removeAttribute("aria-activedescendant"); activo = -1; }
    function pintar() {
      var q = norm(input.value); lista.innerHTML = "";
      if (!q) { cerrar(); return; }
      actuales = opciones.filter(function (o) { return o.clave.indexOf(q) >= 0; }).slice(0, 8);
      if (!actuales.length) { lista.appendChild(el("li", { role: "option", "aria-disabled": "true", texto: t("buscar_vacio") })); }
      actuales.forEach(function (o, i) {
        lista.appendChild(el("li", { role: "option", id: "op-" + i, "aria-selected": "false", onmousedown: function (ev) { ev.preventDefault(); escoger(i); } },
          [el("span", { texto: o.texto }), el("span", { clase: "z", texto: o.zona })]));
      });
      lista.hidden = false; input.setAttribute("aria-expanded", "true");
    }
    function marcar(i) {
      var items = lista.querySelectorAll("[role=option][id]");
      items.forEach(function (it, j) { it.setAttribute("aria-selected", j === i ? "true" : "false"); });
      if (items[i]) { input.setAttribute("aria-activedescendant", items[i].id); items[i].scrollIntoView({ block: "nearest" }); }
      activo = i;
    }
    function escoger(i) { var o = actuales[i]; if (!o) return; input.value = o.texto; cerrar(); elegirZona(o.zona, false); }
    input.oninput = pintar;
    input.onkeydown = function (ev) {
      if (ev.key === "ArrowDown") { ev.preventDefault(); if (lista.hidden) pintar(); marcar(Math.min(actuales.length - 1, activo + 1)); }
      else if (ev.key === "ArrowUp") { ev.preventDefault(); marcar(Math.max(0, activo - 1)); }
      else if (ev.key === "Enter") { ev.preventDefault(); escoger(activo >= 0 ? activo : 0); }
      else if (ev.key === "Escape") { cerrar(); }
    };
    input.onblur = function () { setTimeout(cerrar, 120); };
  }

  /* ---------- tarjeta de zona ---------- */
  function lineaTiempo(c) {
    var esc = escala(), cont = el("div", { clase: "linea-t" });
    var pista = el("div", { clase: "lt-pista", role: "img",
      "aria-label": t("acceso", { parada: c.acceso.nombre }) + ": " + fmt(c.acceso.tiempo_min) + " " + t("min") + "; " + t("trayecto", { ruta: c.ruta }) + ": " + fmt(c.trayecto_min) + " " + t("min") });
    var x0 = (c.salida_min - esc.inicio) / esc.span * 100, wa = c.acceso.tiempo_min / esc.span * 100, wt = c.trayecto_min / esc.span * 100;
    var sa = el("div", { clase: "lt-seg acceso", texto: fmt(c.acceso.tiempo_min) }); sa.style.left = x0 + "%"; sa.style.width = wa + "%";
    var st = el("div", { clase: "lt-seg " + (claseRuta(c.ruta) === "ca" ? "red-a" : "red-b"), texto: fmt(c.trayecto_min) }); st.style.left = (x0 + wa) + "%"; st.style.width = wt + "%";
    pista.appendChild(sa); pista.appendChild(st);
    cont.appendChild(pista);
    var ejes = el("div", { clase: "lt-ejes", "aria-hidden": "true" });
    var e0 = el("span", { texto: hora(esc.inicio) }); e0.style.left = "0";
    var e1 = el("b", { texto: c.hora_referencia }); e1.style.left = x0 + "%"; e1.style.transform = "translateX(-50%)";
    var e2 = el("b", { texto: D.meta.hora_limite }); e2.style.right = "0";
    if (x0 > 12) ejes.appendChild(e0);
    ejes.appendChild(e1); ejes.appendChild(e2);
    cont.appendChild(ejes);
    cont.appendChild(el("p", { clase: "lt-leyenda" }, [
      el("span", { texto: t("acceso", { parada: c.acceso.nombre }) + " · " + fmt(c.acceso.tiempo_min) + " " + t("min") + (c.acceso.incluye_espera ? " (" + t("acceso_espera") + ")" : "") }),
      el("span", { texto: t("trayecto", { ruta: c.ruta }) + " · " + fmt(c.trayecto_min) + " " + t("min") })
    ]));
    return cont;
  }
  function iconoPunto() {
    var svg = s("svg", { viewBox: "0 0 30 30", clase: "ico", "aria-hidden": "true" });
    svg.appendChild(s("circle", { cx: 15, cy: 15, r: 12, fill: "none", stroke: "currentColor", "stroke-width": 3 }));
    svg.appendChild(s("circle", { cx: 15, cy: 15, r: 5, fill: "currentColor" }));
    return svg;
  }
  function tarjeta(z, fijada) {
    var c0 = el("article", { clase: "tarjeta" + (fijada ? " fijada" : ""), "aria-label": z.codigo + " · " + nombreZona(z) });
    c0.appendChild(el("div", { clase: "t-cab" }, [
      el("div", {}, [el("h3", {}, [el("span", { clase: "cod", texto: z.codigo }), nombreZona(z)]), el("p", { clase: "t-ej", texto: z.ejemplos.join(", ") })])
    ]));
    if (z.sin_transporte) {
      c0.appendChild(el("p", { clase: "aviso-z10" }, [t("sin_transporte", { hora: D.meta.hora_maps }) + " ", tag("R-RO-01")]));
    }
    z.corredores.forEach(function (c) {
      var bloque = el("div", { clase: "corredor" });
      bloque.appendChild(el("div", { clase: "tg" }, [el("span", { clase: "valor", texto: fmt(c.tg_min) }), el("span", { clase: "u", texto: t("min") }),
        el("span", { clase: "ruta-pill " + claseRuta(c.ruta), texto: c.ruta }), tag("R-RO-01")]));
      bloque.appendChild(el("p", { clase: "tg-label", texto: t("tg_label") + " " + t("por", { ruta: c.ruta }) }));
      bloque.appendChild(el("p", { clase: "tg-aclara", texto: t("tg_aclara") }));
      if (c.acceso.tiempo_min !== null && !marcarFalta(c.acceso.nombre)) bloque.appendChild(lineaTiempo(c));
      else bloque.appendChild(el("p", { clase: "falta", texto: c.acceso.nombre }));
      bloque.appendChild(el("div", { clase: "referencia" }, [
        el("p", { clase: "rt", texto: t("referencia_titulo") }),
        el("p", { clase: "rv", texto: t("referencia_texto", { hora: c.hora_referencia }) }),
        el("p", { clase: "ra" }, [t("referencia_aviso", { mae: fmt(D.hallazgos.validacion.mae, 1) }) + " ", tag("R-GA-04")])
      ]));
      c0.appendChild(bloque);
    });
    if (!z.sin_transporte) {
      if (z.punto) {
        c0.appendChild(el("div", { clase: "punto" }, [iconoPunto(), el("div", {}, [el("p", { clase: "pt", texto: t("punto_titulo") }),
          el("p", {}, [t("punto_texto", { parada: z.punto.nombre, ruta: z.punto.ruta, min: fmt(z.punto.minutos) }) + " ", tag("R-GA-05")])])]));
      } else {
        c0.appendChild(el("div", { clase: "punto sin" }, [iconoPunto(), el("div", {}, [el("p", { clase: "pt", texto: t("punto_titulo") }),
          el("p", { clase: "pt-txt" }, [t("sin_punto") + " ", tag("R-GA-05")])])]));
      }
    }
    var acc = el("div", { clase: "t-acc" });
    acc.appendChild(el("button", { type: "button", clase: "chip", "aria-pressed": fijada ? "true" : "false", texto: fijada ? t("soltar") : t("fijar"),
      onclick: function () { estado.fijada = fijada ? null : z.codigo; pintarTarjetas(); } }));
    c0.appendChild(acc);
    return c0;
  }
  function pintarTarjetas() {
    var cont = document.getElementById("tarjetas"); cont.innerHTML = "";
    var a = estado.actual && zonasPorCodigo[estado.actual], f = estado.fijada && zonasPorCodigo[estado.fijada];
    cont.classList.toggle("dos", !!(f && a && f !== a));
    if (!a && !f) { cont.appendChild(el("p", { clase: "vacio", texto: t("sin_zona") })); return; }
    if (f) cont.appendChild(tarjeta(f, true));
    if (a && a !== f) cont.appendChild(tarjeta(a, false));
    if (f && (!a || a === f)) cont.appendChild(el("p", { clase: "comparar-ayuda", texto: t("comparar_ayuda") }));
  }
  function elegirZona(cod, desplazar) {
    if (!zonasPorCodigo[cod]) return;
    estado.actual = cod;
    document.querySelectorAll("[data-zona]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.zona === cod ? "true" : "false"); });
    pintarTarjetas();
    resaltarMapa(cod);
    var z = zonasPorCodigo[cod];
    var detalle = z.sin_transporte ? t("sin_transporte", { hora: D.meta.hora_maps })
      : z.corredores.map(function (c) { return t("anuncio_tg", { tg: fmt(c.tg_min), ruta: c.ruta }); }).join(" ");
    document.getElementById("anuncio").textContent = t("anuncio_zona", { codigo: cod, nombre: nombreZona(z), detalle: detalle });
    history.replaceState(null, "", location.pathname + location.search + "#" + cod.toLowerCase());
    if (desplazar) document.getElementById(window.innerWidth < 860 ? "tarjetas" : "tu-zona").scrollIntoView({ behavior: (reduce || desplazar === "inmediato") ? "instant" : "smooth" });
    var bz = document.querySelector('.zona-btn[aria-pressed="true"]'), lz = document.getElementById("lista-zonas");
    if (bz && lz.scrollWidth > lz.clientWidth) lz.scrollLeft = bz.parentNode.offsetLeft - (lz.clientWidth - bz.offsetWidth) / 2;
  }

  /* ---------- hallazgos ---------- */
  function contador(valor, dec, sufijo, clase) {
    return el("span", { clase: "cifra " + (clase || ""), "data-animar": "contar", "data-valor": valor, "data-dec": dec, "data-suf": sufijo, texto: fmt(valor, dec) + sufijo });
  }
  function barra(etq, valor, max, txt, clase) {
    var b = el("div", { clase: "bm-barra " + (clase || "") }); b.style.width = (valor / max * 100) + "%";
    return el("div", { clase: "bm" }, [el("span", { texto: etq }), el("div", { clase: "bm-pista" }, [b]), el("span", { clase: "num", texto: txt })]);
  }
  function dibujarHallazgos() {
    var H = D.hallazgos, cont = document.getElementById("hall"), suf = SUF();
    cont.innerHTML = "";
    var p = H.piloto, lt = H.llegadas_tarde;
    var b1 = el("div", { clase: "bloque", "data-animar": "barras" }, [
      el("h3", {}, [t("piloto_titulo") + " ", tag(p.id)]),
      el("div", { clase: "stat" }, [contador(lt.pct, 1, suf, "morado"), el("span", {}, [t("gancho_def") + " ", tag(lt.id)])]),
      el("div", { clase: "barras-min" }, [
        barra(t("piloto_mediana"), p.mediana, p.p95, fmt(p.mediana, 1) + " " + t("min")),
        barra(t("piloto_promedio"), p.promedio, p.p95, fmt(p.promedio, 1) + " " + t("min")),
        barra("P" + D.meta.percentil, p.p95, p.p95, fmt(p.p95, 1) + " " + t("min"), "morado")
      ]),
      el("p", { texto: t("piloto_margen", { m: fmt(p.margen, 1), p: D.meta.percentil }) }),
      el("p", { clase: "pob" }, [el("b", { texto: t("pob") + ": " }), t("piloto_pob", { total: fmt(lt.total), desde: fecha(lt.desde), hasta: fecha(lt.hasta) })])
    ]);
    var e = H.encuesta;
    var b2 = el("div", { clase: "bloque", "data-animar": "barras" }, [el("h3", {}, [t("enc_titulo") + " ", tag(e.id)])]);
    [["tarde", "enc_tarde", "morado"], ["punto", "enc_punto", "oro"], ["caminar", "enc_caminar", ""]].forEach(function (k) {
      var v = e[k[0]];
      if (v.pct === null) { b2.appendChild(el("p", { clase: "falta", texto: v.texto })); return; }
      b2.appendChild(el("div", { clase: "stat" }, [contador(v.pct, 1, suf, k[2] === "morado" ? "morado" : ""), el("span", { texto: t(k[1]) + " (" + fmt(v.n) + " / " + fmt(v.base) + ")" })]));
    });
    b2.appendChild(el("p", { clase: "pob" }, [el("b", { texto: t("pob") + ": " }), t("enc_pob", { base: fmt(e.total.n) })]));
    var pu = H.puntualidad_r92, rutaA = RUTAS[0];
    var banda = el("div", { clase: "bm-pista rel", role: "img", "aria-label": t("punt_rango", { a: fmt(pu.desde), b: fmt(pu.hasta) }) });
    var sombra = el("div", { clase: "bm-barra morado" }); sombra.style.position = "absolute"; sombra.style.left = pu.desde + "%"; sombra.style.width = (pu.hasta - pu.desde) + "%";
    banda.appendChild(sombra);
    var b3 = el("div", { clase: "bloque", "data-animar": "barras" }, [
      el("h3", {}, [t("punt_titulo", { ruta: rutaA }) + " ", tag(pu.id)]),
      el("p", { clase: "stat" }, [el("span", { clase: "cifra morado", texto: t("punt_rango", { a: fmt(pu.desde), b: fmt(pu.hasta) }) })]),
      el("div", { clase: "bm" }, [el("span", { texto: fmt(0) + suf }), banda, el("span", { clase: "num", texto: fmt(100) + suf })]),
      el("p", { clase: "pob" }, [el("b", { texto: t("pob") + ": " }), t("punt_def", { ruta: rutaA })])
    ]);
    var b4 = el("div", { clase: "bloque no-contra" }, [
      el("h3", { texto: t("no_contradice_titulo", { a: pct(lt.pct), b: t("punt_rango", { a: fmt(pu.desde), b: fmt(pu.hasta) }) }) }),
      el("p", { texto: t("no_contradice", { ruta: rutaA }) })
    ]);
    [b1, b2, b3, b4].forEach(function (b) { cont.appendChild(b); });
  }


  /* ---------- la búsqueda sobre el mapa (animación) ---------- */
  function crearCine() {
    var M = D.mapa, api = { nodo: null, cargar: function () {} };
    if (!M || !M.trazos) return api;
    var fig = el("figure", { clase: "cine" });
    var lienzo = el("div", { clase: "cine-lienzo" });
    var reloj = el("p", { clase: "cine-reloj", "aria-hidden": "true" });
    var fin = el("p", { clase: "cine-fin", "aria-live": "polite" });
    var bRep = el("button", { type: "button", clase: "chip cine-btn", texto: t("cine_play") });
    var leyenda = el("p", { clase: "cine-ley" }, [el("span", { clase: "cine-az", texto: t("cine_l_explorado") }), el("span", { clase: "cine-vd", texto: t("cine_l_ruta") })]);
    fig.appendChild(el("div", { clase: "cine-cab" }, [el("h4", { texto: t("cine_titulo") }), bRep]));
    fig.appendChild(lienzo);
    fig.appendChild(el("div", { clase: "cine-pie" }, [reloj, leyenda]));
    fig.appendChild(fin);
    fig.appendChild(el("figcaption", { clase: "nota cine-nota", texto: t("cine_x") }));
    api.nodo = fig;
    var actual = null, raf = 0, jugo = false;
    function pos(v) {
      if (v === "UPY") return M.paradas[DESTINO.id];
      if (v.indexOf("@") > 0) return M.paradas[v.split("@")[1]];
      return M.etiquetas[v];
    }
    function geometria(u, v) {
      if (u.indexOf("@") > 0 && v.indexOf("@") > 0) {
        var k = u.split("@")[0] + "|" + u.split("@")[1] + "|" + v.split("@")[1];
        if (M.trazos[k]) return M.trazos[k].split(" ").map(function (xy) { return xy.split(",").map(Number); });
      }
      var a = pos(u), b = pos(v);
      return a && b ? [a, b] : null;
    }
    function dPath(pts) { return "M" + pts.map(function (q) { return q[0].toFixed(1) + " " + q[1].toFixed(1); }).join("L"); }
    function parar() { if (raf) cancelAnimationFrame(raf); raf = 0; }
    function cargar(zonaCod, ruta, jugar) {
      parar(); actual = { z: zonaCod, r: ruta }; if (jugar) jugo = true;
      var adj = grafoRed(), res = dijkstra(adj, zonaCod), fd = {};
      res.pasos.forEach(function (p) { if (p.tipo === "fijar") fd[p.nodo] = p.d; });
      var Tg = fd.UPY;
      var aristas = [], minx = 1e9, miny = 1e9, maxx = -1e9, maxy = -1e9;
      function caja(pts) { pts.forEach(function (q) { minx = Math.min(minx, q[0]); maxx = Math.max(maxx, q[0]); miny = Math.min(miny, q[1]); maxy = Math.max(maxy, q[1]); }); }
      Object.keys(fd).forEach(function (u) {
        (adj[u] || []).forEach(function (e) {
          if (!(e.w > 0) || fd[u] === undefined) return;
          var g = geometria(u, e.v); if (!g) return;
          caja(g); aristas.push({ u: u, v: e.v, w: e.w, t0: fd[u], g: g });
        });
      });
      var cam = res.camino, tramosVerdes = [];
      var rutaMin = (cam.filter(function (v) { return v.indexOf("@") > 0; })[0] || "").split("@")[0];
      for (var j = 0; j + 1 < cam.length; j++) {
        var ar = aristas.filter(function (a) { return a.u === cam[j] && a.v === cam[j + 1]; })[0];
        if (ar) tramosVerdes.push(ar);
      }
      lienzo.innerHTML = "";
      var pad = 46, w = Math.max(maxx - minx + 2 * pad, 300), h = Math.max(maxy - miny + 2 * pad, 220);
      var asp = 1.55; if (w / h < asp) w = h * asp; else h = w / asp;
      var cx = (minx + maxx) / 2, cy = (miny + maxy) / 2;
      var svg = s("svg", { viewBox: [cx - w / 2, cy - h / 2, w, h].join(" "), role: "img", "aria-label": t("cine_alt", { zona: zonaCod }), preserveAspectRatio: "xMidYMid meet" });
      var gF = s("g");
      Object.keys(M.zonas).forEach(function (c) { gF.appendChild(s("path", { d: M.zonas[c], clase: "cn-zona" + (c === zonaCod ? " cn-origen" : "") })); });
      Object.keys(M.contexto || {}).forEach(function (c) { gF.appendChild(s("path", { d: M.contexto[c], clase: "cn-ctx" })); });
      svg.appendChild(gF);
      var gT = s("g"); Object.keys(M.trazos).forEach(function (k) { gT.appendChild(s("polyline", { points: M.trazos[k], clase: "cn-via" })); });
      svg.appendChild(gT);
      var gA = s("g"), nodos = [];
      aristas.forEach(function (a) {
        var pth = s("path", { d: dPath(a.g), clase: "cn-az" });
        gA.appendChild(pth);
        var L = pth.getTotalLength ? pth.getTotalLength() : 1;
        pth.style.strokeDasharray = L; pth.style.strokeDashoffset = L; a.el = pth; a.L = L;
      });
      svg.appendChild(gA);
      var gV = s("g"), tot = 0;
      tramosVerdes.forEach(function (a) {
        var pth = s("path", { d: dPath(a.g), clase: "cn-vd" }); gV.appendChild(pth);
        var L = pth.getTotalLength ? pth.getTotalLength() : 1; a.v_el = pth; a.vL = L; a.vo = tot; tot += L;
        pth.style.strokeDasharray = L; pth.style.strokeDashoffset = L;
      });
      svg.appendChild(gV);
      var o = pos(zonaCod), u = pos("UPY");
      var cO = s("circle", { cx: o[0], cy: o[1], r: 9, clase: "cn-o" }), cU = s("circle", { cx: u[0], cy: u[1], r: 9, clase: "cn-u" });
      svg.appendChild(cO); svg.appendChild(cU);
      var tz = s("text", { x: o[0] + 14, y: o[1] - 12, clase: "cn-et" }); tz.textContent = zonaCod; svg.appendChild(tz);
      var tu = s("text", { x: u[0] - 14, y: u[1] - 14, clase: "cn-et", "text-anchor": "end" }); tu.textContent = "UPY"; svg.appendChild(tu);
      lienzo.appendChild(svg);
      function pintar(tm, vd) {
        aristas.forEach(function (a) {
          var f = Math.max(0, Math.min(1, (tm - a.t0) / a.w));
          a.el.style.strokeDashoffset = a.L * (1 - f);
        });
        reloj.textContent = t("cine_reloj", { m: Math.round(Math.min(tm, Tg)) });
        tramosVerdes.forEach(function (a) {
          var f = Math.max(0, Math.min(1, (vd * tot - a.vo) / a.vL));
          a.v_el.style.strokeDashoffset = a.vL * (1 - f);
        });
        svg.classList.toggle("cn-lleg", vd >= 1);
      }
      function final() {
        pintar(Tg, 1);
        fin.textContent = t("cine_fin", { d: fmt(Tg, Tg % 1 ? 1 : 0), ruta: rutaMin });
        bRep.textContent = t("cine_replay");
      }
      fin.textContent = ""; bRep.textContent = t("cine_play");
      pintar(0, 0);
      if (!jugar) return;
      if (reduce) { final(); return; }
      var durA = Math.max(4000, Math.min(9000, Tg * 85)), durB = 500, durC = 1800, t0 = null;
      function cuadro(ts) {
        if (t0 === null) t0 = ts;
        var e = ts - t0;
        if (e < durA) pintar(Tg * (e / durA), 0);
        else if (e < durA + durB) pintar(Tg, 0);
        else if (e < durA + durB + durC) { var q = (e - durA - durB) / durC; pintar(Tg, q * q * (3 - 2 * q)); }
        else { final(); raf = 0; return; }
        raf = requestAnimationFrame(cuadro);
      }
      raf = requestAnimationFrame(cuadro);
    }
    bRep.onclick = function () { if (actual) cargar(actual.z, actual.r, true); };
    api.cargar = cargar;
    api.vigilar = function () {
      if (!("IntersectionObserver" in window)) return;
      var io = new IntersectionObserver(function (en) {
        if (en[0].isIntersecting && !jugo && actual) { jugo = true; cargar(actual.z, actual.r, true); io.disconnect(); }
      }, { threshold: 0.5 });
      io.observe(fig);
    };
    return api;
  }

  /* ---------- la búsqueda sobre las calles reales (ilustración) ---------- */
  var CALLES = { cargando: false, cola: [], g: null };
  window.__CALLES_OK = true;
  function cargarCalles(ok, mal) {
    if (window.__CALLES) { ok(); return; }
    CALLES.cola.push(ok);
    if (CALLES.cargando) return;
    CALLES.cargando = true;
    var sc = document.createElement("script"); sc.src = "data/calles.js";
    sc.onload = function () { var q = CALLES.cola; CALLES.cola = []; q.forEach(function (f) { f(); }); };
    sc.onerror = function () { CALLES.cargando = false; CALLES.cola = []; mal(); };
    document.head.appendChild(sc);
  }
  function grafoCalles() {
    if (CALLES.g) return CALLES.g;
    var C = window.__CALLES, N = C.nodos.length / 2, E = C.u.length, COS = Math.cos(21 * Math.PI / 180);
    var X = new Float32Array(N), Y = new Float32Array(N), i;
    for (i = 0; i < N; i++) { X[i] = C.nodos[2 * i] * COS; Y[i] = C.nodos[2 * i + 1]; }
    var w = new Float32Array(E), grado = new Int32Array(N + 1);
    for (i = 0; i < E; i++) {
      w[i] = C.len[i] / (C.vel[C.cls[i] >> 1] / 3.6) / 60;
      grado[C.u[i] + 1]++; if (!(C.cls[i] & 1)) grado[C.v[i] + 1]++;
    }
    for (i = 0; i < N; i++) grado[i + 1] += grado[i];
    var pos = grado.slice(0, N), a = new Int32Array(grado[N]), ae = new Int32Array(grado[N]);
    for (i = 0; i < E; i++) {
      a[pos[C.u[i]]] = C.v[i]; ae[pos[C.u[i]]++] = i;
      if (!(C.cls[i] & 1)) { a[pos[C.v[i]]] = C.u[i]; ae[pos[C.v[i]]++] = i; }
    }
    CALLES.g = { C: C, N: N, E: E, X: X, Y: Y, w: w, ini: grado, a: a, ae: ae, COS: COS };
    return CALLES.g;
  }
  function dijkstraCalles(G, origen, destino) {
    var dist = new Float32Array(G.N).fill(Infinity), prev = new Int32Array(G.N).fill(-1), prevE = new Int32Array(G.N).fill(-1);
    var fijo = new Uint8Array(G.N), orden = [], hd = [], hn = [];
    function push(d, n) { hd.push(d); hn.push(n); var i = hd.length - 1; while (i > 0) { var p = (i - 1) >> 1; if (hd[p] <= hd[i]) break; var x = hd[p]; hd[p] = hd[i]; hd[i] = x; x = hn[p]; hn[p] = hn[i]; hn[i] = x; i = p; } }
    function pop() {
      var d = hd[0], n = hn[0], ld = hd.pop(), ln = hn.pop();
      if (hd.length) { hd[0] = ld; hn[0] = ln; var i = 0; for (;;) { var l = 2 * i + 1, r = l + 1, m = i; if (l < hd.length && hd[l] < hd[m]) m = l; if (r < hd.length && hd[r] < hd[m]) m = r; if (m === i) break; var x = hd[m]; hd[m] = hd[i]; hd[i] = x; x = hn[m]; hn[m] = hn[i]; hn[i] = x; i = m; } }
      return [d, n];
    }
    dist[origen] = 0; push(0, origen);
    while (hd.length) {
      var it = pop(), d = it[0], u = it[1];
      if (fijo[u]) continue;
      fijo[u] = 1; orden.push(u);
      if (u === destino) break;
      for (var k = G.ini[u]; k < G.ini[u + 1]; k++) {
        var v = G.a[k], nd = d + G.w[G.ae[k]];
        if (nd < dist[v]) { dist[v] = nd; prev[v] = u; prevE[v] = G.ae[k]; push(nd, v); }
      }
    }
    return { dist: dist, prev: prev, prevE: prevE, orden: orden, fijo: fijo, Tg: dist[destino] };
  }
  function crearCalles(zonaIni) {
    var api = { nodo: null, vigilar: function () {} };
    if (!window.__CALLES_OK) return api;
    var CODS = ["Z01", "Z02", "Z03", "Z04", "Z05", "Z06", "Z07", "Z08", "Z09", "Z10", "Z11", "Z12"];
    function nombreCod(c) { var z = zonasPorCodigo[c]; return z ? nombreZona(z) : (c === "Z11" ? "Umán" : "Kanasín"); }
    var fig = el("figure", { clase: "cine cine-calles" });
    var selZ = el("select", { "aria-label": t("calles_zona") });
    CODS.forEach(function (c) { selZ.appendChild(el("option", { value: c, texto: c + " · " + nombreCod(c) })); });
    selZ.value = CODS.indexOf(zonaIni) >= 0 ? zonaIni : "Z01";
    var bRep = el("button", { type: "button", clase: "chip cine-btn", texto: t("cine_play") });
    var cv = el("canvas", { width: 1200, height: 900, role: "img", "aria-label": t("calles_alt") });
    var reloj = el("p", { clase: "cine-reloj", "aria-hidden": "true" });
    var fin = el("p", { clase: "cine-fin", "aria-live": "polite" });
    var leyenda = el("p", { clase: "cine-ley" }, [el("span", { clase: "cine-az", texto: t("cine_l_explorado") }), el("span", { clase: "cine-vd", texto: t("cine_l_ruta") })]);
    fig.appendChild(el("div", { clase: "cine-cab" }, [el("h4", { texto: t("calles_titulo") }), el("label", { clase: "cine-sel" }, [t("dk_zona") + " ", selZ]), bRep]));
    fig.appendChild(el("div", { clase: "cine-lienzo cine-cv" }, [cv]));
    fig.appendChild(el("div", { clase: "cine-pie" }, [reloj, leyenda]));
    fig.appendChild(fin);
    var nota = el("figcaption", { clase: "nota cine-nota" }); fig.appendChild(nota);
    api.nodo = fig;
    var W = 1200, H = 900, ctx = cv.getContext("2d"), raf = 0, jugo = false, esc = null;
    var capaB = document.createElement("canvas"), capaE = document.createElement("canvas");
    capaB.width = capaE.width = W; capaB.height = capaE.height = H;
    var cB = capaB.getContext("2d"), cE = capaE.getContext("2d");
    function parar() { if (raf) cancelAnimationFrame(raf); raf = 0; }
    function cargar(jugar) {
      parar();
      var G = grafoCalles(), C = G.C, zona = selZ.value, o = C.origen[zona], d = C.upy;
      nota.textContent = t("calles_nota", { fecha: fecha(C.fecha) });
      var R = dijkstraCalles(G, o, d), Tg = R.Tg;
      // encuadre: todo lo explorado más el origen y la UPY
      var minx = 1e9, maxx = -1e9, miny = 1e9, maxy = -1e9;
      R.orden.forEach(function (n) { minx = Math.min(minx, G.X[n]); maxx = Math.max(maxx, G.X[n]); miny = Math.min(miny, G.Y[n]); maxy = Math.max(maxy, G.Y[n]); });
      var padx = (maxx - minx) * 0.05 + 40, pady = (maxy - miny) * 0.05 + 40;
      minx -= padx; maxx += padx; miny -= pady; maxy += pady;
      var esca = Math.min(W / (maxx - minx), H / (maxy - miny));
      var ox = (W - (maxx - minx) * esca) / 2 - minx * esca, oy = (H - (maxy - miny) * esca) / 2 - miny * esca;
      function px(n) { return G.X[n] * esca + ox; }
      function py(n) { return G.Y[n] * esca + oy; }
      // puntos de cada tramo, orientados de a hacia b
      function puntos(e, a) {
        var u = C.u[e], v = C.v[e], mid = C.geo[e] || [], pts = [[px(u), py(u)]], i, COS = G.COS;
        for (i = 0; i < mid.length; i += 2) pts.push([mid[i] * COS * esca + ox, mid[i + 1] * esca + oy]);
        pts.push([px(v), py(v)]);
        return a === u ? pts : pts.reverse();
      }
      // capa de fondo: todas las calles, tenues
      cB.clearRect(0, 0, W, H); cB.fillStyle = "#0A0E1A"; cB.fillRect(0, 0, W, H);
      cB.lineCap = "round"; cB.lineJoin = "round";
      [[[0, 6, 7, 11, 8, 9, 10], "#1B2642", 0.8], [[1, 2, 4], "#243357", 1.1], [[3, 5], "#33477A", 1.6]].forEach(function (g) {
        cB.beginPath(); cB.strokeStyle = g[1]; cB.lineWidth = g[2];
        for (var e = 0; e < G.E; e++) {
          if (g[0].indexOf(C.cls[e] >> 1) < 0) continue;
          var pts = puntos(e, C.u[e]);
          cB.moveTo(pts[0][0], pts[0][1]);
          for (var j = 1; j < pts.length; j++) cB.lineTo(pts[j][0], pts[j][1]);
        }
        cB.stroke();
      });
      // tramos explorados, en el orden en que Dijkstra los toca
      var ex = [], visto = new Uint8Array(G.E);
      R.orden.forEach(function (n) {
        for (var k = G.ini[n]; k < G.ini[n + 1]; k++) {
          var e = G.ae[k]; if (visto[e]) continue; visto[e] = 1;
          ex.push({ e: e, a: n, t0: R.dist[n], w: G.w[e], f: 0, pts: null, cum: null, L: 0 });
        }
      });
      function prep(x) {
        x.pts = puntos(x.e, x.a); x.cum = [0];
        for (var i = 1; i < x.pts.length; i++) x.cum.push(x.cum[i - 1] + Math.hypot(x.pts[i][0] - x.pts[i - 1][0], x.pts[i][1] - x.pts[i - 1][1]));
        x.L = x.cum[x.cum.length - 1];
      }
      function tramo(pts, cum, L, f0, f1) {
        var s0 = f0 * L, s1 = f1 * L, out = [], i;
        function en(sv) { for (var j = 1; j < pts.length; j++) if (sv <= cum[j] || j === pts.length - 1) { var d = cum[j] - cum[j - 1], q = d > 0 ? (sv - cum[j - 1]) / d : 0; return [pts[j - 1][0] + (pts[j][0] - pts[j - 1][0]) * q, pts[j - 1][1] + (pts[j][1] - pts[j - 1][1]) * q]; } return pts[pts.length - 1]; }
        out.push(en(s0));
        for (i = 1; i < pts.length - 1; i++) if (cum[i] > s0 && cum[i] < s1) out.push(pts[i]);
        out.push(en(s1));
        return out;
      }
      function trazar(c, pts) { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.stroke(); }
      cE.clearRect(0, 0, W, H); cE.lineCap = "round"; cE.lineJoin = "round";
      var activos = [], ptr = 0;
      function avanzarExplorado(tm) {
        while (ptr < ex.length && ex[ptr].t0 <= tm) { prep(ex[ptr]); activos.push(ex[ptr]); ptr++; }
        var quedan = [];
        activos.forEach(function (x) {
          var f = x.w > 0 ? Math.min(1, (tm - x.t0) / x.w) : 1;
          if (f > x.f) {
            var seg = tramo(x.pts, x.cum, x.L, x.f, f);
            cE.strokeStyle = "rgba(40,140,255,.07)"; cE.lineWidth = 5; trazar(cE, seg);
            cE.strokeStyle = "#2F8FFF"; cE.lineWidth = 1.5; trazar(cE, seg);
            x.f = f;
          }
          if (x.f < 1) quedan.push(x);
        });
        activos = quedan;
      }
      // ruta mínima (de la UPY hacia atrás)
      var cam = [], n = d, km = 0;
      while (n !== o && n >= 0) { var e = R.prevE[n], a = R.prev[n]; cam.unshift({ e: e, a: a }); km += C.len[e] / 1000; n = a; }
      var verde = cam.map(function (x) { var q = { pts: puntos(x.e, x.a) }; q.cum = [0]; for (var i = 1; i < q.pts.length; i++) q.cum.push(q.cum[i - 1] + Math.hypot(q.pts[i][0] - q.pts[i - 1][0], q.pts[i][1] - q.pts[i - 1][1])); q.L = q.cum[q.cum.length - 1]; return q; });
      var totV = verde.reduce(function (s0, q) { return s0 + q.L; }, 0);
      function pintarVerde(c, vd) {
        var rec = vd * totV, acc = 0;
        c.lineCap = "round"; c.lineJoin = "round";
        [["rgba(70,255,147,.30)", 12], ["#46FF93", 3.6]].forEach(function (est) {
          c.strokeStyle = est[0]; c.lineWidth = est[1]; acc = 0;
          verde.forEach(function (q) {
            if (acc >= rec) return;
            var f = Math.min(1, (rec - acc) / q.L); if (q.L > 0) trazar(c, f >= 1 ? q.pts : tramo(q.pts, q.cum, q.L, 0, f)); acc += q.L;
          });
        });
      }
      function marcas() {
        var o2 = [px(o), py(o)], u2 = [px(d), py(d)];
        [[o2, "#46FF93", zona], [u2, "#FF4B4B", "UPY"]].forEach(function (m) {
          ctx.shadowColor = m[1]; ctx.shadowBlur = 14; ctx.fillStyle = m[1]; ctx.strokeStyle = "#0A0E1A"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(m[0][0], m[0][1], 10, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0;
          ctx.font = "700 24px ui-monospace, Menlo, Consolas, monospace"; ctx.textAlign = "left"; ctx.lineWidth = 5; ctx.strokeStyle = "#0A0E1A"; ctx.fillStyle = "#E8EEF9";
          ctx.strokeText(m[2], m[0][0] + 16, m[0][1] - 14); ctx.fillText(m[2], m[0][0] + 16, m[0][1] - 14);
        });
      }
      function cuadro(tm, vd) {
        avanzarExplorado(tm);
        ctx.clearRect(0, 0, W, H); ctx.drawImage(capaB, 0, 0); ctx.drawImage(capaE, 0, 0);
        if (vd > 0) pintarVerde(ctx, vd);
        marcas();
        reloj.textContent = t("calles_reloj", { m: Math.round(Math.min(tm, Tg)) });
      }
      function final() {
        cuadro(Tg + 1, 1);
        fin.textContent = t("calles_fin", { m: fmt(Math.round(Tg)), km: fmt(km, 1) });
        bRep.textContent = t("cine_replay");
      }
      esc = { jugar: function () {} };
      fin.textContent = ""; bRep.textContent = t("cine_play");
      cuadro(0, 0);
      if (!jugar) return;
      if (reduce) { final(); return; }
      var durA = Math.max(4500, Math.min(8500, Tg * 260)), durB = 500, durC = 2200, t0 = null;
      function paso(ts) {
        if (t0 === null) t0 = ts;
        var e = ts - t0;
        if (e < durA) cuadro(Tg * (e / durA), 0);
        else if (e < durA + durB) cuadro(Tg + 1, 0);
        else if (e < durA + durB + durC) { var q = (e - durA - durB) / durC; cuadro(Tg + 1, q * q * (3 - 2 * q)); }
        else { final(); raf = 0; return; }
        raf = requestAnimationFrame(paso);
      }
      raf = requestAnimationFrame(paso);
    }
    function lanzar(jugar) { cargarCalles(function () { cargar(jugar); }, function () { fin.textContent = t("calles_error"); }); }
    bRep.onclick = function () { lanzar(true); };
    selZ.onchange = function () { lanzar(true); };
    api.reproducir = function () { jugo = true; lanzar(true); };
    api.vigilar = function () {
      lanzar(false);
      if (!("IntersectionObserver" in window)) return;
      var io = new IntersectionObserver(function (en) {
        if (en[0].isIntersecting && !jugo && !fig.hidden) { jugo = true; lanzar(true); io.disconnect(); }
      }, { threshold: 0.5 });
      io.observe(fig);
    };
    return api;
  }

  /* ---------- cómo lo calculamos ---------- */
  var DK = { pasos: [], i: 0, timer: null, ref: null };
  function dibujarDijkstra() {
    var cont = document.getElementById("dijkstra"); cont.innerHTML = "";
    var zonasConRed = D.zonas.filter(function (z) { return z.corredores.length; });
    var selZ = el("select", { id: "dk-zona" }), selR = el("select", { id: "dk-ruta" });
    zonasConRed.forEach(function (z) { selZ.appendChild(el("option", { value: z.codigo, texto: z.codigo + " · " + nombreZona(z) })); });
    selZ.value = (estado.actual && zonasPorCodigo[estado.actual].corredores.length) ? estado.actual : zonasConRed[0].codigo;
    function rutasZ() {
      selR.innerHTML = "";
      zonasPorCodigo[selZ.value].corredores.forEach(function (c) { selR.appendChild(el("option", { value: c.ruta, texto: c.ruta })); });
    }
    rutasZ();
    var bPaso = el("button", { type: "button", clase: "chip", texto: t("dk_paso") });
    var bPlay = el("button", { type: "button", clase: "chip", texto: t("dk_play"), "aria-pressed": "false" });
    var bReset = el("button", { type: "button", clase: "chip", texto: t("dk_reset") });
    cont.appendChild(el("div", { clase: "dk-ctl" }, [el("label", {}, [t("dk_zona"), selZ]), el("label", {}, [t("dk_ruta"), selR]), bPaso, bPlay, bReset]));
    if (DK.cine && DK.cine.cancelar) DK.cine.cancelar();
    var cine = crearCine(); DK.cine = cine;
    var calles = crearCalles(selZ.value);
    if (calles.nodo) {
      var bC = el("button", { type: "button", clase: "chip", "aria-pressed": "true", texto: t("calles_tab_calles") });
      var bM = el("button", { type: "button", clase: "chip", "aria-pressed": "false", texto: t("calles_tab_modelo") });
      cont.appendChild(el("div", { clase: "cine-tabs" }, [bC, bM]));
      cont.appendChild(calles.nodo);
      cine.nodo.hidden = true;
      bC.onclick = function () { cine.nodo.hidden = true; calles.nodo.hidden = false; bC.setAttribute("aria-pressed", "true"); bM.setAttribute("aria-pressed", "false"); calles.reproducir(); };
      bM.onclick = function () { calles.nodo.hidden = true; cine.nodo.hidden = false; bM.setAttribute("aria-pressed", "true"); bC.setAttribute("aria-pressed", "false"); cargarCine(true); };
    }
    if (cine.nodo) cont.appendChild(cine.nodo);
    var mapaC = el("div", { clase: "mapa" }), estadoP = el("p", { clase: "dk-estado", "aria-live": "polite" }), colaUl = el("ul", { clase: "dk-lista" });
    cont.appendChild(el("div", { clase: "dk-cuerpo" }, [mapaC, el("div", {}, [estadoP, el("h4", { clase: "mini", texto: t("dk_cola") }), colaUl])]));
    function iniciar() {
      parar();
      var z = zonasPorCodigo[selZ.value];
      DK.ref = dibujarMapa(mapaC, { mini: true, distancias: true, sinPuntos: true });
      Object.keys(DK.ref.sectores).forEach(function (k) { DK.ref.sectores[k].classList.toggle("activo", k === z.codigo); });
      DK.ref.rutas.forEach(function (l) { l.classList.toggle("tenue", l.dataset.ruta !== selR.value); });
      DK.r = dijkstra(grafoCorredor(selR.value), z.codigo);
      DK.pasos = DK.r.pasos; DK.i = 0; DK.tg = z.corredores.filter(function (c) { return c.ruta === selR.value; })[0].tg_min;
      estadoP.textContent = t("dk_estado_ini"); colaUl.innerHTML = "";
    }
    function cargarCine(jugar) { if (cine.nodo && selR.value) cine.cargar(selZ.value, selR.value, jugar); }
    function nombreV(v) { var p = paradaDeVertice(v); return p ? nombreParada(p) : v; }
    function avanzar() {
      if (DK.i >= DK.pasos.length) { parar(); return false; }
      var st = DK.pasos[DK.i++], p = paradaDeVertice(st.nodo);
      if (p && DK.ref.paradas[p]) {
        DK.ref.paradas[p].querySelectorAll(".parada").forEach(function (n) { n.classList.toggle("fijado", st.tipo === "fijar"); n.classList.toggle("cola", st.tipo !== "fijar"); });
        if (DK.ref.dist[p] && !GEO) DK.ref.dist[p].textContent = fmt(st.d, st.d % 1 ? 2 : 0);
      }
      if (st.tipo === "fijar" && st.nodo === "UPY") {
        estadoP.textContent = t("dk_estado_fin", { d: fmt(st.d, st.d % 1 ? 2 : 0) }) + (Math.abs(st.d - DK.tg) < 1e-6 ? "" : " ≠ " + fmt(DK.tg));
        var cam = DK.r.camino.map(paradaDeVertice).filter(Boolean);
        DK.ref.rutas.forEach(function (l) { for (var j = 0; j + 1 < cam.length; j++) if (l.dataset.ruta === selR.value && l.dataset.desde === cam[j] && l.dataset.hasta === cam[j + 1]) l.classList.add("resalta"); });
      } else {
        estadoP.textContent = t(st.tipo === "fijar" ? "dk_estado_pop" : "dk_estado_relax", { nodo: nombreV(st.nodo), d: fmt(st.d, st.d % 1 ? 2 : 0) });
      }
      colaUl.innerHTML = "";
      st.cola.slice(0, 6).forEach(function (q, j) { colaUl.appendChild(el("li", { clase: j === 0 ? "top" : "" }, [el("span", { texto: nombreV(q[1]) }), el("span", { texto: fmt(q[0], q[0] % 1 ? 2 : 0) })])); });
      return true;
    }
    function parar() { if (DK.timer) clearInterval(DK.timer); DK.timer = null; bPlay.textContent = t("dk_play"); bPlay.setAttribute("aria-pressed", "false"); }
    bPaso.onclick = function () { parar(); avanzar(); };
    bPlay.onclick = function () {
      if (DK.timer) { parar(); return; }
      if (DK.i >= DK.pasos.length) iniciar();
      bPlay.textContent = t("dk_pausa"); bPlay.setAttribute("aria-pressed", "true");
      DK.timer = setInterval(function () { if (!avanzar()) parar(); }, reduce ? 250 : 650);
    };
    bReset.onclick = iniciar;
    selZ.onchange = function () { rutasZ(); iniciar(); cargarCine(true); };
    selR.onchange = function () { iniciar(); cargarCine(true); };
    iniciar();
    cargarCine(false); if (cine.vigilar) cine.vigilar(); if (calles.vigilar) calles.vigilar();
  }
  function dibujarValidacion() {
    var V = D.hallazgos.validacion, cont = document.getElementById("validacion");
    cont.innerHTML = "";
    var pista = el("div", { clase: "bm-pista rel" });
    var fill = el("div", { clase: "bm-barra morado" }); fill.style.width = (V.cobertura * 100) + "%";
    var meta = el("div", { clase: "meta-l", title: t("val_meta") }); meta.style.left = (V.nominal * 100) + "%";
    pista.appendChild(fill); pista.appendChild(meta);
    cont.appendChild(el("div", { clase: "val-grid", "data-animar": "barras" }, [
      el("div", { clase: "stat" }, [contador(V.mae, 1, " " + t("min")), el("span", {}, [t("val_mae") + " ", tag(V.id)])]),
      el("div", { clase: "bm" }, [el("span", { texto: t("val_cob") }), pista, el("span", { clase: "num", texto: pct(V.cobertura * 100) })]),
      el("div", { clase: "bm" }, [el("span", { texto: t("val_meta") }), el("div", { clase: "bm-pista" }, [(function () { var b = el("div", { clase: "bm-barra" }); b.style.width = (V.nominal * 100) + "%"; return b; })()]), el("span", { clase: "num", texto: pct(V.nominal * 100, 0) })]),
      el("p", { clase: "nota", texto: t("val_evaluados", { e: fmt(V.evaluados), t: fmt(V.total) }) }),
      el("p", { clase: "por-que", texto: t("val_por_que", { c: fmt(V.cobertura * 100, 1), n: fmt(V.nominal * 100) }) })
    ]));
  }
  function dibujarPam() {
    var P = D.hallazgos.pam, cont = document.getElementById("pam"); cont.innerHTML = "";
    var rango = el("input", { type: "range", min: P.curva[0].k, max: P.curva[P.curva.length - 1].k, step: 1, value: P.k_elegido, id: "pam-k" });
    var res = el("p", { clase: "pam-res", "aria-live": "polite" });
    cont.appendChild(el("div", { clase: "pam-ctl" }, [el("label", { for: "pam-k", texto: t("pam_k") }), rango, tag(P.id)]));
    cont.appendChild(res);
    var mapaC = el("div", { clase: "mapa" }); cont.appendChild(mapaC);
    var nota = el("p", { clase: "nota" }); cont.appendChild(nota);
    function pintar() {
      var k = +rango.value, fila = P.curva.filter(function (c) { return c.k === k; })[0];
      var ref = dibujarMapa(mapaC, { mini: true, sinPuntos: true });
      ref.rutas.forEach(function (l) { l.classList.add("tenue"); });
      fila.puntos.forEach(function (id) {
        var c = E.paradas[id]; if (!c) return;
        ref.capaSel.appendChild(s("circle", { cx: c[0], cy: c[1], r: GEO ? 11 : 18, clase: "punto-m" }));
      });
      if (k === P.k_elegido) {
        D.zonas.forEach(function (z) {
          if (!z.punto) return;
          var a = E.etiquetas[z.codigo], b = E.paradas[z.punto.paradero];
          if (!a || !b) return;
          ref.capaSel.appendChild(s("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], clase: "une" }));
          ref.sectores[z.codigo].classList.add("activo");
        });
      }
      res.textContent = t("pam_res", { k: fmt(k), min: fmt(fila.minutos, 1) }) + (fila.igual_optimo ? " " + t("pam_optimo") : "");
      nota.textContent = k === P.k_elegido ? t("pam_elegido", { k: fmt(k) }) : "";
    }
    rango.oninput = pintar; pintar();
  }

  /* ---------- límites y créditos ---------- */
  function dibujarLimites() {
    var ol = document.getElementById("lista-limites"); ol.innerHTML = "";
    var cods = D.zonas.map(function (z) { return z.codigo; });
    t("lim").forEach(function (x) {
      ol.appendChild(el("li", { texto: x.replace("{r805}", RUTAS[1]).replace("{r805}", RUTAS[1]).replace("{zonas}", cods[0] + "–" + cods[cods.length - 1]) }));
    });
  }
  function dibujarCreditos() {
    var C = D.config, ul = document.getElementById("integrantes"); ul.innerHTML = "";
    C.integrantes.forEach(function (n) { ul.appendChild(el("li", { texto: n })); });
    document.getElementById("asesor").textContent = C.asesor;
    document.getElementById("curso").textContent = t("cred_curso", { curso: C.curso, grupo: C.grupo, programa: C.programa, institucion: C.institucion, periodo: C.periodo });
    var a = document.getElementById("repo"); a.href = C.repo_url; a.textContent = C.repo_url;
    document.getElementById("qr").innerHTML = D.qr_svg;
    var q = document.querySelector("#qr svg"); if (q) { q.setAttribute("role", "img"); q.setAttribute("aria-label", C.site_url); }
    document.getElementById("url").textContent = C.site_url;
    document.getElementById("build").textContent = t("cred_build", { fecha: D.meta.generado, commit: D.meta.fuente_commit });
    document.getElementById("equipo").textContent = C.equipo + " · " + C.grupo;
  }

  /* ---------- diálogo de fuente ---------- */
  function abrirFuente(id) {
    var r = D.resultados[id], dlg = document.getElementById("fuente");
    document.getElementById("fuente-tit").textContent = t("fuente_titulo") + " · " + id;
    var cuerpo = document.getElementById("fuente-cuerpo"); cuerpo.innerHTML = "";
    if (!r) { cuerpo.appendChild(el("p", { clase: "falta", texto: "[FALTA: " + id + "]" })); }
    else {
      if (lang === "en") cuerpo.appendChild(el("p", { clase: "nota", texto: t("fuente_original") }));
      var dl = el("dl", { lang: "es-MX" }, [el("dt", { texto: r.titulo })]);
      [["fuente_def", "afirmacion"], ["fuente_cifra", "cifra"], ["fuente_lim", "limites"], ["fuente_script", "script"]].forEach(function (k) {
        if (r[k[1]]) { dl.appendChild(el("dt", { texto: t(k[0]) })); dl.appendChild(el("dd", { texto: r[k[1]] })); }
      });
      cuerpo.appendChild(dl);
    }
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  }
  document.addEventListener("click", function (ev) { var b = ev.target.closest && ev.target.closest("[data-fuente]"); if (b) abrirFuente(b.dataset.fuente); });

  /* ---------- narración al hacer scroll ---------- */
  function animarContador(e) {
    var v = +e.dataset.valor, dec = +e.dataset.dec, suf = e.dataset.suf || "", t0 = null, dur = 1100;
    if (reduce) { e.textContent = fmt(v, dec) + suf; return; }
    function f(ts) { if (t0 === null) t0 = ts; var p = Math.min(1, (ts - t0) / dur), q = 1 - Math.pow(1 - p, 3); e.textContent = fmt(v * q, dec) + suf; if (p < 1) requestAnimationFrame(f); }
    requestAnimationFrame(f);
  }
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (ents) {
    ents.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add("visible");
      if (en.target.dataset.animar === "contar") animarContador(en.target);
      en.target.querySelectorAll && en.target.querySelectorAll("[data-animar=contar]").forEach(animarContador);
      io.unobserve(en.target);
    });
  }, { threshold: 0.3 }) : null;
  function observar() {
    document.querySelectorAll("[data-animar], .escalera-cuerpo").forEach(function (n) {
      if (n.closest("[data-animar]") !== n && n.dataset.animar === "contar" && n.closest(".bloque, .val-grid")) return;
      if (io) io.observe(n); else n.classList.add("visible");
    });
  }

  /* ---------- modos ---------- */
  function secciones() { return Array.prototype.slice.call(document.querySelectorAll("main > section")); }
  function irSeccion(delta) {
    var ss = secciones(), y = window.scrollY + 10, i = 0;
    ss.forEach(function (sec, j) { if (sec.offsetTop <= y) i = j; });
    var n = ss[Math.max(0, Math.min(ss.length - 1, i + delta))];
    n.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  }
  function presentacion(on) {
    document.documentElement.classList.toggle("presentacion", on);
    document.getElementById("btn-presentar").setAttribute("aria-pressed", on ? "true" : "false");
    setTimeout(dibujarEscalera, 50);
  }
  document.addEventListener("keydown", function (ev) {
    var tgt = ev.target, escribiendo = tgt && (tgt.tagName === "INPUT" || tgt.tagName === "SELECT" || tgt.tagName === "TEXTAREA");
    if (escribiendo || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (ev.key === "p" || ev.key === "P") { presentacion(!document.documentElement.classList.contains("presentacion")); return; }
    if (!document.documentElement.classList.contains("presentacion")) return;
    if (["ArrowDown", "ArrowRight", "PageDown", " "].indexOf(ev.key) >= 0 && !(tgt && tgt.tagName === "BUTTON" && ev.key === " ")) { ev.preventDefault(); irSeccion(1); }
    if (["ArrowUp", "ArrowLeft", "PageUp"].indexOf(ev.key) >= 0) { ev.preventDefault(); irSeccion(-1); }
  });
  var stand = { activo: params.get("modo") === "stand", idle: null, ciclo: null, i: 0 };
  function standReiniciar() {
    if (!stand.activo) return;
    if (stand.ciclo) { clearInterval(stand.ciclo); stand.ciclo = null; document.getElementById("stand-aviso").hidden = true; }
    clearTimeout(stand.idle);
    stand.idle = setTimeout(function () {
      document.getElementById("stand-aviso").hidden = false;
      var cods = D.zonas.map(function (z) { return z.codigo; });
      function sig() { elegirZona(cods[stand.i % cods.length], false); stand.i++; document.getElementById("mapa").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); }
      sig(); stand.ciclo = setInterval(sig, 6000);
    }, 25000);
  }
  ["pointerdown", "keydown", "wheel", "touchstart"].forEach(function (ev) { document.addEventListener(ev, standReiniciar, { passive: true }); });

  /* ---------- render completo ---------- */
  function render() {
    document.documentElement.lang = lang === "en" ? "en" : "es-MX";
    document.title = t("titulo_doc");
    document.querySelectorAll("[data-t]").forEach(function (n) { n.textContent = t(n.dataset.t); });
    document.querySelectorAll("[data-t-aria]").forEach(function (n) { n.setAttribute("aria-label", t(n.dataset.tAria)); });
    document.querySelector(".sub-en").setAttribute("lang", lang === "en" ? "es-MX" : "en");
    document.getElementById("problema").textContent = t("problema");
    var lt = D.hallazgos.llegadas_tarde, gn = document.getElementById("gancho-num");
    gn.dataset.valor = lt.pct; gn.dataset.dec = 1; gn.dataset.suf = SUF(); gn.textContent = pct(lt.pct);
    document.getElementById("gancho-def").textContent = t("gancho_def");
    document.getElementById("gancho-pob").textContent = t("gancho_pob", { n: fmt(lt.n), total: fmt(lt.total), desde: fecha(lt.desde), hasta: fecha(lt.hasta) });
    document.getElementById("esc-tit").textContent = t("escalera_titulo");
    document.getElementById("esc-nota").textContent = t("escalera_nota");
    document.querySelectorAll(".tag[data-fuente]").forEach(function (b) { b.textContent = b.dataset.fuente; b.setAttribute("aria-label", t("fuente_titulo") + " " + b.dataset.fuente); });
    document.querySelector("[data-t=mapa_escala]").textContent = t(GEO ? "mapa_geo" : "mapa_escala");
    document.getElementById("mapa-intro").textContent = t("mapa_intro", { r92: RUTAS[0], r805: RUTAS[1] });
    var ley = document.getElementById("leyenda"); ley.innerHTML = "";
    function li(svgHijos, txt) { var sv = s("svg", { width: 46, height: 20, viewBox: "0 0 46 20", "aria-hidden": "true" }); svgHijos.forEach(function (h) { sv.appendChild(h); }); return el("div", { clase: "li" }, [sv, el("span", { texto: txt })]); }
    ley.appendChild(li([s("line", { x1: 2, y1: 10, x2: 44, y2: 10, clase: "ruta-l ca" }), s("circle", { cx: 23, cy: 10, r: 5, clase: "parada" })], t("ley_r92", { ruta: RUTAS[0] })));
    ley.appendChild(li([s("line", { x1: 2, y1: 10, x2: 44, y2: 10, clase: "ruta-l cb" }), s("rect", { x: 18, y: 5, width: 10, height: 10, clase: "parada" })], t("ley_r805", { ruta: RUTAS[1] })));
    ley.appendChild(li([s("line", { x1: 2, y1: 10, x2: 44, y2: 10, clase: "ruta-l cb sin-tiempo" })], t("ley_sin", { ruta: RUTAS[1] })));
    ley.appendChild(li([s("circle", { cx: 23, cy: 10, r: 8, clase: "punto-m" })], t("ley_punto")));
    ley.appendChild(li([s("line", { x1: 2, y1: 10, x2: 44, y2: 10, clase: "acceso-l" })], t("ley_acceso")));
    ley.appendChild(el("p", { clase: "mapa-resumen" }, [tag("R-RO-01"), " ", tag("R-GA-05")]));
    MAPA = dibujarMapa(document.getElementById("mapa-svg"), { alElegir: function (c) { elegirZona(c, false); } });
    var msc = document.querySelector(".mapa-scroll"); if (msc && msc.scrollWidth > msc.clientWidth) msc.scrollLeft = 0;
    dibujarEscalera(); dibujarLista(); prepararBuscador(); pintarTarjetas();
    dibujarHallazgos(); dibujarDijkstra(); dibujarValidacion(); dibujarPam(); dibujarLimites(); dibujarCreditos();
    var bl = document.getElementById("btn-idioma"); bl.textContent = t("btn_idioma"); bl.setAttribute("lang", lang === "en" ? "es-MX" : "en");
    if (estado.actual) elegirZona(estado.actual, false);
    observar();
    if (D.faltan && D.faltan.length) console.warn("FALTA:", D.faltan);
  }
  document.getElementById("btn-idioma").onclick = function () {
    lang = lang === "en" ? "es" : "en";
    var q = new URLSearchParams(location.search); if (lang === "en") q.set("lang", "en"); else q.delete("lang");
    history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q : "") + location.hash);
    render();
  };
  document.getElementById("btn-presentar").onclick = function () { presentacion(!document.documentElement.classList.contains("presentacion")); };
  function desdeHash() { var m = /^#z(\d{2})$/i.exec(location.hash); if (m) { elegirZona("Z" + m[1], "inmediato"); return true; } return false; }
  window.addEventListener("hashchange", desdeHash);
  window.addEventListener("resize", function () { clearTimeout(window.__rz); window.__rz = setTimeout(dibujarEscalera, 150); });
  render();
  if (params.get("modo") === "presentacion") presentacion(true);
  desdeHash();
  standReiniciar();
})();
