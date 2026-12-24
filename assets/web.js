'use strict';
(async () => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const principal = $('#principal');
  const raiz = document.documentElement;
  const movil = matchMedia('(prefers-reduced-motion: reduce)');
  const previa = window.VISTA_PREVIA;               // solo en la copia de un archivo
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const plano = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const slug = (s) => s.trim().toLowerCase().replace(/[^\p{L}\p{N}\-_ ]/gu, '').replace(/ /g, '-');
  const logo = (t) => previa?.logos[t.logo] ?? `assets/logos/${t.logo}.svg`;

  // ---------- Datos ----------
  let datos;
  try {
    const leer = async (ruta) => {
      const r = await fetch(ruta);
      if (!r.ok) throw new Error(`${ruta}: ${r.status}`);
      return r;
    };
    datos = previa?.datos ?? await (await leer('assets/contenido.json')).json();
    await Promise.all(datos.categorias.flatMap((c) => c.temas).map(async (t) => {
      t.md = previa?.docs[t.id] ?? await (await leer(t.ruta)).text();
    }));
  } catch (error) {
    console.error(error);
    principal.innerHTML = location.protocol === 'file:'
      ? '<p class="aviso">Esta página necesita un servidor. Ejecuta <code>python -m http.server</code> en la carpeta del repositorio y abre <code>http://localhost:8000</code>.</p>'
      : '<p class="aviso">No se ha podido cargar la documentación. Comprueba la conexión y recarga la página.</p>';
    return;
  }

  const temas = datos.categorias.flatMap((c) => c.temas);
  const porId = Object.fromEntries(temas.map((t) => [t.id, t]));

  for (const t of temas) {
    t.md = t.md.replace(/\r/g, '')
      .replace(/<!-- cabecera:inicio -->[\s\S]*?<!-- cabecera:fin -->\s*/, '')
      .replace(/^## Índice\n[\s\S]*?(?=^## )/m, '');
    t.secciones = [];
    let cerca = false, padre = null, actual = null;
    for (const linea of t.md.split('\n')) {
      if (linea.startsWith('```')) { cerca = !cerca; continue; }
      const h = !cerca && /^(##|###) (.+)$/.exec(linea);
      if (h) {
        actual = { titulo: h[2].replace(/[`*]/g, ''), id: slug(h[2].replace(/[`*]/g, '')), texto: [], sub: [] };
        if (h[1] === '##') t.secciones.push(padre = actual); else padre?.sub.push(actual);
      } else if (actual && linea.trim() && !/^\|[-|]+$/.test(linea)) {
        actual.texto.push(linea.replace(/\\\|/g, '¦').replace(/^\||\|$/g, '').replace(/\|/g, ' ').replace(/[`*]/g, '').replace(/¦/g, '|').trim());
      }
    }
  }

  const url = (t, s) => `#/${t.id}${s ? '/' + s : ''}`;
  const estilo = (t) => `--c:${t.color};--t:${t.texto}`;
  const mini = (t) => `<img class="mini" src="${logo(t)}" alt="">`;

  // ---------- Menú desplegable ----------
  const menu = $('.menu');
  menu.innerHTML = datos.categorias.map((c, i) => `
    <div><button type="button" aria-expanded="false" aria-controls="panel-${i}">${c.nombre}</button>
      <div class="panel" id="panel-${i}" hidden>
        <div class="panel-temas">${c.temas.map((t) => `<a href="${url(t)}" data-id="${t.id}" style="${estilo(t)}">${mini(t)}${t.nombre}</a>`).join('')}</div>
        <div class="panel-sec"></div>
      </div></div>`).join('');

  function mostrarSecciones(enlace) {
    const panel = enlace.closest('.panel');
    if (enlace.classList.contains('activo')) return;
    $$('.panel-temas a', panel).forEach((a) => a.classList.toggle('activo', a === enlace));
    const t = porId[enlace.dataset.id];
    $('.panel-sec', panel).innerHTML = t.secciones.map((s) => `<a href="${url(t, s.id)}">${esc(s.titulo)}</a>`).join('');
  }
  function cerrarMenus() {
    $$('.menu button').forEach((b) => {
      b.setAttribute('aria-expanded', 'false');
      b.nextElementSibling.hidden = true;
    });
  }
  menu.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const abrir = b.getAttribute('aria-expanded') === 'false';
    cerrarMenus();
    if (!abrir) return;
    b.setAttribute('aria-expanded', 'true');
    b.nextElementSibling.hidden = false;
    const enlaces = $$('.panel-temas a', b.nextElementSibling);
    mostrarSecciones(enlaces.find((a) => a.dataset.id === ruta().tema?.id) ?? enlaces[0]);
  });
  for (const tipo of ['pointerover', 'focusin']) {
    menu.addEventListener(tipo, (e) => {
      const a = e.target.closest('.panel-temas a');
      if (a) mostrarSecciones(a);
    });
  }
  document.addEventListener('click', (e) => { if (!e.target.closest('.menu')) cerrarMenus(); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const abierto = $('.menu [aria-expanded=true]');
    if (abierto) { cerrarMenus(); abierto.focus(); } else if (!cajon.hidden) { alternarCajon(false); botonCajon.focus(); }
  });

  // ---------- Menú en móvil ----------
  const cajon = $('.cajon');
  const botonCajon = $('.abrir-cajon');
  cajon.innerHTML = datos.categorias.map((c) => `<h2>${c.nombre}</h2>` + c.temas.map((t) => `
    <details name="tema"><summary>${mini(t)}${t.nombre}</summary><a href="${url(t)}"><b>Ver todo</b></a>
    ${t.secciones.map((s) => `<a href="${url(t, s.id)}">${esc(s.titulo)}</a>`).join('')}</details>`).join('')).join('');
  function alternarCajon(abrir) {
    cajon.hidden = !abrir;
    botonCajon.setAttribute('aria-expanded', abrir);
    botonCajon.textContent = abrir ? 'Cerrar' : 'Menú';
    document.body.style.overflow = abrir ? 'hidden' : '';
  }
  botonCajon.addEventListener('click', () => alternarCajon(cajon.hidden));
  matchMedia('(min-width: 1121px)').addEventListener('change', () => alternarCajon(false));

  // ---------- Tema claro y oscuro ----------
  const oscuroSistema = matchMedia('(prefers-color-scheme: dark)');
  raiz.dataset.tema ||= oscuroSistema.matches ? 'oscuro' : 'claro';
  $('.tema').addEventListener('click', () => {
    raiz.dataset.tema = raiz.dataset.tema === 'oscuro' ? 'claro' : 'oscuro';
    try { localStorage.setItem('tema', raiz.dataset.tema); } catch { /* sin almacenamiento */ }
  });

  // ---------- Vistas ----------
  function ruta() {
    let [id, sec] = location.hash.startsWith('#/') ? location.hash.slice(2).split('/') : [];
    try { sec = sec && decodeURIComponent(sec); } catch { sec = ''; }
    return { tema: porId[id], sec };
  }

  function portada() {
    document.title = 'dev-handbook';
    principal.innerHTML = `<div class="portada">
      <h1 tabindex="-1">dev-handbook</h1>
      <p>Referencia de los lenguajes, frameworks y herramientas con los que trabajo: conceptos, comandos y ejemplos de código.</p>
      ${datos.categorias.map((c) => `<section class="fila"><h2>${c.nombre}</h2><div class="fichas">
        ${c.temas.map((t) => `<a class="ficha" href="${url(t)}" data-id="${t.id}" style="${estilo(t)}"><img src="${logo(t)}" alt=""><span><b>${t.nombre}</b>${t.desc}</span></a>`).join('')}
      </div></section>`).join('')}
      ${datos.proximos?.length ? `<section class="fila"><h2>Próximamente</h2><p class="proximos">${datos.proximos.join(', ')}.</p></section>` : ''}
    </div>`;
  }

  function resolver(t, href) {
    if (href.startsWith('#')) return url(t, href.slice(1));
    if (/^[a-z]+:/i.test(href)) return href;
    const [r, s] = href.split('#');
    const partes = t.ruta.split('/').slice(0, -1);
    for (const p of r.split('/')) p === '..' ? partes.pop() : p !== '.' && partes.push(p);
    const destino = temas.find((x) => x.ruta === partes.join('/'));
    return destino ? url(destino, s) : '#/';
  }

  function documento(t) {
    document.title = `${t.nombre} | dev-handbook`;
    const caja = document.createElement('article');
    caja.innerHTML = marked.parse(t.md);

    $$('h2, h3', caja).forEach((h) => {
      h.id = slug(h.textContent);
      h.innerHTML = `<a class="ancla" href="${url(t, h.id)}">${h.innerHTML}</a>`;
    });
    $$('a[href]:not(.ancla)', caja).forEach((a) => {
      const destino = resolver(t, a.getAttribute('href'));
      a.setAttribute('href', destino);
      if (/^https?:/.test(destino)) { a.target = '_blank'; a.rel = 'noopener'; }
    });
    $$('table', caja).forEach((tabla) => {
      const d = document.createElement('div');
      d.className = 'tabla';
      tabla.replaceWith(d);
      d.append(tabla);
    });
    $$('blockquote', caja).forEach((b) => {
      const m = /^\s*\[!(\w+)\]\s*/.exec(b.textContent);
      if (!m) return;
      const d = document.createElement('div');
      d.className = `nota ${m[1].toLowerCase()}`;
      d.innerHTML = `<b>${m[1] === 'WARNING' ? 'Atención' : 'Importante'}</b>` + b.innerHTML.replace(/\[!\w+\]\s*/, '');
      b.replaceWith(d);
    });
    const alias = { dotenv: 'ini', gitignore: 'bash', gitattributes: 'plaintext', blade: 'xml', text: 'plaintext' };
    $$('pre > code', caja).forEach((code) => {
      const lang = /language-(\S+)/.exec(code.className)?.[1] ?? 'plaintext';
      const real = alias[lang] ?? lang;
      if (hljs.getLanguage(real)) code.innerHTML = hljs.highlight(code.textContent, { language: real }).value;
      const d = document.createElement('div');
      d.className = 'codigo';
      code.parentElement.replaceWith(d);
      const pre = document.createElement('pre');
      pre.tabIndex = 0;
      pre.append(code);
      d.append(pre);
      if (lang !== 'text') d.insertAdjacentHTML('beforeend', '<button class="copiar" type="button">Copiar</button>');
    });

    const intro = [];
    while (caja.firstElementChild?.tagName === 'P') { intro.push(caja.firstElementChild.innerHTML); caja.firstElementChild.remove(); }
    const i = temas.indexOf(t);
    const paso = (x, texto) => x ? `<a href="${url(x)}" style="${estilo(x)}">${mini(x)}<span>${texto}<b>${x.nombre}</b></span></a>` : '';
    caja.insertAdjacentHTML('beforeend', `<nav class="seguir" aria-label="Otros documentos">${paso(temas[i - 1], 'Anterior')}${paso(temas[i + 1] ?? temas[0], temas[i + 1] ? 'Siguiente' : 'Volver al primero')}</nav>`);

    const rel = porId[t.rel];
    principal.innerHTML = `<header class="cabeza"><div><h1 tabindex="-1">${t.nombre}</h1>
        <p>${intro.join('</p><p>')}</p>${rel ? `<p>Relacionado: <a href="${url(rel)}">${rel.nombre}</a></p>` : ''}</div>
        <figure><img src="${logo(t)}" alt="Logotipo de ${t.nombre}"></figure></header>
      <div class="cuerpo"><nav class="lateral" aria-label="Secciones de ${t.nombre}">
        ${t.secciones.map((s) => `<a href="${url(t, s.id)}" data-sec="${s.id}">${esc(s.titulo)}</a>${s.sub.length ? `<div class="sub" data-de="${s.id}"><div>${s.sub.map((x) => `<a href="${url(t, x.id)}" data-sec="${x.id}">${esc(x.titulo)}</a>`).join('')}</div></div>` : ''}`).join('')}
      </nav></div>`;
    $('.cuerpo').append(caja);
  }

  let vista = null, titulares = [];
  function pintar(t) {
    vista = t?.id ?? 'inicio';
    raiz.style.setProperty('--color', t?.color ?? '#1b2130');
    raiz.style.setProperty('--sobre', t?.texto ?? '#fff');
    raiz.style.setProperty('--enlace', t?.enlace ?? '#1b2130');
    t ? documento(t) : portada();
    titulares = $$('article h2, article h3');
  }
  function situar(sec, suave) {
    const el = sec && document.getElementById(sec);
    if (el) el.scrollIntoView({ behavior: suave && !movil.matches ? 'smooth' : 'instant' });
    else scrollTo({ top: 0, behavior: 'instant' });
    seguir();
  }
  async function navegar(primera) {
    if (location.hash && !location.hash.startsWith('#/')) return;     // enlace "Ir al contenido"
    cerrarMenus();
    alternarCajon(false);
    const { tema: t, sec } = ruta();
    if (!primera && vista === (t?.id ?? 'inicio')) return situar(sec, true);
    const cambio = () => { pintar(t); situar(sec); };
    if (!primera && document.startViewTransition && !movil.matches) {
      const origen = $(`.ficha[data-id="${t?.id}"] img`);             // el logo viaja de la ficha a la cabecera
      if (origen) origen.style.viewTransitionName = 'logo';
      await document.startViewTransition(cambio).updateCallbackDone.catch(console.error);
    } else cambio();
    if (!primera) $('h1')?.focus({ preventScroll: true });
    if (sec && document.fonts.status !== 'loaded') {                  // las fuentes cambian la altura del texto
      const y = scrollY;
      await document.fonts.ready;
      if (Math.abs(scrollY - y) < 2) situar(sec);
    }
  }

  // ---------- Sección activa y progreso ----------
  let activa = null;
  function seguir() {
    const total = raiz.scrollHeight - innerHeight;
    raiz.style.setProperty('--avance', vista === 'inicio' || total <= 0 ? 0 : Math.min(1, scrollY / total));
    let actual = null;
    for (const h of titulares) { if (h.getBoundingClientRect().top < 130) actual = h; else break; }
    actual ??= titulares[0];
    if (!actual || actual === activa) return;
    activa = actual;
    const lateral = $('.lateral');
    $$('[aria-current]', lateral).forEach((a) => a.removeAttribute('aria-current'));
    $$('.sub', lateral).forEach((s) => s.classList.remove('abierto'));
    const a = $(`[data-sec="${CSS.escape(actual.id)}"]`, lateral);
    if (!a) return;
    a.setAttribute('aria-current', 'location');
    (a.closest('.sub') ?? (a.nextElementSibling?.matches('.sub') ? a.nextElementSibling : null))?.classList.add('abierto');
    const c = lateral.getBoundingClientRect(), r = a.getBoundingClientRect();
    if (r.top < c.top || r.bottom > c.bottom) lateral.scrollTop += r.top - c.top - c.height / 3;
  }
  let pendiente = false;
  addEventListener('scroll', () => {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(() => { pendiente = false; seguir(); });
  }, { passive: true });

  // ---------- Copiar ----------
  principal.addEventListener('click', async (e) => {
    const b = e.target.closest('.copiar');
    if (!b) return;
    try {
      await navigator.clipboard.writeText($('code', b.parentElement).textContent);
      b.textContent = 'Copiado';
      b.classList.add('hecho');
    } catch { b.textContent = 'No se ha podido copiar'; }
    setTimeout(() => { b.textContent = 'Copiar'; b.classList.remove('hecho'); }, 1600);
  });

  // Repetir el clic en la sección actual también desplaza
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#/"]');
    if (a && a.getAttribute('href') === decodeURIComponent(location.hash)) { e.preventDefault(); navegar(); }
  });

  // ---------- Buscador ----------
  const dialogo = $('.buscador'), entrada = $('.buscador input'), lista = $('.resultados');
  const indice = temas.flatMap((t) => t.secciones.flatMap((s) => [s, ...s.sub]).map((s) => ({
    t, s, titulo: plano(`${t.nombre} ${s.titulo}`), lineas: s.texto.map((x) => [x, plano(x)]),
  })));
  function marcar(texto, palabras) {
    const p = plano(texto);
    if (p.length !== texto.length) return esc(texto);
    const marcas = new Uint8Array(texto.length);
    for (const w of palabras) for (let i = p.indexOf(w); i >= 0; i = p.indexOf(w, i + 1)) marcas.fill(1, i, i + w.length);
    let html = '';
    for (let i = 0; i < texto.length;) {
      let j = i;
      while (j < texto.length && marcas[j] === marcas[i]) j++;
      html += marcas[i] ? `<mark>${esc(texto.slice(i, j))}</mark>` : esc(texto.slice(i, j));
      i = j;
    }
    return html;
  }
  function buscar() {
    const palabras = plano(entrada.value).split(/\s+/).filter(Boolean);
    if (!palabras.length) { lista.innerHTML = '<p>Prueba con "rebase", "HashMap" o "permisos".</p>'; return; }
    const res = [];
    for (const x of indice) {
      const enTitulo = palabras.every((w) => x.titulo.includes(w));
      const linea = x.lineas.find(([, p]) => palabras.every((w) => p.includes(w)))
        ?? x.lineas.find(([, p]) => palabras.every((w) => p.includes(w) || x.titulo.includes(w)));
      if (enTitulo || linea) res.push({ ...x, linea, puntos: (enTitulo ? 2 : 0) + (linea ? 1 : 0) });
    }
    res.sort((a, b) => b.puntos - a.puntos);
    lista.innerHTML = res.slice(0, 30).map((x, i) => {
      const texto = (x.linea ?? x.lineas[0])?.[0] ?? '';
      const ini = Math.max(0, plano(texto).indexOf(palabras[0]) - 50);
      return `<a href="${url(x.t, x.s.id)}" style="${estilo(x.t)}" class="${i ? '' : 'elegido'}">${mini(x.t)}<span><b>${marcar(x.t.nombre + ': ' + x.s.titulo, palabras)}</b><small>${marcar(texto.slice(ini, ini + 130), palabras)}</small></span></a>`;
    }).join('') || '<p>No hay resultados. Prueba con otra palabra o con menos texto.</p>';
  }
  function abrirBuscador() {
    if (dialogo.open) return;
    cerrarMenus();
    entrada.value = '';
    buscar();
    dialogo.showModal();
    entrada.focus();
  }
  $('.buscar').addEventListener('click', abrirBuscador);
  entrada.addEventListener('input', buscar);
  dialogo.addEventListener('click', (e) => { if (e.target === dialogo || e.target.closest('a')) dialogo.close(); });
  dialogo.addEventListener('keydown', (e) => {
    const filas = $$('a', lista);
    const i = filas.findIndex((a) => a.classList.contains('elegido'));
    if (e.key === 'Enter' && e.target === entrada) { e.preventDefault(); filas[i]?.click(); }
    if (!filas.length || !['ArrowDown', 'ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    const n = (i + (e.key === 'ArrowDown' ? 1 : -1) + filas.length) % filas.length;
    filas[i]?.classList.remove('elegido');
    filas[n].classList.add('elegido');
    filas[n].scrollIntoView({ block: 'nearest' });
  });
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); abrirBuscador(); }
  });

  addEventListener('hashchange', () => navegar());
  navegar(true);
})();
