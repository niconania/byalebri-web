// Prototipo de byalebri.com: cabecera y pie comunes, la portada con su video
// (o su diseño de bloques en pantallas angostas), el color por área, los números
// que cuentan al aparecer, la grilla de proyectos con filtros, las fichas de
// proyecto (con sus plantillas, carruseles, visor y publicaciones de Instagram)
// y el formulario de contacto (que no envía).
(function () {
  // Idioma (24 dic): ?lang=en o ?lang=es lo elige y queda guardado; si no, el último
  // elegido (español por defecto). En inglés, el contenido de datos-en.js se funde
  // con el de datos.js y la interfaz sale de interfaz-en.js.
  const leer = () => { try { return localStorage.getItem('alebri-idioma'); } catch (e) { return null; } };
  const pedido = new URLSearchParams(location.search).get('lang');
  if (pedido === 'en' || pedido === 'es') { try { localStorage.setItem('alebri-idioma', pedido); } catch (e) { /* sin almacenamiento */ } }
  const idioma = (pedido === 'en' || pedido === 'es') ? pedido : (leer() === 'en' ? 'en' : 'es');
  const INTERFAZ = idioma === 'en' ? (window.ALEBRI_INTERFAZ_EN || {}) : null;
  const t = (es, vars = {}) => String((INTERFAZ && INTERFAZ.ui && INTERFAZ.ui[es]) || es).replace(/\{(\w+)\}/g, (_, k) => (k in vars ? vars[k] : `{${k}}`));
  const tx = t; // donde "t" es otra cosa (un botón de ficha)
  const slug = (x) => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  // Funde la traducción con el original: objetos clave por clave; "proyectos" y
  // "pestanas" por id (vienen como objetos con el id de clave); las listas de
  // textos se reemplazan enteras; las demás listas, elemento por elemento.
  const esObjeto = (x) => x && typeof x === 'object' && !Array.isArray(x);
  const fusionar = (base, extra) => {
    if (extra === undefined || extra === null) return base;
    if (Array.isArray(base)) {
      if (esObjeto(extra)) return base.map((b) => (esObjeto(b) && b.id && extra[b.id] ? fusionar(b, extra[b.id]) : b));
      if (!Array.isArray(extra)) return base;
      if (base.every((b) => !esObjeto(b))) return extra.slice();
      return base.map((b, i) => (i < extra.length ? fusionar(b, extra[i]) : b));
    }
    if (esObjeto(base)) {
      if (!esObjeto(extra)) return base;
      const r = { ...base };
      Object.keys(extra).forEach((k) => {
        if (k in base) r[k] = fusionar(base[k], extra[k]);
        else if (!esObjeto(extra[k])) r[k] = extra[k];
      });
      return r;
    }
    return typeof extra === typeof base || base === undefined ? extra : base;
  };
  // Los botones que salen de un título (las secciones de Quemadito) guardan su id
  // en español, para que el enlace a un botón sirva en los dos idiomas.
  (window.ALEBRI.proyectos || []).forEach((x) => (x.bloques || []).forEach((b) => { if (b.titulo && !b.id) b.id = slug(b.titulo); }));
  const D = idioma === 'en' && window.ALEBRI_EN && window.ALEBRI_EN.contenido ? fusionar(window.ALEBRI, window.ALEBRI_EN.contenido) : window.ALEBRI;
  const pagina = document.body.dataset.pagina;
  const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (sel, raiz = document) => raiz.querySelector(sel);
  const $$ = (sel, raiz = document) => [...raiz.querySelectorAll(sel)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[x]));
  const img = (ruta) => 'img/' + ruta;
  const plural = (n, uno, varios) => `${n} ${n === 1 ? t(uno) : t(varios)}`;
  const ICONOS = {
    flecha: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    atras: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    externo: '<path d="M7 17 17 7M8 7h9v9"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    cerrar: '<path d="M6 6l12 12M18 6 6 18"/>',
    play: '<path d="M8 5.5v13l10.5-6.5z"/>',
    premio: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 3.5-2 3.5 2-1.5-7"/>',
    candado: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/>',
    repetir: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/>',
    abajo: '<path d="m6 9 6 6 6-6"/>',
    trofeo: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5.5a2.5 2.5 0 0 0 2.5 4M16 6h2.5a2.5 2.5 0 0 1-2.5 4M12 13v4M8.5 20h7M10 17h4"/>',
    pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  };
  const icono = (nombre) => `<svg class="icono" viewBox="0 0 24 24" aria-hidden="true">${ICONOS[nombre]}</svg>`;

  // Un proyecto sale en su área principal y en las que tenga en "tambien".
  const areasDe = (p) => [p.area, ...(p.tambien || [])];
  const esDe = (p, area) => areasDe(p).includes(area);
  // Y en las divisiones de su área que diga "sub" (identidad, lyric, colaboraciones…).
  const subsDe = (p) => [].concat(p.sub || []);
  const redes = (lista) => lista.filter((r) => r.url);
  const previa = new URLSearchParams(location.search).has('previa');
  // Un texto con párrafos (separados por una línea en blanco: "\n\n").
  const parrafos = (t, clase = 'ficha-texto') => String(t || '').split(/\n{2,}/).map((x) => `<p class="${clase}">${esc(x)}</p>`).join('');

  function traducirPagina() {
    document.documentElement.lang = idioma;
    if (!INTERFAZ) { document.documentElement.classList.remove('trad-pendiente'); return; }
    const P = INTERFAZ.pagina || {};
    $$('[data-i18n]').forEach((el) => { if (P[el.dataset.i18n]) el.innerHTML = P[el.dataset.i18n]; });
    [['i18nAria', 'aria-label'], ['i18nAlt', 'alt'], ['i18nPlaceholder', 'placeholder']].forEach(([dato, atributo]) => {
      $$(`[data-${dato.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase())}]`).forEach((el) => { const v = P[el.dataset[dato]]; if (v) el.setAttribute(atributo, v); });
    });
    if (pagina === 'inicio') {
      if (P.titulo) document.title = P.titulo;
      if (P.descripcion) $('meta[name="description"]')?.setAttribute('content', P.descripcion);
    }
    document.documentElement.classList.remove('trad-pendiente');
  }
  // El botón ES · EN: guarda el idioma y vuelve a abrir la misma página en ese idioma.
  const irAIdioma = (nuevo) => {
    try { localStorage.setItem('alebri-idioma', nuevo); } catch (e) { /* sin almacenamiento */ }
    const url = new URL(location.href);
    url.searchParams.set('lang', nuevo);
    // En la portada, si bajaste sin usar el menú, vuelve a la sección en la que estabas.
    if (pagina === 'inicio' && !url.hash && scrollY > 200) {
      const actual = $$('main section[id]').filter((s) => s.getBoundingClientRect().top <= innerHeight / 3).pop();
      if (actual) url.hash = actual.id;
    }
    location.href = url.href;
  };
  // En inglés, cada enlace interno lleva ?lang=en al usarlo: así sigue en inglés aunque
  // el navegador no deje guardar el idioma (Safari con las cookies bloqueadas).
  if (idioma === 'en') {
    ['click', 'auxclick', 'contextmenu'].forEach((tipo) => document.addEventListener(tipo, (e) => {
      const enlace = e.target.closest?.('a[href^="proyecto.html"], a[href^="index.html"]');
      if (!enlace) return;
      const u = new URL(enlace.href);
      u.searchParams.set('lang', 'en');
      enlace.href = u.href;
    }, true));
  }

  /* ── Estructura común ── */
  function montarEstructura() {
    traducirPagina();
    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-cerrar]')) e.target.closest('dialog').close();
      if (e.target.tagName === 'DIALOG') e.target.close(); // toque en el fondo
    });
    if (previa) {
      document.body.classList.add('previa');
      document.head.insertAdjacentHTML('beforeend', '<base target="_top" />');
      // Escape dentro de la vista previa cierra su pop-up de Reconocimientos (si no
      // hay otro abierto adentro, como el visor).
      addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !document.querySelector('dialog[open]')) parent.document.querySelector('#modal-premio')?.close();
      });
      return;
    }
    const enInicio = pagina === 'inicio';
    const ancla = (id) => (enInicio ? '' : 'index.html') + '#' + id;
    document.body.insertAdjacentHTML('afterbegin',
      `<div class="aviso"><strong>${t('Prototipo para Alejandra')}</strong> · ${t('El contacto todavía no envía nada.')}</div>`
      + `<header class="cabecera${enInicio ? ' cabecera--integrada' : ''}"><div class="caja">`
      +   `<a class="logo" href="${enInicio ? '#' : 'index.html'}" aria-label="${t('alebri, inicio')}"><img src="img/marca/firma-cc-negra.svg" alt="alejandra briceño ch · creative communication" width="81" height="46" /></a>`
      +   '<nav class="menu" id="menu">'
      +     `<a href="${ancla('sobre-mi')}">${t('Sobre mí')}</a><a href="${ancla('areas')}">${t('Áreas')}</a><a href="${ancla('proyectos')}">${t('Proyectos')}</a><a href="${ancla('experiencia')}">${t('Experiencia')}</a><a class="menu-hablemos" href="${ancla('contacto')}">${t('Hablemos')}</a>`
      +   '</nav>'
      +   `<a class="boton boton--acento boton--chico" href="${ancla('contacto')}">${t('Hablemos')}</a>`
      +   `<div class="idioma" role="group" aria-label="${t('Idioma')}">${['es', 'en'].map((x) => `<button type="button" data-idioma="${x}" aria-pressed="${x === idioma}" lang="${x}">${x.toUpperCase()}</button>`).join('')}</div>`
      +   `<button class="menu-movil" type="button" aria-controls="menu" aria-expanded="false" aria-label="${t('Abrir menú')}">${icono('menu')}</button>`
      + '</div></header>');
    document.body.insertAdjacentHTML('beforeend',
      '<footer class="pie"><div class="caja">'
      + '<img src="img/marca/firma-cc-blanca.svg" alt="alebri" width="113" height="64" />'
      + '<nav class="pie-enlaces">' + redes(D.redes).map((r) => `<a href="${r.url}" target="_blank" rel="noopener">${esc(r.nombre)}</a>`).join('') + '<span>hola@byalebri.com</span></nav>'
      + '<div><div class="pie-colores"><span style="background:var(--azul)"></span><span style="background:var(--amarillo)"></span><span style="background:var(--rosado)"></span></div><p>© 2026 Alejandra Briceño Ch</p></div>'
      + '</div></footer>');

    const boton = $('.menu-movil');
    const menu = $('#menu');
    boton.addEventListener('click', () => boton.setAttribute('aria-expanded', String(menu.classList.toggle('abierto'))));
    // En la portada la cabecera va integrada sobre lo blanco, sin línea que la
    // separe; al bajar se vuelve una barra con fondo para seguir a mano.
    if (enInicio) {
      const cabecera = $('.cabecera');
      const mirar = () => cabecera.classList.toggle('cabecera--solida', scrollY > 12);
      addEventListener('scroll', mirar, { passive: true });
      mirar();
    }
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) { menu.classList.remove('abierto'); boton.setAttribute('aria-expanded', 'false'); } });
    $('.idioma').addEventListener('click', (e) => {
      const b = e.target.closest('[data-idioma]');
      if (b && b.dataset.idioma !== idioma) irAIdioma(b.dataset.idioma);
    });
  }

  // Cada área tiene su color: elegirla pinta la web entera.
  function ponerArea(id) {
    document.body.dataset.area = id;
    $$('.franja').forEach((a) => a.classList.toggle('activa', a.dataset.area === id));
  }

  function revelar() {
    const io = new IntersectionObserver((entradas) => entradas.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
    }), { threshold: 0.12 });
    $$('[data-revelar]:not(.visible)').forEach((el) => io.observe(el));
  }

  // Los "numeritos": cuentan desde cero cuando aparecen en pantalla.
  function contadores() {
    const animar = (el) => {
      const fin = Number(el.dataset.contar);
      const prefijo = el.dataset.prefijo || '';
      if (reducido) { el.textContent = prefijo + fin; return; }
      const inicio = performance.now();
      const duracion = 1500 + fin * 25;
      const paso = (t) => {
        const k = Math.min(1, (t - inicio) / duracion);
        el.textContent = prefijo + Math.round(fin * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(paso);
      };
      requestAnimationFrame(paso);
    };
    const io = new IntersectionObserver((entradas) => entradas.forEach((en) => {
      if (en.isIntersecting) { animar(en.target); io.unobserve(en.target); }
    }), { threshold: 0.5 });
    $$('[data-contar]').forEach((el) => io.observe(el));
  }

  /* ── Inicio ── */
  function iniciarInicio() {
    const hashArea = D.areas[location.hash.slice(1)] ? location.hash.slice(1) : null;
    let filtro = hashArea || 'todo';
    let sub = null;

    // 22 dic: las marcas se cuentan solas (las de D.marcas) y sus logos van a la
    // izquierda de los números. Cada logo es una silueta que se pinta con CSS (mask).
    const cifra = (n) => `<div><strong data-contar="${n.marcas ? D.marcas.length : n.valor}" data-prefijo="${n.prefijo || ''}">0</strong><span>${esc(n.texto)}</span></div>`;
    const numero = (n, i) => `<div class="numero${n.marcas ? ' numero--marcas' : ''}" data-revelar style="--i:${i}">${cifra(n)}</div>`;
    $('#numero-marcas').innerHTML = D.numeros.filter((n) => n.marcas).map(numero).join('');
    $('#numeros').innerHTML = D.numeros.filter((n) => !n.marcas).map(numero).join('');
    // Abierta como archivo (file://), el navegador no deja usar las imágenes como
    // máscara: ahí van como <img> normales (ya son siluetas oscuras), sin el color al pasar el mouse.
    const comoArchivo = location.protocol === 'file:';
    $('#marcas-logos').innerHTML = D.marcas.map((m, i) => {
      if (m.logo === false) return `<li class="marca-logo marca-logo--texto" data-revelar style="--i:${i}">${esc(m.nombre)}</li>`;
      if (comoArchivo) return `<li class="marca-logo marca-logo--img" data-revelar style="--i:${i}"><img src="${img('marcas/' + m.id + '.png')}" alt="${esc(m.nombre)}" /></li>`;
      return `<li class="marca-logo" data-revelar style="--i:${i};--logo:url('${new URL(img('marcas/' + m.id + '.png'), location.href).href}')${m.escala ? ';--escala:' + m.escala : ''}"><span role="img" aria-label="${esc(m.nombre)}"></span></li>`;
    }).join('');
    // 22 dic: "Ilustración con la UMA" no sale en la grilla (ya está en Arte e ilustración).
    const visibles = D.proyectos.filter((p) => !p.oculto);

    // Sobre mí: programas e idiomas se despliegan con su flechita (4 dic).
    $('#lista-habilidades').innerHTML = D.habilidades.map((h) => `<li>${esc(h)}</li>`).join('');
    $('#cuenta-habilidades').textContent = D.habilidades.length;
    $('#lista-idiomas').innerHTML = D.idiomas.map((x) => `<li>${esc(x.nombre)} <span>${esc(x.nivel)}</span></li>`).join('');
    $('#cuenta-idiomas').textContent = D.idiomas.length;
    ['#desplegar-programas', '#desplegar-idiomas'].forEach((s) => $(s).insertAdjacentHTML('beforeend', icono('abajo')));

    $('#lista-areas').innerHTML = Object.entries(D.areas).map(([id, a], i) => {
      const suyos = visibles.filter((p) => esDe(p, id));
      // Primero las fotos de los proyectos que son de esa área, luego los compartidos.
      const fotos = [...suyos.filter((p) => p.area === id), ...suyos.filter((p) => p.area !== id)].filter((p) => p.portada && !p.privado).slice(0, 3);
      return `<button class="area c-${id}" type="button" data-ir-area="${id}" data-revelar style="--i:${i}">`
        + `<h3>${a.nombre}</h3><p>${esc(a.texto)}</p>`
        + `<span class="area-fotos">${fotos.map((p) => `<img src="${img(p.portada)}" alt="" loading="lazy" />`).join('')}</span>`
        + `<span class="area-cuenta">${plural(suyos.length, 'proyecto', 'proyectos')} ${icono('flecha')}</span></button>`;
    }).join('');

    const etiquetas = [['todo', t('Todo')], ...Object.entries(D.areas).map(([id, a]) => [id, a.nombre])];
    function pintarFiltros() {
      $('#filtros').innerHTML = etiquetas.map(([id, nombre]) => `<button class="filtro c-${id}" type="button" data-filtro="${id}" aria-pressed="${filtro === id}">${nombre}</button>`).join('');
      // Cada área tiene sus divisiones (las "ventanitas"), con cuántos proyectos hay.
      const sf = $('#subfiltros');
      sf.hidden = filtro === 'todo';
      if (filtro === 'todo') return;
      const delArea = visibles.filter((p) => esDe(p, filtro));
      sf.setAttribute('aria-label', t('Filtrar {x}', { x: D.areas[filtro].nombre.toLowerCase() }));
      sf.innerHTML = [['', t('Todo {x}', { x: D.areas[filtro].nombre.toLowerCase() })], ...Object.entries(D.subareas[filtro])].map(([id, nombre]) => {
        const n = id ? delArea.filter((p) => subsDe(p).includes(id)).length : delArea.length;
        return `<button class="filtro c-${filtro}${n ? '' : ' filtro--vacio'}" type="button" data-sub="${id}" aria-pressed="${(sub || '') === id}">${nombre} <small>${n}</small></button>`;
      }).join('');
    }
    function tarjeta(p, i) {
      const clases = ['proyecto', 'c-' + p.area];
      if (p.vertical) clases.push('proyecto--vertical');
      if (p.privado) clases.push('proyecto--privado');
      else if (!p.portada) clases.push('proyecto--pendiente');
      let media;
      if (p.privado) media = `<span class="candado">${icono('candado')}</span><span class="marca-colab">${esc(p.titulo)}</span><span class="pendiente">${t('Proyecto privado · con clave')}</span>`;
      // "encuadre" centra lo importante de una portada vertical (11 dic: the 1, Golden…).
      else if (p.portada) media = `<img src="${img(p.portada)}" alt="" loading="lazy"${p.encuadre ? ` style="object-position:${p.encuadre}"` : ''} />`;
      else media = `<span class="marca-colab">${esc(p.titulo)}</span><span class="pendiente">${esc(p.pendiente || p.marca)}</span>`;
      const chips = areasDe(p).map((a) => `<span class="proyecto-etiqueta c-${a}">${D.areas[a].nombre}</span>`).join('');
      return `<a class="${clases.join(' ')}" href="proyecto.html?p=${p.id}" style="animation-delay:${Math.min(i, 8) * 50}ms">`
        + `<div class="proyecto-img"><span class="proyecto-etiquetas">${chips}</span>`
        + (p.premio ? `<span class="proyecto-premio">★ ${esc(p.premio.split(' · ')[0])}</span>` : p.estreno ? `<span class="proyecto-premio proyecto-premio--estreno">${esc(p.estreno)}</span>` : '') + media + '</div>'
        + `<div><h3>${esc(p.tituloCorto || p.titulo)}</h3><span class="proyecto-meta">${esc(p.tipo)}${p.anio ? ' · ' + p.anio : ''}</span></div></a>`;
    }
    // 13 dic: en orden alfabético, por el nombre que se ve en la tarjeta.
    const nombreTarjeta = (p) => p.tituloCorto || p.titulo;
    const ordenar = (lista) => [...lista].sort((a, b) => nombreTarjeta(a).localeCompare(nombreTarjeta(b), idioma, { sensitivity: 'base' }));
    function pintarProyectos() {
      const lista = ordenar(visibles.filter((p) => (filtro === 'todo' || esDe(p, filtro)) && (!sub || subsDe(p).includes(sub))));
      const nombreSub = sub ? ' · ' + D.subareas[filtro][sub] : '';
      $('#lista-proyectos').innerHTML = lista.length
        ? lista.map((p, i) => tarjeta(p, i)).join('')
        : `<p class="proyectos-vacio">${t('Todavía no hay proyectos en {x}. Se suman cuando me pases el material.', { x: esc(D.subareas[filtro][sub]) })}</p>`;
      $('#titulo-proyectos').innerHTML = filtro === 'todo'
        ? t('Todo lo que he hecho, <em>por áreas.</em>')
        : `${D.areas[filtro].nombre}${esc(nombreSub)}: <em>${plural(lista.length, 'proyecto', 'proyectos')}.</em>`;
    }
    function elegir(id, irAProyectos) {
      filtro = id;
      sub = null;
      ponerArea(id);
      pintarFiltros();
      pintarProyectos();
      history.replaceState(null, '', id === 'todo' ? location.pathname + location.search : '#' + id);
      if (irAProyectos) $('#proyectos').scrollIntoView({ behavior: reducido ? 'auto' : 'smooth' });
    }

    document.addEventListener('click', (e) => {
      const f = e.target.closest('[data-filtro]');
      if (f) elegir(f.dataset.filtro, false);
      const s = e.target.closest('[data-sub]');
      if (s) { sub = s.dataset.sub || null; pintarFiltros(); pintarProyectos(); }
      const a = e.target.closest('[data-ir-area]');
      if (a) { e.preventDefault(); elegir(a.dataset.irArea, true); }
    });

    // Experiencia: línea de tiempo de izquierda a derecha, como en LinkedIn pero
    // horizontal; en Debar se ven sus tres cargos seguidos.
    $('#lista-experiencia').innerHTML = D.experiencia.map((x, i) => `<li class="hito" data-revelar style="--i:${i}">`
      + `<span class="hito-punto" aria-hidden="true"></span><span class="fechas">${esc(x.fechas)}</span>`
      + `<strong>${esc(x.lugar)}</strong>`
      + `<ol class="roles${x.roles.length > 1 ? ' roles--varios' : ''}">${x.roles.map((r) => `<li>${esc(r)}</li>`).join('')}</ol>`
      + '</li>').join('');
    $('#lista-personales').innerHTML = D.proyectosPersonales.map((x) => `<li><a href="proyecto.html?p=${x.proyecto}">`
      + `<strong>${esc(x.nombre)}</strong><span>${esc(x.rol)} · ${esc(x.fechas)}</span>${icono('flecha')}</a></li>`).join('');
    // Reconocimientos: sus fotos van pasando solas, como un carrusel (22 dic), salvo
    // con movimiento reducido; los puntitos de abajo también las cambian.
    const fotosPremios = D.fotosPremios || [];
    $('#premios-foto').innerHTML = fotosPremios.map((f, i) => `<img src="${img(f.img)}" alt="${esc(f.texto)}" loading="lazy"${i ? '' : ' class="activa"'} />`).join('')
      + (fotosPremios.length > 1 ? `<div class="premios-puntos">${fotosPremios.map((f, i) => `<button type="button" data-foto-premio="${i}" aria-label="${t('Foto {n}', { n: i + 1 })}" aria-pressed="${i === 0}"></button>`).join('')}</div>` : '');
    let fotoPremio = 0;
    const verFotoPremio = (i) => {
      fotoPremio = (i + fotosPremios.length) % fotosPremios.length;
      $$('#premios-foto img').forEach((im, j) => im.classList.toggle('activa', j === fotoPremio));
      $$('[data-foto-premio]').forEach((b, j) => b.setAttribute('aria-pressed', String(j === fotoPremio)));
    };
    let pasarPremios = null;
    if (fotosPremios.length > 1) {
      if (!reducido) pasarPremios = setInterval(() => verFotoPremio(fotoPremio + 1), 4500);
      document.addEventListener('click', (e) => {
        const b = e.target.closest('[data-foto-premio]');
        if (!b) return;
        clearInterval(pasarPremios);
        verFotoPremio(Number(b.dataset.fotoPremio));
      });
    }
    // Reconocimientos: el premio grande y abajo, en gris, dónde.
    const premioAdentro = (p) => `<span class="premio-icono">${icono('premio')}</span><div><strong>${esc(p.titulo)}</strong><span>${esc(p.lugar)}</span></div>`;
    $('#lista-premios').innerHTML = D.premios.map((p, i) => (p.abre
      ? `<li class="premio premio--abre c-${p.area}" data-revelar style="--i:${i}"><button type="button" data-premio="${i}" aria-haspopup="dialog">${premioAdentro(p)}<span class="premio-ver">${t('Ver')} ${icono('externo')}</span></button></li>`
      : `<li class="premio c-${p.area}" data-revelar style="--i:${i}">${premioAdentro(p)}</li>`)).join('');
    // El pop-up: sus imágenes en grande, o la ficha del proyecto en pequeño con
    // "Ver proyecto completo" debajo.
    const abrirPremio = (premio) => {
      let d = $('#modal-premio');
      if (!d) {
        document.body.insertAdjacentHTML('beforeend', '<dialog class="modal modal--premio" id="modal-premio"></dialog>');
        d = $('#modal-premio');
        d.addEventListener('close', () => { d.innerHTML = ''; });
      }
      const a = premio.abre;
      const [idProyecto, boton] = (a.proyecto || '').split('#');
      const enlace = a.proyecto ? `proyecto.html?p=${idProyecto}${boton ? '#' + boton : ''}` : '';
      d.setAttribute('aria-label', premio.titulo);
      d.innerHTML = `<button class="cerrar" type="button" data-cerrar aria-label="${t('Cerrar')}">${icono('cerrar')}</button>`
        + `<div class="modal-premio-cabeza"><strong>${esc(premio.titulo)}</strong><span>${esc(premio.lugar)}</span></div>`
        // 24 dic: "esquina" (el certificado del Shortlist) va chiquito, abajo al lado de la imagen grande.
        + (a.imagenes ? `<div class="modal-premio-imagenes${a.esquina ? ' modal-premio-imagenes--esquina' : ''}">${a.imagenes.map((ruta) => `<img src="${img(ruta)}" alt="${esc(premio.titulo)}" />`).join('')}`
          + (a.esquina ? `<img class="modal-premio-esquina" src="${img(a.esquina)}" alt="${esc(premio.titulo)}" />` : '') + '</div>' : '')
        + (a.proyecto ? `<iframe class="modal-premio-previa" src="proyecto.html?p=${idProyecto}&previa=1${idioma === 'en' ? '&lang=en' : ''}${boton ? '#' + boton : ''}" title="${t('Vista previa: {x}', { x: esc(premio.titulo) })}"></iframe>`
          + `<a class="boton boton--acento" href="${enlace}">${t('Ver proyecto completo')} ${icono('flecha')}</a>` : '');
      d.showModal();
    };
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-premio]');
      if (b) abrirPremio(D.premios[Number(b.dataset.premio)]);
    });
    $('#lista-redes').innerHTML = D.redes.map((r) => (r.url
      ? `<li><a href="${r.url}" target="_blank" rel="noopener"><strong>${esc(r.nombre)}</strong><span>${esc(r.usuario)} ↗</span></a></li>`
      : `<li><span class="red-pendiente"><strong>${esc(r.nombre)}</strong><span>${esc(r.usuario)}</span></span></li>`)).join('');

    iniciarPortada(() => filtro);
    iniciarContacto();
    ponerArea(filtro);
    pintarFiltros();
    pintarProyectos();
    contadores();
    revelar();
    // Al volver de una ficha (index.html#cine) se llega directo a sus proyectos.
    if (hashArea) requestAnimationFrame(() => $('#proyectos').scrollIntoView({ behavior: 'auto' }));
    addEventListener('hashchange', () => { const h = location.hash.slice(1); if (D.areas[h]) elegir(h, true); });
  }

  /* ── Portada: su video, o su diseño de bloques dibujado ── */
  // Cada palabra llega como un rodillo de tragamonedas.
  const LETRAS = 'abcdefhiklmnorstuvwxzñ'; // sin letras con descendente, que asomarían en la ventana
  function rodillo(el, demora, vueltas, duracion) {
    const palabra = el.dataset.palabra || el.textContent.trim();
    el.dataset.palabra = palabra;
    el.innerHTML = [...palabra].map((letra, i) => {
      // Las letras con descendente (la g de design) no ruedan: la ventana les cortaría la cola.
      if (/[gjpqy]/.test(letra)) return `<span class="letra-sola" style="--d:${demora + i * 45}ms;--dur:${duracion}ms">${letra}</span>`;
      const tira = Array.from({ length: vueltas }, () => LETRAS[(Math.random() * LETRAS.length) | 0]).concat(letra);
      return `<span class="letra"><span class="letra-final">${letra}</span>`
        + `<span class="tira" style="--n:${vueltas};--d:${demora + i * 45}ms;--dur:${duracion}ms">${tira.map((x) => `<span>${x}</span>`).join('')}</span></span>`;
    }).join('');
  }

  function iniciarPortada(filtroActual) {
    const P = idioma === 'en' && D.portada.videoEn ? { ...D.portada, video: D.portada.videoEn, poster: D.portada.posterEn || D.portada.poster } : D.portada;
    const escenario = $('#escenario');
    const lienzo = $('#lienzo');
    const AREAS = ['diseno', 'animacion', 'cine', 'contenido'];
    const NOMBRES = Object.fromEntries(AREAS.map((a) => [a, D.areas[a].nombre.toLowerCase()]));
    // Misma media query que en estilos.css: pantallas angostas usan la versión vertical.
    const angosta = matchMedia('(max-aspect-ratio: 3/4)');

    // Variables de posición para las dos versiones; el CSS elige cuál usar.
    // La palabra se mide desde la esquina del bloque; con 'der' se alinea por la derecha.
    const vars = (area) => ['horizontal', 'vertical'].map((o) => {
      const { franja: [x, y, w, h], texto: [tx, ty, alinear] } = P[o][area];
      const k = o[0];
      return `--${k}x:${x}%;--${k}y:${y}%;--${k}w:${w}%;--${k}h:${h}%;--${k}tx:${((tx - x) / w) * 100}%;--${k}ty:${((ty - y) / h) * 100}%;--${k}ta:${alinear === 'der' ? '-100%' : '0%'}`;
    }).join(';');
    const derecha = (area) => P.horizontal[area].texto[2] === 'der' ? ' franja--der' : '';

    // Primero la columna amarilla, encima la franja (azul, rosado) y el negro con su firma.
    lienzo.insertAdjacentHTML('afterbegin', '<div class="mezcla" aria-hidden="true">'
      + ['animacion', 'diseno', 'cine'].map((a) => `<span class="mezcla-franja mezcla--${a}" style="${vars(a)}"></span>`).join('')
      + `<span class="mezcla-franja mezcla--contenido" style="${vars('contenido')}"><img src="img/marca/firma-cc-blanca.svg" alt="" /></span>`
      + '</div>');
    $('#franjas').innerHTML = AREAS.map((a) => `<a class="franja franja--${a}${derecha(a)}" href="#proyectos" data-ir-area="${a}" data-area="${a}" aria-label="${D.areas[a].nombre}" style="${vars(a)}">`
      + `<span class="franja-texto"><span class="franja-palabra" aria-hidden="true">${NOMBRES[a]}</span></span></a>`).join('');
    // Su frase va en lo blanco, donde ella la puso.
    const [hx, hy, hw] = P.horizontal.titular;
    const [vx, vy, vw] = P.vertical.titular;
    $('#titular').style.cssText = `--hx:${hx}%;--hy:${hy}%;--hw:${hw}%;--vx:${vx}%;--vy:${vy}%;--vw:${vw}%`;
    const palabras = $$('.franja-palabra');

    // Pasar por una franja adelanta su color en toda la web.
    $$('.franja').forEach((f) => {
      f.addEventListener('mouseenter', () => { escenario.dataset.encima = f.dataset.area; ponerArea(f.dataset.area); });
      f.addEventListener('mouseleave', () => { delete escenario.dataset.encima; ponerArea(filtroActual()); });
    });

    // Con su video: se reproduce una vez y se queda en el último cuadro, que
    // es donde están los bloques. Las palabras aparecen cuando termina. Si no hay
    // video para la orientación de la pantalla (hoy, la vertical), se dibuja.
    let video = null;
    let fallo = false; // si el navegador no puede con el video, se dibuja
    const orientacion = () => (angosta.matches ? 'vertical' : 'horizontal');
    const conVideo = () => Boolean(video && !fallo && P.video[orientacion()]);
    if (P.video.horizontal || P.video.vertical) {
      video = document.createElement('video');
      video.muted = true;
      video.playsInline = true;
      video.preload = 'auto';
      video.setAttribute('aria-hidden', 'true');
      lienzo.prepend(video);
      video.addEventListener('ended', () => escenario.classList.add('lista'));
      video.addEventListener('error', () => { fallo = true; cargarVideo(); entrar(); });
    }
    // Si no se reproduce (movimiento reducido o el navegador no lo deja), se ve
    // su póster, que es el mismo último cuadro, con las palabras encima.
    const alFinal = () => escenario.classList.add('lista');
    const cargarVideo = () => {
      escenario.classList.toggle('con-video', conVideo());
      if (!conVideo()) { video?.pause(); return; }
      const ruta = P.video[orientacion()];
      if (video.getAttribute('src') !== ruta) {
        video.poster = P.poster[orientacion()] || '';
        video.src = ruta;
      }
    };

    const tiempos = [];
    function entrar() {
      tiempos.forEach(clearTimeout);
      tiempos.length = 0;
      escenario.classList.remove('anima', 'lista');
      if (conVideo()) {
        if (reducido) { alFinal(); return; }
        video.currentTime = 0;
        video.play().catch(alFinal);
        return;
      }
      // Sin video: entran los bloques, su firma se escribe y llegan las palabras.
      if (reducido) { escenario.classList.add('lista'); return; }
      void escenario.offsetWidth;
      escenario.classList.add('anima');
      palabras.forEach((p, i) => rodillo(p, 0, 8, 800 + i * 120));
      tiempos.push(setTimeout(() => escenario.classList.add('lista'), 1500));
      tiempos.push(setTimeout(() => escenario.classList.remove('anima'), 2900));
    }

    // 11 dic: en pantallas anchas y bajas (como su laptop) el video se recorta
    // arriba y abajo y las palabras de abajo quedaban cortadas. Si una palabra no
    // cabe en lo que se ve, sube dentro de su franja, con el mismo aire debajo.
    const ajustarPalabras = () => {
      const o = orientacion();
      const e = escenario.getBoundingClientRect();
      const l = lienzo.getBoundingClientRect();
      if (!l.height) return;
      const visible = Math.min(1, (e.bottom - l.top) / l.height) * 100; // hasta dónde se ve, en % del lienzo
      $$('.franja').forEach((f) => {
        const { franja: [, y, , h], texto: [, ty] } = P[o][f.dataset.area];
        const alto = ($('.franja-texto', f).getBoundingClientRect().height / l.height) * 100;
        const arriba = Math.min(ty, visible - alto * 1.5);
        f.style.setProperty(`--${o[0]}ty`, `${((arriba - y) / h) * 100}%`);
      });
    };
    new ResizeObserver(ajustarPalabras).observe(escenario);
    document.fonts?.ready.then(ajustarPalabras);

    if (video) {
      cargarVideo();
      angosta.addEventListener('change', () => { cargarVideo(); entrar(); ajustarPalabras(); });
    }
    $('#repetir').innerHTML = icono('repetir');
    $('#repetir').addEventListener('click', entrar);

    // Un clic en el fondo suelta letras de "alebri" en sus colores.
    escenario.addEventListener('pointerdown', (e) => {
      if (reducido || e.target.closest('a, button')) return;
      const b = escenario.getBoundingClientRect();
      const colores = ['var(--azul)', 'var(--amarillo)', 'var(--rosado)', '#111'];
      for (let i = 0; i < 12; i++) {
        const angulo = (i / 12) * Math.PI * 2 + Math.random() * 0.5;
        const distancia = 60 + Math.random() * 90;
        const chispa = document.createElement('span');
        chispa.className = 'chispa';
        chispa.textContent = 'alebri'[i % 6];
        chispa.style.cssText = `left:${e.clientX - b.left}px;top:${e.clientY - b.top}px;color:${colores[i % 4]};`
          + `--dx:${(Math.cos(angulo) * distancia).toFixed(0)}px;--dy:${(Math.sin(angulo) * distancia - 30).toFixed(0)}px;--rot:${((Math.random() - 0.5) * 260).toFixed(0)}deg`;
        escenario.appendChild(chispa);
        setTimeout(() => chispa.remove(), 1000);
      }
    });
    entrar();
  }

  /* ── Contacto (no envía nada: muestra el correo que llegaría) ── */
  function iniciarContacto() {
    const form = $('#form-contacto');
    const opciones = [['identidad', 'Identidad visual', 'diseno'], ['redes', 'Redes sociales', 'diseno'], ['ilustracion', 'Ilustración', 'diseno'], ['animacion', 'Animación', 'animacion'], ['cine', 'Cine', 'cine'], ['contenido', 'Colaboración de contenido', 'contenido'], ['descubrir', 'Todavía no lo sé, pero vamos a descubrirlo', 'todo']]
      .map(([id, nombre, area]) => [id, t(nombre), area]);
    const elegidas = new Set();
    const pintar = () => {
      $('#chips-contacto').innerHTML = opciones.map(([id, nombre, area]) => `<button class="chip c-${area}" type="button" data-tipo="${id}" aria-pressed="${elegidas.has(id)}">${nombre}</button>`).join('');
    };
    const error = (nombre, visible) => {
      $(`[data-error="${nombre}"]`, form).hidden = !visible;
      form.elements[nombre]?.closest('.campo')?.classList.toggle('con-error', visible);
    };
    form.addEventListener('click', (e) => {
      const b = e.target.closest('[data-tipo]');
      if (!b) return;
      elegidas.has(b.dataset.tipo) ? elegidas.delete(b.dataset.tipo) : elegidas.add(b.dataset.tipo);
      error('tipos', false);
      pintar();
    });
    form.addEventListener('input', (e) => { if (e.target.name) error(e.target.name, false); });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = (n) => form.elements[n].value.trim();
      const fallos = [
        ['tipos', elegidas.size === 0],
        ['nombre', !v('nombre')],
        ['correo', !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('correo'))],
        ['mensaje', !v('mensaje')],
      ];
      fallos.forEach(([n, mal]) => error(n, mal));
      if (fallos.some(([, mal]) => mal)) return;
      const tipos = opciones.filter(([id]) => elegidas.has(id)).map(([, nombre]) => nombre).join(', ');
      let modal = $('#modal-correo');
      if (!modal) { document.body.insertAdjacentHTML('beforeend', '<dialog class="modal" id="modal-correo"></dialog>'); modal = $('#modal-correo'); }
      modal.innerHTML = `<button class="cerrar" type="button" data-cerrar aria-label="${t('Cerrar')}">${icono('cerrar')}</button>`
        + `<div class="modal-cuerpo"><h3>${t('Así te llegaría el mensaje')}</h3><p>${t('En la web real, esto entra a tu correo con tu dominio:')}</p>`
        + '<div class="correo"><dl>'
        + `<dt>${t('Para')}</dt><dd>hola@byalebri.com</dd>`
        + `<dt>${t('De')}</dt><dd>${esc(v('nombre'))} · ${esc(v('correo'))}</dd>`
        + `<dt>${t('Asunto')}</dt><dd>${t('Nuevo proyecto: {x}', { x: esc(tipos) })}</dd>`
        + `</dl><pre>${esc(v('mensaje'))}</pre></div>`
        + `<p class="nota">${t('Prototipo: no se envió nada.')}</p>`
        + `<button class="boton boton--acento" type="button" data-cerrar>${t('Entendido')}</button></div>`;
      modal.showModal();
    });
    pintar();
  }

  /* ── Ficha de proyecto ── */
  function iniciarProyecto() {
    const id = new URLSearchParams(location.search).get('p');
    // "alias": los enlaces de proyectos que ahora van dentro de una carpeta (13 dic:
    // proyecto.html?p=the-one abre la carpeta de lyric videos).
    const p = D.proyectos.find((x) => x.id === id || (x.alias || []).includes(id)) || D.proyectos[0];
    // 23 dic: una dirección vieja que ahora es un botón de otra página (Golden, Los
    // Costillas y la UMA, dentro de Colaboraciones) abre ese botón.
    const botonAlias = (p.pestanas || []).find((t) => t.alias === id);
    if (botonAlias && !location.hash) history.replaceState(null, '', '#' + botonAlias.id);
    const ronda = D.proyectos.filter((x) => !x.oculto || x === p);
    const siguiente = ronda[(ronda.indexOf(p) + 1) % ronda.length];
    const videos = p.video ? [p.video, ...(p.extras || [])] : [];
    const medidas = window.ALEBRI_MEDIDAS || {};
    const plantilla = p.plantilla || (p.video && p.video.tipo === 'instagram' ? 'lado' : 'clasica');
    let actual = 0;
    ponerArea(p.area);
    document.title = `${p.titulo} — alebri`;

    /* Piezas */
    // Cada grupo de imágenes se abre junto en el visor, una debajo de otra.
    const grupos = {};
    // "horizontal" (14 dic, los posts de redes): en el visor van uno al lado del
    // otro, en grande, para deslizarlos como un carrusel.
    const horizontales = new Set();
    const grupo = (rutas, horizontal = false) => { const k = 'g' + Object.keys(grupos).length; grupos[k] = rutas; if (horizontal) horizontales.add(k); return k; };
    // 17 dic: un post puede ser un video (.mp4, en video/; su póster es el .webp
    // del mismo nombre en img/proyectos/). Corre solo y sin sonido mientras se ve,
    // salvo con movimiento reducido; en el visor lleva controles para el sonido.
    const esVideo = (ruta) => ruta.endsWith('.mp4');
    const lamina = (ruta, i, perezosa = true, enVisor = false) => {
      if (esVideo(ruta)) {
        const poster = ruta.replace(/\.mp4$/, '.webp');
        const [w, h] = medidas[poster] || [1080, 1350];
        return `<video src="video/${ruta}" poster="${img('proyectos/' + poster)}" width="${w}" height="${h}" muted loop playsinline preload="none" data-auto`
          + `${enVisor ? ' controls' : ''} aria-label="${t('{x}, video {n}', { x: esc(p.titulo), n: i + 1 })}"></video>`;
      }
      const [w, h] = medidas[ruta] || [1400, 788];
      return `<img src="${img('proyectos/' + ruta)}" width="${w}" height="${h}" alt="${t('{x}, imagen {n}', { x: esc(p.titulo), n: i + 1 })}"${perezosa ? ' loading="lazy"' : ''} />`;
    };
    const ampliable = (k, i, perezosa = true) => `<button class="ampliar${esVideo(grupos[k][i]) ? ' ampliar--video' : ''}" type="button" data-visor="${k}" data-i="${i}" aria-label="${t(esVideo(grupos[k][i]) ? 'Ver el video {n} en grande' : 'Ver la imagen {n} en grande', { n: i + 1 })}">`
      + `${lamina(grupos[k][i], i, perezosa)}${esVideo(grupos[k][i]) ? `<i class="ampliar-play" aria-hidden="true">${icono('play')}</i>` : ''}</button>`;
    // Los videos de los posts corren solo mientras están a la vista (un botón
    // cerrado o un carrusel corrido no gastan datos).
    const enPantalla = !reducido && 'IntersectionObserver' in window
      ? new IntersectionObserver((vistos) => vistos.forEach(({ target: v, isIntersecting }) => {
        if (isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
      }), { threshold: 0.5 })
      : null;
    const vigilarVideos = (raiz) => { if (enPantalla) $$('video[data-auto]', raiz).forEach((v) => enPantalla.observe(v)); };
    // Carrusel: una fila que se desliza, con flechas; cada imagen abre el visor.
    // "carrusel--posts" (11 dic, redes): publicaciones chiquitas, seis por fila.
    const carruselDe = (k, indices, clase = '') => {
      const n = indices.length;
      if (n <= 0) return '';
      return `<div class="carrusel${n === 1 && !clase ? ' carrusel--uno' : ''}${clase ? ' ' + clase : ''}"><div class="carrusel-pista">${indices.map((j) => ampliable(k, j)).join('')}</div>`
        + (n > 1 ? `<button class="carrusel-boton carrusel-boton--atras" type="button" data-mover="-1" aria-label="${t('Anteriores')}">${icono('atras')}</button><button class="carrusel-boton" type="button" data-mover="1" aria-label="${t('Siguientes')}">${icono('flecha')}</button>` : '')
        + '</div>';
    };
    const desdeHasta = (a, b) => Array.from({ length: Math.max(0, b - a) }, (_, j) => a + j);
    const carrusel = (k, desde = 0, clase = '') => carruselDe(k, desdeHasta(desde, grupos[k].length), clase);
    // Publicaciones de Instagram: su miniatura; al tocarla se abre la publicación.
    const posts = (lista, extra = '') => `<div class="posts">${lista.map((x) => `<button class="post" type="button" data-ig="${x.id}" data-titulo="${esc(x.texto)}">`
      + `<img src="${img('ig/' + x.id + '.webp')}" alt="" loading="lazy" /><span>${esc(x.texto)}</span></button>`).join('')}${extra}</div>`;
    // Un post de Instagram ya abierto, con su propio play (el proceso de la UMA y de Hidden Moves).
    const embedIg = (id, titulo) => `<div class="reproductor reproductor--ig"><iframe src="https://www.instagram.com/p/${id}/embed/" title="${t('{x} en Instagram', { x: esc(titulo) })}" loading="lazy" allowfullscreen></iframe></div>`;
    const pendiente = (titulo, texto) => `<div class="bloque-pendiente"><strong>${esc(titulo)}</strong><span>${esc(texto)}</span></div>`;

    // "youtube-lista" (11 dic, Quemadito): la lista de videos largos de un canal.
    // YouTube la empieza por el más nuevo, así que se actualiza sola.
    const urlVideo = (v) => ({
      youtube: `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`,
      'youtube-lista': `https://www.youtube-nocookie.com/embed/videoseries?list=${v.id}&autoplay=1&rel=0`,
      behance: `https://www-ccv.adobe.io/v1/player/ccv/${v.id}/embed?api_key=behance1&bgcolor=%23191919&autoplay=true`,
      instagram: `https://www.instagram.com/p/${v.id}/embed/`,
    }[v.tipo]);
    const portadaVideo = () => `<button class="reproductor-portada" type="button" data-reproducir aria-label="${t('Reproducir el video')}"><img src="${img(videos[0].poster || p.portada)}" alt="" />`
      + `<span class="boton-play">${icono('play')}</span>${videos[0].titulo ? `<span class="reproductor-etiqueta">${esc(videos[0].titulo)}</span>` : ''}</button>`;
    const reproducir = () => {
      $('#reproductor').innerHTML = `<iframe src="${urlVideo(videos[actual])}" title="${esc(p.titulo)}" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen></iframe>`;
    };
    // Un video suyo, servido desde la web (11 dic: la animación de Outline). Se
    // reproduce solo, sin sonido y en bucle, salvo con movimiento reducido. Con
    // "sonido" (13 dic: Caramelín, un corto) espera a que le den play.
    const videoArchivo = (v) => `<div class="reproductor reproductor--archivo"><video src="${v.src}"${v.poster ? ` poster="${img(v.poster)}"` : ''} controls playsinline preload="metadata"`
      + `${v.sonido ? '' : ` muted loop${reducido ? '' : ' autoplay'}`}></video></div>`;
    // Los videos de Instagram van verticales y se cargan directo (su reproductor
    // tiene su propio play); los de YouTube y Behance, al tocar la portada.
    const reproductor = () => {
      if (!videos.length) return '';
      if (videos[0].tipo === 'archivo') return videoArchivo(videos[0]);
      // "solo" (13 dic, Quemadito): arranca apenas se abre la página, sin sonido
      // (los navegadores no dejan otra cosa). Con movimiento reducido, espera al play.
      if (videos[0].solo && !reducido) {
        return `<div class="reproductor" id="reproductor"><iframe src="${urlVideo(videos[0])}&mute=1" title="${esc(videos[0].titulo || p.titulo)}" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen></iframe></div>`;
      }
      if (videos[0].tipo === 'instagram') {
        return `<div class="reproductor reproductor--ig"><iframe src="${urlVideo(videos[0])}" title="${t('{x} en Instagram', { x: esc(p.titulo) })}" loading="lazy" allowfullscreen></iframe></div>`;
      }
      return `<div class="reproductor" id="reproductor">${portadaVideo()}</div>`
        + (videos.length > 1 ? `<div class="mas-videos" role="group" aria-label="${t('Videos del proyecto')}">${videos.map((v, k) => `<button type="button" data-video="${k}" aria-pressed="${k === 0}">${k === 0 ? t('Video principal') : t('Video {n}', { n: k + 1 })}</button>`).join('')}</div>` : '');
    };

    const enlaces = [...(p.enlaces || [])];
    if (p.linkedin) enlaces.push({ texto: t('Ver en LinkedIn'), url: p.linkedin });
    const datos = (conPendiente = true, tituloEnlaces = t('Enlaces')) => (p.herramientas ? `<div><h3>${t('Herramientas')}</h3><div class="chips-herramientas">${p.herramientas.map((h) => `<span>${esc(h)}</span>`).join('')}</div></div>` : '')
      + (enlaces.length ? `<div><h3>${tituloEnlaces}</h3><ul>${enlaces.map((e) => (e.url ? `<li><a href="${e.url}" target="_blank" rel="noopener">${esc(e.texto)} ${icono('externo')}</a></li>` : `<li class="sin-enlace">${esc(e.texto)}</li>`)).join('')}</ul></div>` : '')
      + (conPendiente && p.pendiente ? `<div><h3>${t('Pendiente')}</h3><p>${esc(p.pendiente)}</p></div>` : '');
    const procesoLista = () => (p.proceso ? `<ol class="proceso">${p.proceso.map((x) => (typeof x === 'string' ? `<li>${esc(x)}</li>`
      : `<li><a href="proyecto.html?p=${x.proyecto}">${esc(x.texto)} ${icono('flecha')}</a></li>`)).join('')}</ol>` : '');
    const etiquetas = (previa ? '' : `<a class="volver" href="index.html#${p.area}">${icono('atras')} ${D.areas[p.area].nombre}</a>`)
      + `<div class="ficha-etiquetas">${areasDe(p).map((a) => `<span class="area-chip c-${a}">${D.areas[a].nombre}</span>`).join('')}${p.premio ? `<span class="premio-chip">★ ${esc(p.premio)}</span>` : ''}${p.estreno ? `<span class="premio-chip premio-chip--estreno">${esc(p.estreno)}</span>` : ''}</div>`;
    const meta = `<p class="ficha-meta">${esc(p.tipo)}${p.anio ? ' · ' + p.anio : ''}${p.detalle ? `<span class="ficha-detalle">${esc(p.detalle)}</span>` : ''}</p>`;
    const cabeza = `<section class="ficha-cabeza">${etiquetas}<h1>${esc(p.titulo)}</h1>${meta}</section>`;
    const sigue = previa ? '' : `<div class="caja"><a class="siguiente c-${siguiente.area}" href="proyecto.html?p=${siguiente.id}"><div><small>${t('Siguiente · {x}', { x: D.areas[siguiente.area].nombre })}</small><strong>${esc(siguiente.tituloCorto || siguiente.titulo)}</strong></div>${icono('flecha')}</a></div>`;

    /* Plantillas */
    // Clásica: video arriba, texto al lado de sus datos y sus láminas pegadas,
    // una debajo de otra, como en Behance.
    function clasica() {
      let media = '';
      if (p.imagenes) {
        media = '<div class="laminas">' + p.imagenes.map((ruta, i) => lamina(ruta, i, i > 0)).join('') + '</div>';
      } else if (p.vertical && p.portada && !p.video) {
        media = `<div class="caja"><div class="vertical-img"><img src="${img(p.portada)}" alt="${esc(p.titulo)}" /></div></div>`;
      } else if (!p.portada && p.pendiente) {
        media = `<div class="caja"><div class="ficha-pendiente"><strong>${t(p.privado ? 'Aquí va el material de {x}' : 'Aquí va el video de {x}', { x: esc(p.titulo) })}</strong><span>${t('Me lo pasas por Drive y queda en esta página.')}</span></div></div>`;
      }
      return `<div class="caja">${cabeza}${reproductor()}`
        + '<div class="ficha-grilla">'
        +   `<div>${parrafos(p.texto)}${procesoLista()}${p.ig ? `<h3 class="titulo-chico">${t('En Instagram')}</h3>${posts(p.ig)}` : ''}</div>`
        +   `<aside class="ficha-lado">${datos()}</aside>`
        + '</div></div>' + media;
    }

    // Identidad (4 dic): el texto a la izquierda; a la derecha sus dos primeras
    // láminas tal cual y un carrusel con las demás. 11 dic: arriba, a la altura de
    // la etiqueta del área, una pestaña por cada trabajo para esa marca (identidad
    // visual, redes sociales, impresos y BTL…); la elegida va del color del área y
    // las otras solo delineadas, para no tener que bajar a buscarlas.
    const pestanasDe = () => (p.pestanas || [
      { id: 'identidad-visual', titulo: p.pestana || (idioma === 'en' ? 'Visual Identity' : 'Identidad visual'), imagenes: p.imagenes },
      ...(p.secciones || []),
    ]).map((t) => ({ ...t, id: t.id || slug(t.titulo) }));
    function identidad() {
      const pestanas = pestanasDe();
      const elegida = Math.max(0, pestanas.findIndex((t) => '#' + t.id === location.hash));
      // 13 dic: un botón puede llevar el video del proyecto ("reproductor", los
      // cortos) o sus publicaciones de Instagram ("ig", el proceso de Hidden Moves).
      // Lo que lleva cada parte de un botón: sus posts en carrusel, sus fotos en
      // cuadrícula o, si todavía no hay material, el aviso de "por agregar".
      const material = (x) => (x.posts ? carrusel(grupo(x.posts, true), 0, 'carrusel--posts') : '')
        + (x.imagenes ? (() => { const k = grupo(x.imagenes); return `<div class="identidad-grilla">${x.imagenes.map((_, j) => ampliable(k, j)).join('')}</div>`; })() : '')
        + (x.pendiente && !x.posts && !x.imagenes ? pendiente(t('Por agregar'), x.pendiente) : '');
      const panel = (t, i) => {
        let cuerpo = t.subtitulo ? `<p class="panel-subtitulo">${esc(t.subtitulo)}</p>` : '';
        cuerpo += t.reproductor ? reproductor() : t.video ? videoArchivo(t.video) : '';
        // "lugares" (22 dic, DUPR Nationals de La Cocina): sus fotos por país, cada
        // grupo con un pin y su nombre; en "ig", sus videos de Instagram del evento.
        if (t.lugares) {
          const lugar = (l) => {
            const fotos = l.imagenes || [];
            const k = grupo(fotos, true);
            // 24 dic: con "fotoAlLado", la primera foto va al lado de los videos y el carrusel sigue con las demás.
            const lado = l.fotoAlLado && l.ig && fotos.length ? 1 : 0;
            const videos = (l.ig || []).map((x) => pieza({ ig: x.id, texto: x.texto, nota: x.nota, video: x.video })).join('') + (lado ? ampliable(k, 0) : '');
            return `<section class="lugar"${l.junto ? ` style="--n:${fotos.length}"` : ''}><h3 class="lugar-nombre">${icono('pin')}${esc(l.lugar)}</h3>`
              + (videos ? `<div class="identidad-grilla lugar-videos">${videos}</div>` : '')
              + (l.fila ? carrusel(k, lado, 'carrusel--fotos') : `<div class="identidad-grilla">${desdeHasta(lado, fotos.length).map((j) => ampliable(k, j)).join('')}</div>`)
              + '</section>';
          };
          let juntos = [];
          const soltar = () => { const h = juntos.length ? `<div class="lugares-juntos">${juntos.join('')}</div>` : ''; juntos = []; return h; };
          t.lugares.forEach((l) => { if (l.junto) juntos.push(lugar(l)); else cuerpo += soltar() + lugar(l); });
          cuerpo += soltar();
        }
        // "campanas" (22 dic, Natuchips): un botoncito por campaña, en orden
        // cronológico; al tocarlo se ve lo suyo, con su subtítulo y sus secciones.
        if (t.campanas) {
          cuerpo += `<div class="campanas" role="group" aria-label="${esc(t.titulo)}">${t.campanas.map((c, j) => `<button class="campana-boton" type="button" aria-pressed="${j === 0}" aria-controls="campana-${t.id}-${j}" data-campana>${esc(c.titulo)}</button>`).join('')}</div>`
            + t.campanas.map((c, j) => `<div class="campana" id="campana-${t.id}-${j}"${j ? ' hidden' : ''}>`
              + `<h3 class="campana-titulo">${esc(c.titulo)}</h3>${c.subtitulo ? `<p class="panel-subtitulo">${esc(c.subtitulo)}</p>` : ''}`
              + material(c)
              + (c.secciones || []).map((sec) => `<h4 class="titulo-chico">${esc(sec.titulo)}</h4>${material(sec)}`).join('')
              + '</div>').join('');
        }
        // 23 dic (Impresos y BTL de la UMA): cada diseño al lado de su foto ya impreso.
        if (t.pares) {
          cuerpo += `<div class="pares"><div class="pares-cabeza"><span>${tx('Digital')}</span><span>${tx('Impreso')}</span></div>`
            + t.pares.map((par) => {
              const k = grupo([...par.digital, ...par.impreso], true);
              const n = par.digital.length;
              return `<div class="par"><div class="par-lado" style="--n:${n}">${par.digital.map((_, j) => ampliable(k, j)).join('')}</div>`
                + `<div class="par-lado" style="--n:${par.impreso.length}">${par.impreso.map((_, j) => ampliable(k, n + j)).join('')}</div></div>`;
            }).join('') + '</div>';
        }
        // 23 dic (Colaboraciones): las piezas de cada marca y, si hay, las páginas de
        // la pieza al lado de su proceso.
        if (t.piezas) cuerpo += `<div class="carpeta-grilla" style="--cols:3">${t.piezas.map(pieza).join('')}</div>`;
        if (t.paginas) {
          cuerpo += `<div class="paginas-proceso"><div><h3 class="carpeta-titulo">${esc(t.tituloPaginas || tx('La pieza'))}</h3>${carrusel(grupo(t.paginas), 0, 'carrusel--paginas')}</div>`
            + (t.igAbierto ? `<div><h3 class="carpeta-titulo">${tx('Proceso')}</h3>${embedIg(t.igAbierto, t.titulo)}</div>` : '') + '</div>';
        }
        if (t.imagenes) {
          const k = grupo(t.imagenes);
          // 23 dic: en todas, la primera lámina grande y el resto en el carrusel de abajo.
          const destacadas = t.destacadas ?? 1;
          // 13 dic: el carrusel con las láminas chiquitas, unas cinco a la vista.
          cuerpo += t.forma === 'grilla'
            ? `<div class="identidad-grilla">${t.imagenes.map((_, j) => ampliable(k, j)).join('')}</div>`
            : (destacadas ? `<div class="identidad-primeras${t.posts ? " identidad-primeras--vista" : ""}"${t.posts ? ` style="--n:${Math.min(destacadas, t.imagenes.length)}"` : ""}>${t.imagenes.slice(0, destacadas).map((_, j) => ampliable(k, j, i !== elegida)).join('')}</div>` : '')
              + carrusel(k, destacadas, 'carrusel--laminas' + (destacadas ? '' : ' carrusel--debajo'));
        }
        // "posts" (14 dic, Redes sociales de LCP y La Cocina): debajo de su lámina
        // general, más chica, un carrusel con sus publicaciones, que en el visor
        // se pasan en horizontal.
        // 23 dic: con "filas: 2" (Redes sociales de La Cocina), en dos carruseles, uno
        // encima del otro, que se abren juntos en el visor.
        if (t.posts) {
          const k = grupo(t.posts, true);
          cuerpo += t.tituloPosts === false ? '' : `<h3 class="titulo-chico">${esc(t.tituloPosts || tx('Publicaciones'))}</h3>`;
          if (t.filas === 2) {
            const mitad = Math.ceil(t.posts.length / 2);
            cuerpo += carruselDe(k, desdeHasta(0, mitad), 'carrusel--posts carrusel--fila') + carruselDe(k, desdeHasta(mitad, t.posts.length), 'carrusel--posts carrusel--fila');
          } else cuerpo += carrusel(k, 0, 'carrusel--posts');
        }
        if (t.ig) cuerpo += posts(t.ig);
        if (t.igAbierto && !t.paginas) cuerpo += embedIg(t.igAbierto, t.titulo);
        if (t.enlaces) cuerpo += `<ul class="enlaces-pestana">${t.enlaces.map((e) => `<li><a href="${e.url}" target="_blank" rel="noopener">${esc(e.texto)} ${icono('externo')}</a></li>`).join('')}</ul>`;
        // "videos": clips del proceso (las pruebas de animación de Raíces y El
        // Barril), de dos en dos; al tocarlos se abren en grande.
        if (t.videos) cuerpo += `<h3 class="titulo-chico">${esc(t.tituloVideos || tx('En video'))}</h3>`
          + `<div class="carpeta-grilla carpeta-grilla--horizontal" style="--cols:2">${t.videos.map(pieza).join('')}</div>`;
        if (t.pendiente || !cuerpo || (t.subtitulo && cuerpo === `<p class="panel-subtitulo">${esc(t.subtitulo)}</p>`)) cuerpo += pendiente(tx('Por agregar'), t.pendiente || tx('Material por agregar'));
        return `<div class="panel-pestana" role="tabpanel" id="panel-${t.id}" aria-labelledby="pestana-${t.id}" tabindex="0"${i === elegida ? '' : ' hidden'}>${cuerpo}</div>`;
      };
      const conTexto = pestanas.filter((t) => t.texto);
      const textoInicial = location.hash && conTexto.find((t) => '#' + t.id === location.hash);
      const textos = `<div data-texto-general${textoInicial ? ' hidden' : ''}>${parrafos(p.textoAbierto || p.texto)}</div>`
        + conTexto.map((t) => `<div class="texto-pestana" data-texto-de="${t.id}"${t === textoInicial ? '' : ' hidden'}>${t.tituloTexto ? `<h2 class="texto-pestana-titulo">${esc(t.tituloTexto)}</h2>` : ''}${parrafos(t.texto)}</div>`).join('');
      const logos = p.logos ? `<ul class="colab-logos" aria-label="${tx('Marcas')}">${p.logos.map((id) => {
        const m = D.marcas.find((x) => x.id === id) || { id, nombre: id };
        const t = pestanas.find((x) => x.logo === id);
        return `<li><button type="button"${t ? ` data-pestana-logo="${t.id}"` : ''} style="--logo:url('${new URL(img('marcas/' + id + '.png'), location.href).href}')" aria-label="${esc(m.nombre)}"><span></span></button></li>`;
      }).join('')}</ul>` : '';
      return '<div class="caja"><div class="ficha-identidad">'
        + `<div class="identidad-texto">${etiquetas}<h1>${esc(p.titulo)}</h1>${meta}`
        +   `${textos}${logos}${procesoLista()}<div class="identidad-datos">${datos()}</div></div>`
        + '<div class="identidad-media">'
        +   `<div class="pestanas${conTexto.length && !textoInicial ? ' pestanas--sin-elegir' : ''}" role="tablist" aria-label="${tx('Lo que hice para {x}', { x: esc(p.tituloCorto || p.titulo) })}">${pestanas.map((t, i) => `<button class="pestana" type="button" role="tab" id="pestana-${t.id}" aria-controls="panel-${t.id}" aria-selected="${i === elegida}" tabindex="${i === elegida ? 0 : -1}" data-pestana="${t.id}">${t.icono ? icono(t.icono) : ''}${esc(t.titulo)}</button>`).join('')}</div>`
        +   pestanas.map(panel).join('')
        + '</div></div></div>';
    }
    // Las flechas de un carrusel se esconden si no hay más para ver o en las puntas.
    const estadoCarrusel = (pista) => {
      const c = pista.parentElement;
      const max = pista.scrollWidth - pista.clientWidth;
      c.classList.toggle('carrusel--quieto', max <= 2);
      c.classList.toggle('carrusel--inicio', pista.scrollLeft <= 2);
      c.classList.toggle('carrusel--final', pista.scrollLeft >= max - 2);
    };
    const carruseles = () => $$('.carrusel-pista').forEach(estadoCarrusel);
    function elegirPestana(boton, enfocar = false) {
      $$('.pestana').forEach((b) => {
        const si = b === boton;
        b.setAttribute('aria-selected', String(si));
        b.tabIndex = si ? 0 : -1;
        const panel = $('#' + b.getAttribute('aria-controls'));
        panel.hidden = !si;
        if (!si) {
          $$('video', panel).forEach((v) => v.pause());
          // Un corto de YouTube o Behance que estaba sonando vuelve a su portada.
          const r = $('#reproductor', panel);
          if (r && $('iframe', r)) {
            actual = 0;
            r.innerHTML = portadaVideo();
            $$('[data-video]', panel).forEach((b, k) => b.setAttribute('aria-pressed', String(k === 0)));
          }
        } else if (!reducido) $$('video[autoplay]', panel).forEach((v) => v.play().catch(() => {}));
      });
      // Colaboraciones: el texto de la izquierda pasa a ser el de esa marca.
      $('.pestanas--sin-elegir')?.classList.remove('pestanas--sin-elegir');
      const textos = $$('[data-texto-de]');
      if (textos.length) {
        const suyo = textos.find((x) => x.dataset.textoDe === boton.dataset.pestana);
        textos.forEach((x) => { x.hidden = x !== suyo; });
        const general = $('[data-texto-general]');
        if (general) general.hidden = Boolean(suyo);
      }
      if (enfocar) boton.focus();
      history.replaceState(null, '', '#' + boton.dataset.pestana);
      carruseles();
    }

    // Al lado (4 dic, Outline): el título con lo que hizo al lado; a la izquierda
    // el video y a la derecha sus láminas o publicaciones. Debajo, sus fotos.
    function lado() {
      let video = reproductor();
      // 13 dic (Ilustración con la UMA): sus páginas en grande, de a una, para pasarlas.
      // 14 dic: con su etiqueta arriba, a la misma altura que la del proceso.
      if (!video && p.paginas) video = `<h2 class="carpeta-titulo">${esc(p.tituloPaginas || t('La ilustración'))}</h2>` + carrusel(grupo(p.paginas), 0, 'carrusel--paginas');
      if (!video) {
        video = p.portada
          ? `<div class="lado-portada${p.vertical ? ' lado-portada--vertical' : ''}"><img src="${img(p.portada)}" alt="${esc(p.titulo)}" />${p.pendienteVideo ? `<span class="pendiente">${esc(p.pendienteVideo)}</span>` : ''}</div>`
          : `<div class="ficha-pendiente ficha-pendiente--lado"><strong>${esc(p.pendienteVideo || t('Aquí va el video'))}</strong><span>${t('Me lo pasas por Drive y queda en esta página.')}</span></div>`;
      }
      const k = p.imagenes ? grupo(p.imagenes) : null;
      const laminas = k ? `<div class="lado-laminas">${grupos[k].map((_, i) => ampliable(k, i)).join('')}</div>` : '';
      const publicaciones = p.ig ? posts(p.ig, p.masPendiente ? `<div class="post post--pendiente"><span>${esc(p.masPendiente)}</span><small>${t('Por agregar')}</small></div>` : '') : '';
      let fotos = '';
      if (p.fotos) {
        const cuerpo = p.fotos.imagenes ? carrusel(grupo(p.fotos.imagenes)) : pendiente(t('Por agregar'), p.fotos.pendiente);
        fotos = `<section class="seccion-marca"><h2 class="titulo-chico">${esc(p.fotos.titulo)}</h2>${cuerpo}</section>`;
      }
      // "igLado": un post de Instagram al lado, ya abierto (el proceso de la UMA).
      const alLado = p.igLado ? `<h2 class="carpeta-titulo">${esc(p.igLado.titulo)}</h2>${embedIg(p.igLado.id, p.igLado.titulo)}` : '';
      const variante = p.paginas ? ' ficha-al-lado--paginas' : videos[0]?.tipo === 'instagram' || p.vertical ? ' ficha-al-lado--vertical' : '';
      return '<div class="caja">'
        + `<section class="ficha-cabeza ficha-cabeza--lado">${etiquetas}<div class="titulo-fila"><h1>${esc(p.titulo)}</h1>${procesoLista()}</div>${meta}</section>`
        + `<div class="ficha-al-lado${variante}">`
        +   `<div class="lado-video">${video}</div>`
        // Con páginas (la UMA), el proceso va en su propia columna, entre las páginas y el texto.
        +   (p.paginas && alLado ? `<div class="lado-proceso">${alLado}</div>` : '')
        +   `<div class="lado-contenido">${p.paginas ? '' : alLado}${laminas}${publicaciones}${parrafos(p.texto)}<div class="identidad-datos">${datos()}</div></div>`
        + '</div>' + fotos + '</div>';
    }

    // Carpeta (13 dic: Análisis y reflexiones, Arte, Golden, Los Costillas, Lyric
    // videos, Intros y Quemadito): el texto al lado del título y las publicaciones
    // por secciones ("bloques"), a todo el ancho; debajo, "Ver más contenido". Ya no
    // sale la portada gigante abajo. Con video (Quemadito), el video va a la
    // izquierda con sus enlaces debajo, y las secciones a la derecha, de a cuatro.
    // Cada pieza es un post de Instagram ("ig"), un video de YouTube ("youtube") o
    // de Behance ("behance", con su imagen en "img"); al tocarla se abre ahí mismo.
    const miniatura = (x) => img(x.img || `${x.youtube ? 'yt/' + x.youtube : 'ig/' + x.ig}.webp`);
    // 22 dic: con "proyecto", la pieza lleva a la página de ese proyecto (en Arte e
    // ilustración, la ilustración con la UMA). "video" pone el play a un post de Instagram.
    const pieza = (x) => {
      if (x.archivo) {
        return `<figure class="pieza-video"><video src="${x.archivo}"${x.img ? ` poster="${img(x.img)}"` : ''} controls playsinline preload="metadata"${x.encadenar ? ' data-encadenar' : ''}></video>`
          + `<figcaption>${esc(x.texto)}</figcaption></figure>`;
      }
      const destino = x.ig ? `data-ig="${x.ig}"` : x.youtube ? `data-yt="${x.youtube}"` : `data-behance="${x.behance}"`;
      const adentro = `<img src="${miniatura(x)}" alt="" loading="lazy"${x.encuadre ? ` style="object-position:${x.encuadre}"` : ''} />`
        + (x.ig && !x.video ? '' : `<i class="post-play">${icono('play')}</i>`)
        + `<span>${esc(x.texto)}${x.nota ? `<small>${esc(x.nota)}</small>` : ''}</span>`;
      if (x.proyecto) return `<a class="post" href="proyecto.html?p=${x.proyecto}">${adentro}</a>`;
      return `<button class="post" type="button" ${destino} data-titulo="${esc(x.texto)}">${adentro}</button>`;
    };
    function carpeta() {
      // De a 3, 4 o 5 por fila según cuántas haya (las horizontales, de a 2 o 3), y
      // todas las secciones de la carpeta con el mismo tamaño que la más llena.
      const porFila = (b) => (b.forma === 'horizontal' ? Math.min(Math.max(b.items.length, 2), 3) : Math.min(Math.max(b.items.length, 3), 5));
      const mayor = Math.max(...(p.bloques || []).map(porFila));
      const columnas = (b) => (p.video ? 4 : b.forma === 'horizontal' ? porFila(b) : mayor);
      const bloques = (p.bloques || []).map((b) => '<section class="carpeta-bloque">'
        + (b.titulo ? `<h2 class="carpeta-titulo">${esc(b.titulo)}</h2>` : '')
        + `<div class="carpeta-grilla${b.forma === 'horizontal' ? ' carpeta-grilla--horizontal' : ''}" style="--cols:${columnas(b)}">${b.items.map(pieza).join('')}</div></section>`).join('');
      // 23 dic (Quemadito): sus secciones en botones, como en LCP, para no tener que bajar.
      const enBotones = () => {
        const ids = p.bloques.map((b) => b.id || slug(b.titulo));
        const elegido = Math.max(0, ids.findIndex((x) => '#' + x === location.hash));
        return `<div class="pestanas" role="tablist" aria-label="${t('Secciones de {x}', { x: esc(p.tituloCorto || p.titulo) })}">${p.bloques.map((b, i) => `<button class="pestana" type="button" role="tab" id="pestana-${ids[i]}" aria-controls="panel-${ids[i]}" aria-selected="${i === elegido}" tabindex="${i === elegido ? 0 : -1}" data-pestana="${ids[i]}">${esc(b.titulo)}</button>`).join('')}</div>`
          + p.bloques.map((b, i) => `<div class="panel-pestana" role="tabpanel" id="panel-${ids[i]}" aria-labelledby="pestana-${ids[i]}" tabindex="0"${i === elegido ? '' : ' hidden'}><div class="carpeta-grilla" style="--cols:4">${b.items.map(pieza).join('')}</div></div>`).join('');
      };
      if (p.video) {
        const cabezaVideo = `<section class="ficha-cabeza ficha-cabeza--carpeta">${etiquetas}`
          // 24 dic: el título en dos líneas (Quemadito / Podcast), para que no quede un espacio vacío arriba.
          + `<div class="carpeta-cabeza"><div><h1>${esc(p.titulo).split(' ').join('<br />')}</h1>${meta}</div><div>${parrafos(p.texto)}</div></div></section>`;
        return '<div class="caja">' + cabezaVideo + '<div class="carpeta-con-video">'
          + `<div class="carpeta-video">${reproductor()}<div class="identidad-datos">${datos(false)}</div></div>`
          + `<div class="carpeta-bloques">${p.bloquesEnBotones ? enBotones() : bloques}</div></div></div>`;
      }
      // 14 dic: sin el subtítulo (tipo y año); su texto va debajo del título y
      // "Ver más contenido" arriba, en vez de suelto al final. 17 dic: justo al
      // lado del título, no en la otra punta.
      return '<div class="caja">'
        + `<section class="ficha-cabeza ficha-cabeza--carpeta">${etiquetas}`
        + `<div class="carpeta-cabeza--enlaces"><h1>${esc(p.titulo)}</h1>`
        + `<div class="identidad-datos carpeta-enlaces">${datos(false, t('Ver más contenido'))}</div><div class="carpeta-texto">${parrafos(p.texto)}</div></div></section>`
        + `<div class="carpeta-bloques">${bloques}</div></div>`;
    }

    // Marcas (redes sociales). 11 dic: arriba, el título en dos líneas, el texto
    // al lado y las herramientas al lado del texto; debajo, las marcas una al lado
    // de la otra, y al tocar una se despliega una fila con sus publicaciones.
    function marcas() {
      const inicial = Math.max(0, p.marcas.findIndex((m) => m.imagenes)); // abierta: la primera con publicaciones
      const botones = p.marcas.map((m, i) => `<button class="marca-boton" type="button" id="marca-${i}" aria-controls="marca-panel-${i}" aria-expanded="${i === inicial}" data-marca="${i}">`
        + `<span class="marca-nombre">${esc(m.nombre)}</span><span class="marca-con">${m.privado ? icono('candado') : ''}${esc(m.con)}</span></button>`).join('');
      const paneles = p.marcas.map((m, i) => {
        const ver = m.ver ? D.proyectos.find((x) => x.id === m.ver && !x.oculto) : null;
        let cuerpo;
        if (m.privado) cuerpo = ''; // 24 dic: sin el aviso de "por contrato"; el candado ya va en su botón.
        else if (m.imagenes) cuerpo = carrusel(grupo(m.imagenes, true), 0, 'carrusel--posts');
        else cuerpo = pendiente(t('Por agregar'), m.pendiente || t('Publicaciones por agregar'));
        const enlace = ver ? `<a class="marca-ver" href="proyecto.html?p=${ver.id}${m.privado ? '' : '#redes-sociales'}">${m.privado ? t('Pedir acceso') : t('Ver todo lo que hice para {x}', { x: esc(ver.tituloCorto || ver.titulo) })} ${icono('flecha')}</a>` : '';
        return `<div class="marca-panel" id="marca-panel-${i}" role="region" aria-labelledby="marca-${i}"${i === inicial ? '' : ' hidden'}>${cuerpo}${enlace}</div>`;
      }).join('');
      const herramientas = p.herramientas ? `<aside class="marcas-herramientas"><h3>${t('Herramientas')}</h3><div class="chips-herramientas">${p.herramientas.map((h) => `<span>${esc(h)}</span>`).join('')}</div></aside>` : '';
      const behance = (p.enlaces || []).filter((e) => e.url).map((e) => `<a class="enlace-suave" href="${e.url}" target="_blank" rel="noopener">${esc(e.texto)} ${icono('externo')}</a>`).join('');
      return '<div class="caja">'
        + `<section class="ficha-cabeza ficha-cabeza--marcas">${etiquetas}`
        +   `<div class="marcas-cabeza"><h1>${esc(p.titulo).split(' ').join('<br />')}</h1>`
        +   `<div class="marcas-texto">${parrafos(p.texto)}${behance}</div>${herramientas}</div></section>`
        + `<div class="marcas-grilla" style="--marcas:${p.marcas.length}">${botones}</div><div class="marcas-paneles">${paneles}</div></div>`;
    }
    function abrirMarca(boton) {
      const abrir = boton.getAttribute('aria-expanded') !== 'true';
      $$('.marca-boton').forEach((b) => {
        const si = abrir && b === boton;
        b.setAttribute('aria-expanded', String(si));
        $('#' + b.getAttribute('aria-controls')).hidden = !si;
      });
      carruseles();
    }

    const contenido = { clasica, identidad, lado, marcas, carpeta }[plantilla]();

    // Proyecto privado (Natuchips): pide la clave antes de mostrarse.
    const llave = 'alebri-abierto-' + p.id;
    const encadenar = () => {
      const cadena = $$('video[data-encadenar]');
      cadena.forEach((v, i) => {
        v.addEventListener('play', () => cadena.forEach((o) => { if (o !== v) o.pause(); }));
        v.addEventListener('ended', () => { if (reducido) return; const sig = cadena[i + 1]; if (sig) { sig.muted = v.muted; sig.play().catch(() => {}); } });
      });
      if (cadena[0] && !reducido) { cadena[0].muted = true; cadena[0].play().catch(() => {}); }
    };
    const abrir = () => { $('#ficha').innerHTML = contenido + sigue; vigilarVideos($('#ficha')); encadenar(); };
    if (p.privado && sessionStorage.getItem(llave) !== p.privado) {
      $('#ficha').innerHTML = `<div class="caja">${cabeza}`
        + `<form class="clave" id="form-clave"><span class="candado">${icono('candado')}</span>`
        + `<p>${esc(p.texto)}</p>`
        + `<label class="campo"><span class="etiqueta">${t('Clave')}</span><input name="clave" type="password" autocomplete="off" required /></label>`
        + `<p class="error" id="error-clave" hidden>${t('Esa no es la clave.')}</p>`
        + `<button class="boton boton--acento" type="submit">${t('Ver proyecto')}</button>`
        + `<a class="enlace-suave" href="index.html#contacto">${t('Pedir la clave')}</a></form></div>`
        + sigue;
      $('#form-clave').addEventListener('submit', async (e) => {
        e.preventDefault();
        const datos = new TextEncoder().encode(e.target.elements.clave.value);
        const hash = [...new Uint8Array(await crypto.subtle.digest('SHA-256', datos))].map((b) => b.toString(16).padStart(2, '0')).join('');
        if (hash !== p.privado) { $('#error-clave').hidden = false; return; }
        sessionStorage.setItem(llave, hash);
        abrir();
        carruseles();
      });
    } else {
      abrir();
    }

    carruseles();
    addEventListener('resize', carruseles);
    document.addEventListener('scroll', (e) => { if (e.target.classList?.contains('carrusel-pista')) estadoCarrusel(e.target); }, true);

    /* Visor a pantalla completa: todas las imágenes del grupo, una debajo de
       otra, como la vista previa de un PDF en Drive. */
    const dialogo = (idd, clase, etiqueta) => {
      let d = $('#' + idd);
      if (!d) {
        document.body.insertAdjacentHTML('beforeend', `<dialog class="${clase}" id="${idd}" aria-label="${etiqueta}"></dialog>`);
        d = $('#' + idd);
        d.addEventListener('close', () => { // corta el video al cerrar
          if (enPantalla) $$('video[data-auto]', d).forEach((v) => enPantalla.unobserve(v));
          d.innerHTML = '';
        });
      }
      return d;
    };
    function abrirVisor(k, i) {
      const horizontal = horizontales.has(k) && grupos[k].length > 1;
      const d = dialogo('visor', 'visor', t('Imágenes de {x}', { x: p.titulo }));
      d.classList.toggle('visor--horizontal', horizontal);
      d.innerHTML = `<button class="cerrar visor-cerrar" type="button" data-cerrar aria-label="${t('Cerrar')}">${icono('cerrar')}</button>`
        + `<div class="visor-pista">${grupos[k].map((ruta, j) => `<div id="visor-${j}">${lamina(ruta, j, !horizontal && Math.abs(j - i) > 1, true)}</div>`).join('')}</div>`
        + (horizontal ? `<button class="visor-flecha visor-flecha--atras" type="button" data-visor-mover="-1" aria-label="${t('Anterior')}">${icono('atras')}</button>`
          + `<button class="visor-flecha" type="button" data-visor-mover="1" aria-label="${t('Siguiente')}">${icono('flecha')}</button>` : '');
      d.showModal();
      $('#visor-' + i, d).scrollIntoView(horizontal ? { block: 'nearest', inline: 'center' } : { block: 'start' });
      vigilarVideos(d);
    }
    // En el visor horizontal, las flechas (y las del teclado) pasan de a una imagen.
    const moverVisor = (paso) => {
      const pista = $('.visor--horizontal[open] .visor-pista');
      if (!pista) return;
      const hijos = [...pista.children];
      const medio = (h) => h.offsetLeft + h.offsetWidth / 2;
      const centro = pista.scrollLeft + pista.clientWidth / 2;
      const ahora = hijos.reduce((m, h, j) => (Math.abs(medio(h) - centro) < Math.abs(medio(hijos[m]) - centro) ? j : m), 0);
      const destino = hijos[Math.min(hijos.length - 1, Math.max(0, ahora + paso))];
      pista.scrollTo({ left: medio(destino) - pista.clientWidth / 2, behavior: reducido ? 'auto' : 'smooth' });
    };
    function abrirPost(idPost, titulo) {
      const d = dialogo('visor-ig', 'modal modal--ig', titulo);
      d.innerHTML = `<button class="cerrar" type="button" data-cerrar aria-label="${t('Cerrar')}">${icono('cerrar')}</button>`
        + `<iframe src="https://www.instagram.com/p/${idPost}/embed/" title="${esc(titulo)}" allowfullscreen></iframe>`
        + `<a class="enlace-suave" href="https://www.instagram.com/p/${idPost}/" target="_blank" rel="noopener">${t('Abrir en Instagram')} ${icono('externo')}</a>`;
      d.showModal();
    }
    // Un video de YouTube o de Behance de una carpeta (13 dic), en grande.
    function abrirVideo(v, titulo) {
      const d = dialogo('visor-video', 'modal modal--video', titulo);
      const afuera = v.tipo === 'youtube' ? ['https://www.youtube.com/watch?v=' + v.id, t('Abrir en YouTube')] : null;
      d.innerHTML = `<button class="cerrar" type="button" data-cerrar aria-label="${t('Cerrar')}">${icono('cerrar')}</button>`
        + `<div class="modal-video"><iframe src="${urlVideo(v)}" title="${esc(titulo)}" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen></iframe></div>`
        + (afuera ? `<a class="enlace-suave" href="${afuera[0]}" target="_blank" rel="noopener">${afuera[1]} ${icono('externo')}</a>` : '');
      d.showModal();
    }

    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-reproducir]')) reproducir();
      const v = e.target.closest('[data-video]');
      if (v) {
        actual = Number(v.dataset.video);
        $$('[data-video]').forEach((b) => b.setAttribute('aria-pressed', String(b === v)));
        reproducir();
      }
      const a = e.target.closest('[data-visor]');
      if (a) abrirVisor(a.dataset.visor, Number(a.dataset.i));
      const ig = e.target.closest('[data-ig]');
      if (ig) abrirPost(ig.dataset.ig, ig.dataset.titulo);
      const yt = e.target.closest('[data-yt]');
      if (yt) abrirVideo({ tipo: 'youtube', id: yt.dataset.yt }, yt.dataset.titulo);
      const be = e.target.closest('[data-behance]');
      if (be) abrirVideo({ tipo: 'behance', id: be.dataset.behance }, be.dataset.titulo);
      const vm = e.target.closest('[data-visor-mover]');
      if (vm) moverVisor(Number(vm.dataset.visorMover));
      const m = e.target.closest('[data-mover]');
      if (m) {
        const pista = $('.carrusel-pista', m.parentElement);
        pista.scrollBy({ left: Number(m.dataset.mover) * pista.clientWidth * 0.85, behavior: reducido ? 'auto' : 'smooth' });
      }
      const pe = e.target.closest('[data-pestana]');
      if (pe) elegirPestana(pe);
      const lg = e.target.closest('[data-pestana-logo]');
      if (lg) elegirPestana($('#pestana-' + lg.dataset.pestanaLogo));
      // Las campañas de Natuchips: se ve solo la elegida.
      const ca = e.target.closest('[data-campana]');
      if (ca) {
        $$('[data-campana]', ca.parentElement).forEach((b) => {
          const si = b === ca;
          b.setAttribute('aria-pressed', String(si));
          $('#' + b.getAttribute('aria-controls')).hidden = !si;
        });
        carruseles();
      }
      const ma = e.target.closest('[data-marca]');
      if (ma) abrirMarca(ma);
      if (e.target.classList?.contains('visor-pista')) e.target.closest('dialog').close(); // toque fuera de las imágenes
    });
    // Con el teclado, las flechas pasan de una pestaña a otra.
    document.addEventListener('keydown', (e) => {
      if ($('.visor--horizontal[open]') && ['ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
        moverVisor(e.key === 'ArrowLeft' ? -1 : 1);
        return;
      }
      const actual = e.target.closest?.('[data-pestana]');
      if (!actual || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
      const todas = $$('.pestana');
      const i = todas.indexOf(actual);
      const j = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: todas.length - 1 }[e.key];
      e.preventDefault();
      elegirPestana(todas[(j + todas.length) % todas.length], true);
    });
  }

  montarEstructura();
  if (pagina === 'inicio') iniciarInicio();
  if (pagina === 'proyecto') iniciarProyecto();
})();
