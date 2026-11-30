// Contenido del prototipo de byalebri.com, sacado del Behance (behance.net/alebri_)
// y del Instagram de Alejandra. Los textos de cada proyecto describen solo lo que
// se ve en sus láminas; lo que falta (podcast, colaboraciones) va marcado como
// pendiente. Cambios del feedback del 23 nov 2026 en referencia/feedback-2026-11-23/
// y del 24 nov (con su CV) en referencia/feedback-2026-11-24/.
window.ALEBRI = {
  // La portada sale del diseño que hizo en Illustrator (24 nov): una columna
  // amarilla (animación) que baja de arriba abajo y una franja horizontal que
  // se divide en azul (diseño), negro (contenido, con su firma) y rosado (cine).
  // Arriba, en lo blanco, el menú y su frase. Cada bloque es un enlace a su área.
  // Mientras no esté su video, la web lo dibuja con su entrada (sus personajes).
  // Con el video: poner las rutas y medir en su último cuadro dónde cae cada
  // bloque, en % del cuadro: [izquierda, arriba, ancho, alto]. "texto" es dónde
  // va la palabra: [izquierda, arriba] en %, y 'der' si se alinea por la derecha.
  // "titular" es dónde va su frase: [izquierda, arriba, ancho] en %.
  portada: {
    video: { horizontal: '', vertical: '' }, // p. ej. 'video/portada-horizontal.mp4'
    poster: { horizontal: '', vertical: '' }, // su último cuadro, en .webp
    horizontal: {
      diseno: { franja: [0, 47, 58, 45], texto: [56.2, 83.6, 'der'] },
      animacion: { franja: [58, 0, 23, 100], texto: [59.8, 39] },
      cine: { franja: [81, 47, 19, 45], texto: [82.6, 83.6] },
      contenido: { franja: [58, 47, 23, 45], texto: [59.8, 83.6] },
      titular: [4.5, 31.5, 52],
    },
    vertical: {
      diseno: { franja: [0, 52, 50, 34], texto: [46.5, 80.8, 'der'] },
      animacion: { franja: [50, 0, 30, 100], texto: [52.5, 47.2] },
      cine: { franja: [80, 52, 20, 34], texto: [82.5, 80.8] },
      contenido: { franja: [50, 52, 30, 34], texto: [52.5, 80.8] },
      titular: [6, 15, 42],
    },
  },

  areas: {
    diseno: { nombre: 'Diseño', texto: 'Identidad visual, redes sociales, ilustración e impresos.' },
    animacion: { nombre: 'Animación', texto: '2D, tradicional, motion graphics, lyric videos e intros de podcast.' },
    cine: { nombre: 'Cine', texto: 'Cortometrajes, podcast y cápsulas de análisis.' },
    contenido: { nombre: 'Contenido', texto: 'Arte, cultura, reflexiones, lifestyle y colaboraciones.' },
  },
  // Las divisiones de cada área, en el orden en que las mandó (24 nov). Cada
  // proyecto dice en "sub" a cuáles pertenece; los ids no se repiten entre áreas.
  subareas: {
    diseno: { identidad: 'Identidad visual', redes: 'Redes sociales', ilustracion: 'Ilustración', impresos: 'Impresos' },
    animacion: { '2d': '2D', tradicional: 'Tradicional', motion: 'Motion graphics', lyric: 'Lyric videos', 'intro-podcast': 'Intro podcast' },
    cine: { cortometrajes: 'Cortometrajes', 'podcast-cine': 'Podcast', capsulas: 'Cápsulas informativas y análisis' },
    contenido: { arte: 'Arte', cultura: 'Cultura', reflexiones: 'Reflexiones', lifestyle: 'Lifestyle', colaboraciones: 'Colaboraciones' },
  },

  // Cifras de ejemplo: salen de su Behance (marcas del tablero de redes,
  // proyectos publicados, cortos y años desde 2021). Se confirman con ella.
  // Confirmadas por su CV: "más de 5 años de experiencia" y 2 cortos animados
  // (Raíces y El Barril de Amontillado). Aún no decide si este bloque se queda.
  numeros: [
    { valor: 15, texto: 'marcas en redes sociales' },
    { valor: 14, texto: 'proyectos publicados' },
    { valor: 2, texto: 'cortos animados' },
    { valor: 5, texto: 'años creando', prefijo: '+' },
  ],

  // Cada proyecto: "area" es su área principal y "tambien" las otras donde sale
  // (con su etiqueta al lado). "imagenes" son sus láminas en orden: en la ficha
  // van pegadas una debajo de otra, como en Behance. "linkedin" es la URL del
  // post donde habla de él, si lo hay: agrega el botón "Ver en LinkedIn".
  proyectos: [
    {
      id: 'raices', area: 'cine', sub: ['cortometrajes'], titulo: 'Raíces', tipo: 'Cortometraje animado', anio: '2023',
      portada: 'portadas/raices.webp', destacado: true,
      premio: 'Mención Especial · Cortoscopio 2023',
      texto: 'Un corto animado sobre la tala de árboles en Caracas y sus consecuencias para la fauna de la ciudad. Fue selección oficial de Cortoscopio 2023, el concurso de la Unión Europea en Venezuela y Oportunidad AC, y recibió una Mención Especial del jurado en la categoría Juventud y Medio Ambiente.',
      proceso: ['Historia y guion', 'Diseño de personajes', 'Storyboard', 'Rigging y animación en After Effects'],
      video: { tipo: 'youtube', id: 'TQ5DnfnzFUA' },
      extras: [{ tipo: 'behance', id: 'QvHjIcdDuSy' }, { tipo: 'behance', id: 'HfQyxmgNyVg' }],
      imagenes: ['raices/01.webp', 'raices/02.webp', 'raices/03.webp', 'raices/04.webp', 'raices/05.webp', 'raices/06.webp', 'raices/07.webp'],
      herramientas: ['After Effects', 'Illustrator', 'Photoshop'],
      enlaces: [{ texto: 'Ver en YouTube', url: 'https://www.youtube.com/watch?v=TQ5DnfnzFUA' }, { texto: 'Making of en Behance', url: 'https://www.behance.net/gallery/188360267/Raices-Cortometraje-Animado' }],
    },
    {
      id: 'mocachin', area: 'diseno', sub: ['identidad'], titulo: 'Mocachín', tipo: 'Identidad visual', anio: '2026',
      portada: 'portadas/mocachin.webp', destacado: true,
      texto: 'Manual de identidad para una marca de café: del brief y el moodboard al logo, sus mascotas Mike y Jessy, la paleta, las tipografías y las aplicaciones en vasos, empaques y bolsas.',
      proceso: ['Brief y moodboard', 'Concepto y mascotas', 'Logo, colores y tipografías', 'Aplicaciones'],
      imagenes: ['mocachin/01.webp', 'mocachin/02.webp', 'mocachin/03.webp', 'mocachin/04.webp', 'mocachin/05.webp', 'mocachin/06.webp'],
      herramientas: ['Illustrator', 'Photoshop'],
      enlaces: [{ texto: 'Ver en Behance', url: 'https://www.behance.net/gallery/248088163/mocachin' }],
    },
    {
      id: 'lcp', area: 'diseno', sub: ['identidad'], titulo: 'LCP · Liga Venezolana de Clubes de Pickleball', tituloCorto: 'LCP Pickleball', tipo: 'Identidad visual', anio: '2024',
      portada: 'portadas/lcp.webp',
      texto: 'Identidad para la Liga Venezolana de Clubes de Pickleball: concepto, paleta, tipografías, versiones del logo y sus aplicaciones en redes sociales, credenciales y merch.',
      proceso: ['Concepto', 'Paleta y tipografías', 'Aplicaciones en redes', 'Mockups y usos indebidos'],
      imagenes: ['lcp/01.webp', 'lcp/02.webp', 'lcp/03.webp', 'lcp/04.webp', 'lcp/05.webp', 'lcp/06.webp'],
      herramientas: ['Illustrator', 'Photoshop'],
      enlaces: [{ texto: 'Ver en Behance', url: 'https://www.behance.net/gallery/207706993/Diseno-de-Identidad-Visual-LCP' }],
    },
    {
      id: 'redes-sociales', area: 'diseno', sub: ['redes'], titulo: 'Redes sociales para 15 marcas', tituloCorto: 'Redes sociales', tipo: 'Social media', anio: '2024',
      portada: 'portadas/redes-sociales.webp', destacado: true,
      texto: 'Contenido para redes de 15 marcas: con la agencia Debar Inc. (Churromania, Aropharma, Dingo, Cetaphil, Point 4 Padel, Laboratorios Vincenti y Maalu), como diseñadora in-house de La Cocina Pickleball y por mi cuenta (Cones Group, Ginecosmética y profesionales de la salud y los seguros).',
      proceso: ['Parrillas', 'Carruseles', 'Historias', 'Campañas'],
      video: { tipo: 'behance', id: 'AWpDrmDMsum' },
      imagenes: ['redes-sociales/01.webp', 'redes-sociales/02.webp', 'redes-sociales/03.webp', 'redes-sociales/04.webp', 'redes-sociales/05.webp', 'redes-sociales/06.webp', 'redes-sociales/07.webp', 'redes-sociales/08.webp'],
      herramientas: ['Photoshop', 'Illustrator', 'Lightroom'],
      enlaces: [
        { texto: 'Ver en Behance', url: 'https://www.behance.net/gallery/189150245/Social-Media-Design' },
        { texto: 'La Cocina Pickleball', url: 'https://www.instagram.com/lacocina.pickleball/' },
      ],
    },
    {
      id: 'barril', area: 'cine', sub: ['cortometrajes'], titulo: 'El Barril de Amontillado', tipo: 'Cortometraje animado', anio: '2023',
      portada: 'portadas/barril.webp',
      texto: 'Corto animado en equipo basado en el cuento de Edgar Allan Poe: adaptación a guion, guion técnico, storyboard, fondos, diseño de personajes, rigging y animación.',
      proceso: ['Guion y guion técnico', 'Storyboard', 'Fondos y personajes', 'Rigging, animación y edición'],
      video: { tipo: 'youtube', id: 'RP6w4X-jmvk' },
      extras: [{ tipo: 'behance', id: 'C3S53KBJSGP' }, { tipo: 'behance', id: '7iVcgnHGSzE' }],
      imagenes: ['barril/01.webp', 'barril/02.webp', 'barril/03.webp', 'barril/04.webp', 'barril/05.webp'],
      herramientas: ['After Effects', 'Illustrator', 'Photoshop'],
      enlaces: [{ texto: 'Ver en YouTube', url: 'https://www.youtube.com/watch?v=RP6w4X-jmvk' }, { texto: 'Making of en Behance', url: 'https://www.behance.net/gallery/175283777/El-Barril-de-Amontillado-Cortometraje-Animado' }],
    },
    {
      id: 'demo-reel', area: 'animacion', sub: ['2d'], titulo: 'Demo reel', tipo: 'Animación 2D y 3D', anio: '2023',
      portada: 'portadas/demo-reel.webp', destacado: true,
      texto: 'Una selección de mi animación en 2D y 3D.',
      video: { tipo: 'behance', id: '8UMvPCorUIE' },
      herramientas: ['Autodesk Maya', 'After Effects', 'Illustrator', 'Photoshop'],
      enlaces: [{ texto: 'Ver en Behance', url: 'https://www.behance.net/gallery/177248039/Demo-Reel-Animacion' }],
    },
    {
      id: 'intros', area: 'animacion', sub: ['intro-podcast'], titulo: 'Intros animadas', tipo: 'Motion graphics', anio: '2021',
      portada: 'portadas/intro-negocio-de-la-vida.webp',
      texto: 'Intros animadas para el podcast El Negocio de la Vida y para Energía que Cura.',
      video: { tipo: 'behance', id: 'R5VxTqSF6_B' },
      extras: [{ tipo: 'behance', id: 'Ts9NPTPPXYy' }],
      herramientas: ['After Effects', 'Illustrator'],
      enlaces: [
        { texto: 'El Negocio de la Vida en Behance', url: 'https://www.behance.net/gallery/126431985/Intro-Animada-El-Negocio-de-la-Vida-Podcast' },
        { texto: 'Energía que Cura en Behance', url: 'https://www.behance.net/gallery/126432731/Intro-Animada-Energia-que-Cura' },
      ],
    },
    {
      id: 'lyric-videos', area: 'animacion', tambien: ['contenido'], sub: ['lyric', 'arte'], titulo: 'Lyric videos', tipo: 'Ilustración y animación', anio: '2021',
      portada: 'portadas/lyric-videos.webp',
      texto: 'Cuatro lyric videos ilustrados y animados.',
      video: { tipo: 'behance', id: '-BIgjXMJYeg' },
      extras: [{ tipo: 'behance', id: 'BzEPq6wwii4' }, { tipo: 'behance', id: 'VgcNBCMX6ZM' }, { tipo: 'behance', id: 'P2B6Qeevnai' }],
      herramientas: ['After Effects', 'Illustrator', 'Photoshop'],
      enlaces: [{ texto: 'Ver en Behance', url: 'https://www.behance.net/gallery/126506403/Lyric-Videos' }],
    },
    {
      id: 'outline', area: 'diseno', sub: ['identidad'], titulo: 'OUTLINE', tipo: 'Identidad visual', anio: '2022',
      portada: 'portadas/outline.webp',
      texto: 'Identidad para una marca de franelas estampadas: concepto, logo, paleta, elementos gráficos, stickers, tarjetas de agradecimiento y etiquetas de tela.',
      proceso: ['Concepto y logo', 'Paleta y elementos gráficos', 'Redes sociales', 'Papelería y etiquetas'],
      imagenes: ['outline/01.webp', 'outline/02.webp', 'outline/03.webp', 'outline/04.webp', 'outline/05.webp', 'outline/06.webp'],
      herramientas: ['Illustrator'],
      enlaces: [{ texto: 'Ver en Behance', url: 'https://www.behance.net/gallery/136877679/OUTLINE' }],
    },
    {
      id: 'uma', area: 'diseno', sub: ['ilustracion'], titulo: 'Mascota UMA · Búho', tituloCorto: 'Mascota UMA', tipo: 'Ilustración · mascota', anio: '2021',
      portada: 'portadas/uma.webp',
      texto: 'Un búho como mascota de la UMA: paleta, poses y aplicaciones en calcomanías, chapas, hoodies, gorras y termos.',
      proceso: ['Personaje y paleta', 'Poses', 'Aplicaciones'],
      imagenes: ['uma/01.webp', 'uma/02.webp', 'uma/03.webp', 'uma/04.webp', 'uma/05.webp', 'uma/06.webp'],
      herramientas: ['Illustrator', 'Photoshop'],
      enlaces: [{ texto: 'Ver en Behance', url: 'https://www.behance.net/gallery/126435623/Mascota-UMA-Buho' }],
    },
    {
      id: 'bake-the-cake', area: 'diseno', sub: ['identidad', 'ilustracion'], titulo: 'Bake The Cake', tipo: 'Rebranding y menú ilustrado', anio: '2021',
      portada: 'portadas/bake-the-cake.webp',
      texto: 'Rebranding de una pastelería —isotipo, paleta, tipografías y empaques— y su menú ilustrado, con cada torta dibujada.',
      proceso: ['Rebranding', 'Paleta y tipografías', 'Empaques', 'Menú ilustrado'],
      imagenes: ['bake-the-cake/01.webp', 'bake-the-cake/02.webp', 'bake-the-cake/03.webp', 'bake-the-cake/04.webp', 'bake-the-cake/05.webp', 'bake-the-cake/06.webp', 'bake-the-cake/07.webp'],
      herramientas: ['Illustrator', 'Photoshop'],
      enlaces: [
        { texto: 'Rebranding en Behance', url: 'https://www.behance.net/gallery/126313065/Bake-The-Cake-Rebranding' },
        { texto: 'Menú en Behance', url: 'https://www.behance.net/gallery/126432389/Menu-Ilustrado-Bake-The-Cake' },
      ],
    },
    {
      // Por contrato no puede mostrarlo en público: tarjeta con clave.
      // En el prototipo la clave se revisa en el navegador; al lanzar, la ficha
      // y sus imágenes van protegidas en el servidor (PHP en Hostinger).
      id: 'natuchips', area: 'diseno', titulo: 'Natuchips', tipo: 'Proyecto privado', anio: '',
      // Clave de prueba: "natuchips" (va su SHA-256, no la clave).
      privado: 'e8886b9ff6535aa39b8cccc9bb1f81ccedf9b74dcf71341392c91fd23d75dced', pendiente: 'Material por agregar',
      texto: 'Por contrato, este trabajo no se muestra en público. Si quieres verlo, escríbeme y te paso la clave.',
    },
    {
      id: 'negozoo', area: 'cine', sub: ['cortometrajes'], titulo: 'Negozoo', tipo: 'Documental', anio: '2019',
      pendiente: 'Enlace de YouTube por agregar',
      texto: 'Documental. El video se agrega cuando me pases el enlace.',
    },
    {
      id: 'hidden-moves', area: 'cine', sub: ['cortometrajes'], titulo: 'Hidden Moves', tipo: 'Corto experimental 3D', anio: '2017',
      pendiente: 'Enlace de YouTube por agregar',
      texto: 'Corto experimental en 3D. El video se agrega cuando me pases el enlace.',
    },
    {
      id: 'lyric-conciertos', area: 'animacion', tambien: ['contenido'], sub: ['lyric', 'arte'], titulo: 'Lyric videos de conciertos', tipo: 'Lyric videos', anio: '',
      pendiente: 'Videos por agregar',
      texto: 'Los dos lyric videos que hice para conciertos. Se agregan cuando me los pases.',
    },
    {
      id: 'podcast', area: 'contenido', tambien: ['cine'], sub: ['podcast-cine', 'cultura'], titulo: 'Quemadito Podcast', tituloCorto: 'Quemadito', tipo: 'Podcast en video · co-creadora y host', anio: '2025',
      portada: 'redes/podcast.webp', vertical: true, pendiente: 'Episodios y enlaces por agregar',
      texto: 'Quemadito es el podcast que co-creé y conduzco desde febrero de 2025: episodios dedicados al análisis, el disfrute y la difusión del cine. Me encargo de la conceptualización, la producción, la identidad gráfica y la estrategia de contenido, e investigo cada película desde una mirada analítica y de autor.',
      enlaces: [{ texto: 'Ver en Instagram', url: 'https://www.instagram.com/byalebri/' }],
    },
    {
      id: 'golden', area: 'contenido', sub: ['colaboraciones'], titulo: 'Golden', tipo: 'Colaboración con marca', anio: '',
      pendiente: 'Video por agregar',
      texto: 'Contenido que hicimos con Golden. El video se agrega cuando me lo pases.',
    },
    {
      id: 'los-costillas', area: 'contenido', sub: ['colaboraciones'], titulo: 'Los Costillas', tipo: 'Colaboración con marca', anio: '',
      pendiente: 'Video por agregar',
      texto: 'Contenido que hicimos con Los Costillas. El video se agrega cuando me lo pases.',
    },
    {
      id: 'monteavila', area: 'contenido', sub: ['colaboraciones'], titulo: 'Universidad Monteávila', tipo: 'Colaboración', anio: '',
      pendiente: 'Video por agregar',
      texto: 'Contenido que hicimos con la Universidad Monteávila. El video se agrega cuando me pases el enlace.',
    },
    {
      id: 'tiktok', area: 'contenido', sub: ['lifestyle'], titulo: 'TikTok', tipo: 'Lifestyle · mi día a día', anio: '',
      pendiente: 'Usuario por agregar',
      texto: 'Una ventana a mi vida en el día a día. Se agrega cuando me pases tu usuario.',
    },
  ],

  // Reconocimientos: de su CV (24 nov). La selección oficial de Cortoscopio sale
  // de su Behance. Faltan sus fotos de los reconocimientos.
  premios: [
    { titulo: 'Shortlist Digital', detalle: 'Young Lions Cannes Venezuela · 2026', texto: 'Mi primera vez participando', area: 'animacion' },
    { titulo: 'Mención Especial', detalle: 'Cortoscopio 2023 · Raíces', texto: 'Unión Europea en Venezuela · Juventud y Medio Ambiente', area: 'cine' },
    { titulo: 'Selección oficial', detalle: 'Cortoscopio 2023', texto: 'Unión Europea en Venezuela y Oportunidad AC', area: 'cine' },
    { titulo: 'Cum laude', detalle: 'Universidad Monteávila · 2019–2023', texto: 'Licenciatura en Comunicación Social · 4.º lugar de la promoción', area: 'contenido' },
    { titulo: 'Ganadora', detalle: 'Diseño de mascota · Universidad Monteávila · 2020', texto: '', area: 'diseno' },
  ],

  // Experiencia: el timeline de su CV (24 nov), del más reciente al más viejo.
  // En Amarillo Creative Lab su cargo es para Natuchips: por contrato no se
  // nombra aquí hasta que ella confirme qué puede ser público.
  experiencia: [
    { lugar: 'Amarillo Creative Lab', rol: 'Lead Graphic Designer · remoto', fechas: 'Jun 2025 – actualidad', detalle: 'Diseño para marcas de consumo masivo en medios digitales, impresos y BTL. Proyectos creativos y piezas gráficas para Lays, Magnum, Maizoritos, KIA, Club Social, Kraft y DeTodito, entre otras.' },
    { lugar: 'Quemadito Podcast', rol: 'Co-creadora y host · proyecto propio', fechas: 'Feb 2025 – actualidad', detalle: 'Concepto, producción, identidad gráfica y estrategia de contenido de un podcast sobre cine.' },
    { lugar: 'La Cocina Pickleball', rol: 'Lead Graphic Designer · híbrido', fechas: 'Oct 2023 – Ene 2025', detalle: 'Identidad visual 360 del primer torneo DUPR Nationals en Venezuela (más de 300 participantes), identidad de la Liga de Clubes de Pickleball (LCP) y contenido para redes.' },
    { lugar: 'Debar Inc.', rol: 'Diseñadora gráfica junior · antes, pasante de producción y diseño', fechas: 'Ago 2022 – Sep 2023', detalle: 'Piezas gráficas y animadas con motion graphics, edición de video y fotografía para Churromania, Cetaphil, Yummy, Aropharma y Laboratorios Vincenti. Guiones, storyboards y moodboards para producciones.' },
  ],

  // Programas: sin nivel (24 nov: "voy a quitar lo del nivel"). Lista de su CV
  // más Maya, que nombró en su audio del 23 nov. Ella va a cambiar el título.
  habilidades: ['Illustrator', 'Photoshop', 'After Effects', 'Premiere', 'Autodesk Maya', 'Canva', 'CapCut'],
  idiomas: [
    { nombre: 'Español', nivel: 'nativo' },
    { nombre: 'Inglés', nivel: 'C1' },
    { nombre: 'Italiano', nivel: 'A1' },
  ],

  redes: [
    { nombre: 'Instagram', usuario: '@byalebri', url: 'https://www.instagram.com/byalebri/' },
    { nombre: 'TikTok', usuario: 'usuario por confirmar', url: '' },
    { nombre: 'Behance', usuario: 'alebri_', url: 'https://www.behance.net/alebri_' },
    { nombre: 'LinkedIn', usuario: 'alebri', url: 'https://ve.linkedin.com/in/alebri' },
  ],
};
