// Contenido del prototipo de byalebri.com, sacado del Behance (behance.net/alebri_),
// del Instagram de Alejandra y de lo que ella nos fue mandando. Los textos de cada
// proyecto describen solo lo que se ve en su material; lo que falta va marcado
// como pendiente. Su feedback está en referencia/feedback-2026-11-23/, -11-24/
// (con su CV), -12-10/ (audios del 4 dic, enlaces y su video de portada) y -12-12/
// (audios del 11 dic y su carpeta de Drive con las láminas completas).
window.ALEBRI = {
  // La portada es su video (4 dic): la columna amarilla baja, entran el azul y el
  // rosado, sale su frase y su firma se escribe en el negro. Se reproduce una vez
  // y se queda en el último cuadro. Las posiciones están medidas en ese cuadro,
  // en % del cuadro: franja = [izquierda, arriba, ancho, alto]; texto = dónde va la
  // palabra [izquierda, arriba] y 'der' si se alinea por la derecha; titular = su
  // frase [izquierda, arriba, ancho] (con video la frase ya está en el video).
  // Sin video para pantallas angostas (todavía no hay versión vertical), la web
  // dibuja su diseño de bloques con una entrada animada.
  portada: {
    video: { horizontal: 'video/portada-horizontal.mp4', vertical: 'video/portada-vertical.mp4' },
    poster: { horizontal: 'img/marca/portada-final.webp', vertical: 'img/marca/portada-final-vertical.webp' },
    // 24 dic: en inglés, sus videos en inglés (mismas franjas, medidas iguales).
    videoEn: { horizontal: 'video/portada-horizontal-en.mp4', vertical: 'video/portada-vertical-en.mp4' },
    posterEn: { horizontal: 'img/marca/portada-final-en.webp', vertical: 'img/marca/portada-final-vertical-en.webp' },
    horizontal: {
      diseno: { franja: [0, 45.23, 55.34, 51.16], texto: [53.2, 87.4, 'der'] },
      animacion: { franja: [55.34, 0, 25.42, 100], texto: [57.1, 37.4] },
      cine: { franja: [80.76, 45.23, 19.24, 51.16], texto: [82.5, 87.4] },
      contenido: { franja: [55.34, 45.23, 25.42, 51.16], texto: [57.1, 87.4] },
      titular: [3.75, 23.6, 52],
    },
    // 23 dic: medida en el último cuadro de su video vertical (las palabras, a la
    // misma distancia de los bordes que en el horizontal).
    vertical: {
      diseno: { franja: [0, 61.98, 42.13, 28.7], texto: [38.3, 85.7, 'der'] },
      animacion: { franja: [42.13, 0, 33.33, 100], texto: [45.2, 57.6] },
      cine: { franja: [75.46, 61.98, 24.54, 28.7], texto: [78.7, 85.7] },
      contenido: { franja: [42.13, 61.98, 33.33, 28.7], texto: [45.2, 85.7] },
      titular: [5, 26, 36],
    },
  },

  areas: {
    diseno: { nombre: 'Diseño', texto: 'Identidad visual, redes sociales, ilustración, impresos y BTL.' },
    animacion: { nombre: 'Animación', texto: '2D, 3D, tradicional, motion graphics, lyric videos e intros de podcast.' },
    cine: { nombre: 'Cine', texto: 'Cortometrajes, documentales, podcast y cápsulas de análisis.' },
    contenido: { nombre: 'Contenido', texto: 'Arte, cultura, reflexiones, lifestyle y colaboraciones.' },
  },
  // Las divisiones de cada área, en el orden en que las mandó (24 nov). Cada
  // proyecto dice en "sub" a cuáles pertenece; los ids no se repiten entre áreas.
  // 10 dic: "Impresos" pasa a un nombre que abarque impresos, POP, trade
  // marketing, punto de venta, eventos y activaciones (propuesta: "Impresos y
  // BTL", falta su OK). "3D" y "Documentales" salen de cómo etiquetó Hidden
  // Moves (animación 3D) y Negozoo (documental).
  subareas: {
    diseno: { identidad: 'Identidad visual', redes: 'Redes sociales', ilustracion: 'Ilustración', impresos: 'Impresos y BTL' },
    animacion: { '2d': '2D', '3d': '3D', tradicional: 'Tradicional', motion: 'Motion graphics', lyric: 'Lyric videos', 'intro-podcast': 'Intro podcast' },
    cine: { cortometrajes: 'Cortometrajes', documentales: 'Documentales', 'podcast-cine': 'Podcast', capsulas: 'Cápsulas informativas y análisis' },
    // 23 dic: sin TikTok, "Lifestyle" se quedó sin proyectos y sale de los filtros.
    contenido: { arte: 'Arte', cultura: 'Cultura', reflexiones: 'Reflexiones', colaboraciones: 'Colaboraciones' },
  },

  // Cifras: "+7 años" y los cortometrajes los confirmó el 4 dic (4 animados:
  // El Barril de Amontillado, Raíces, Caramelín y Hidden Moves; y 2 documentales:
  // Negozoo y Las Evas). 22 dic: sale "proyectos publicados" y las marcas son las
  // de la lista de abajo (las cuenta la web), con sus logos a la izquierda.
  // Marcas con las que he trabajado. Su logo es una silueta en img/marcas/<id>.png
  // que la web pinta del color del texto. 23 dic: en el orden que dijo; salen
  // Amarillo y Natuchips (su contrato no le deja usar esos logos sin permiso por
  // escrito; Magnum tampoco va) y entra Mocachín. Los logos de Amarillo y Natuchips
  // quedan en referencia/feedback-2026-12-22/logos/ para cuando tenga el permiso.
  marcas: [
    { id: 'los-costillas', nombre: 'Los Costillas' },
    { id: 'golden', nombre: 'Golden' },
    { id: 'uma', nombre: 'Universidad Monteávila' },
    { id: 'la-cocina', nombre: 'La Cocina Pickleball' },
    { id: 'lcp', nombre: 'LCP · Liga Venezolana de Clubes de Pickleball' },
    { id: 'churromania', nombre: 'Churromania' },
    { id: 'vincenti', nombre: 'Laboratorios Vincenti' },
    { id: 'aropharma', nombre: 'Aropharma' },
    { id: 'bake-the-cake', nombre: 'Bake the Cake' },
    { id: 'outline', nombre: 'Outline' },
    { id: 'souvenir', nombre: 'Souvenir' },
    { id: 'point4padel', nombre: 'Point 4 Padel' },
    { id: 'debar', nombre: 'Debar Inc.' },
    { id: 'mocachin', nombre: 'Mocachín' },
  ],

  numeros: [
    { marcas: true, texto: 'marcas con las que he trabajado' },
    { valor: 7, texto: 'años creando', prefijo: '+' },
    { valor: 4, texto: 'cortometrajes animados' },
    { valor: 2, texto: 'documentales' },
  ],

  // Cada proyecto: "area" es su área principal y "tambien" las otras donde sale.
  // "plantilla" elige cómo se arma su ficha:
  //  - (sin plantilla): video arriba, texto y sus láminas pegadas, como en Behance.
  //  - 'identidad': texto a la izquierda; a la derecha, botones arriba (a la
  //    altura de la etiqueta del área) y, debajo, lo del botón elegido: sus dos
  //    primeras láminas y un carrusel con el resto. Un clic abre el visor a
  //    pantalla completa. Los botones salen de "pestanas" [{ id, titulo,
  //    imagenes | video | pendiente, forma: 'grilla', destacadas }]; si no hay,
  //    queda uno solo, "Identidad visual", con "imagenes" (y "secciones").
  //    El botón elegido queda en el enlace (#redes-sociales). 13 dic: un botón
  //    también puede llevar el video del proyecto (reproductor: true, los
  //    cortos), publicaciones de Instagram ("ig", o una ya abierta en
  //    "igAbierto") o clips de su proceso ("videos", como las piezas de una
  //    carpeta).
  //  - 'lado': el título con lo que hizo al lado; a la izquierda el video y a la
  //    derecha sus láminas o publicaciones (los videos de Instagram). Con
  //    "paginas", a la izquierda van esas páginas en grande, de a una; con
  //    "igLado", a la derecha va ese post ya abierto (Ilustración con la UMA).
  //  - 'carpeta' (13 dic): el texto al lado del título y, a todo el ancho, las
  //    piezas por secciones: "bloques" [{ titulo, forma: 'horizontal', items }].
  //    Cada pieza es { ig | youtube | behance (con su imagen en "img"), texto,
  //    nota, encuadre } y se abre ahí mismo. Debajo, "Ver más contenido" con los
  //    enlaces. Con "video" (Quemadito), el video va a la izquierda y las
  //    secciones a la derecha.
  //  - 'marcas': redes sociales en cuadrícula: un botón por marca y, al tocarlo,
  //    se despliegan debajo sus publicaciones en un carrusel.
  // "alias": las direcciones viejas de proyectos que ahora van dentro de una
  // carpeta (proyecto.html?p=the-one abre los lyric videos).
  // "ig" son publicaciones de Instagram: su miniatura está en img/ig/<código>.webp
  // y al tocarla se abre la publicación. El año de esas publicaciones sale de la
  // fecha en que se publicaron.
  proyectos: [
    {
      // 13 dic: los cortos van como LCP: el texto a la izquierda y, a la derecha,
      // un botón para el corto y otro para su proceso (las láminas de su portafolio).
      // 23 dic: sus textos.
      id: 'raices', area: 'cine', tambien: ['animacion'], sub: ['cortometrajes', '2d'], titulo: 'Raíces', tipo: 'Cortometraje animado 2D', anio: '2023', plantilla: 'identidad',
      portada: 'portadas/raices.webp', destacado: true,
      premio: 'Mención Especial · Cortoscopio 2023',
      texto: 'Cortometraje animado en 2D que busca visibilizar una grave problemática ambiental en Caracas: la tala indiscriminada e irresponsable de árboles.\n\nSelección oficial de Cortoscopio 2023, concurso de cortometrajes de la Unión Europea, donde recibió una Mención Especial del Jurado en la categoría Juventud y Medio Ambiente.',
      proceso: ['Historia y guion', 'Diseño de personajes', 'Storyboard', 'Rigging', 'Animación en After Effects', 'Montaje y musicalización', 'Diseño gráfico del póster'],
      video: { tipo: 'youtube', id: 'TQ5DnfnzFUA' },
      pestanas: [
        { id: 'cortometraje', titulo: 'Cortometraje', reproductor: true },
        { id: 'proceso', titulo: 'Proceso', imagenes: ['raices/01.webp', 'raices/02.webp', 'raices/03.webp', 'raices/04.webp', 'raices/05.webp', 'raices/06.webp', 'raices/07.webp', 'raices/08.webp', 'raices/09.webp', 'raices/10.webp'],
          // Los clips de su making of en Behance (antes salían como "Video 2" y "Video 3" debajo del corto).
          videos: [
            { behance: 'QvHjIcdDuSy', img: 'behance/QvHjIcdDuSy.webp', texto: 'Primera prueba de animación y resultado final' },
            { behance: 'HfQyxmgNyVg', img: 'behance/HfQyxmgNyVg.webp', texto: 'Del storyboard al resultado final' },
          ] },
      ],
      herramientas: ['After Effects', 'Illustrator', 'Photoshop'],
      enlaces: [{ texto: 'Ver en YouTube', url: 'https://www.youtube.com/watch?v=TQ5DnfnzFUA' }, { texto: 'Making of en Behance', url: 'https://www.behance.net/gallery/188360267/Raices-Cortometraje-Animado' }],
    },
    {
      id: 'mocachin', area: 'diseno', sub: ['identidad'], titulo: 'Mocachín', tipo: 'Identidad visual', anio: '2025', plantilla: 'identidad',
      portada: 'portadas/mocachin.webp', destacado: true,
      texto: 'Diseño de identidad visual para un proyecto de cafetería de especialidad en México, con una propuesta innovadora, accesible y acogedora.',
      proceso: ['Brief y moodboard', 'Concepto y diseño de logo y mascotas', 'Colores y tipografías', 'Aplicaciones'],
      imagenes: ['mocachin/01.webp', 'mocachin/02.webp', 'mocachin/03.webp', 'mocachin/04.webp', 'mocachin/05.webp', 'mocachin/06.webp', 'mocachin/07.webp', 'mocachin/08.webp', 'mocachin/09.webp', 'mocachin/10.webp', 'mocachin/11.webp', 'mocachin/12.webp', 'mocachin/13.webp', 'mocachin/14.webp', 'mocachin/15.webp'],
      herramientas: ['Illustrator', 'Photoshop'],
      enlaces: [{ texto: 'Ver en Behance', url: 'https://www.behance.net/gallery/248088163/mocachin' }],
    },
    {
      // 11 dic: las marcas en cuadrícula, una al lado de la otra y en su orden;
      // al tocar una se despliega abajo una fila con sus publicaciones, chiquitas
      // y sin mockups de teléfono. Mientras ella elige las mejores, cada marca
      // muestra las que se recortaron de sus láminas de "social media" (Drive).
      // Dingo, Maalu y los profesionales de la salud quedan fuera porque no están
      // en su lista. 14 dic: Cetaphil sale (solo tenía esos 3 posts).
      // 23 dic: su texto (con lo de la propiedad intelectual de Amarillo y Debar).
      id: 'redes-sociales', area: 'diseno', sub: ['redes'], titulo: 'Redes sociales', tipo: 'Social media · por marca', anio: '2022–2027', plantilla: 'marcas',
      portada: 'portadas/redes-sociales.webp', destacado: true,
      texto: 'Diseño y producción de contenido digital para redes sociales, tanto en formatos estáticos como animados, adaptados a la identidad visual y las necesidades de comunicación de cada marca.\n\nLos proyectos realizados bajo la propiedad intelectual de Amarillo Creative Lab y Debar Inc. están identificados respectivamente en cada marca. También se incluyen trabajos freelance y proyectos desarrollados en equipos de diseño in-house.',
      marcas: [
        { nombre: 'Natuchips', con: 'Amarillo Creative Lab', ver: 'natuchips', privado: true },
        { nombre: 'La Cocina Pickleball', con: 'In-house', imagenes: ['redes-sociales/la-cocina-01.webp', 'redes-sociales/la-cocina-02.webp', 'redes-sociales/la-cocina-03.webp', 'redes-sociales/la-cocina-04.webp', 'redes-sociales/la-cocina-05.webp', 'redes-sociales/la-cocina-06.webp', 'redes-sociales/la-cocina-07.webp', 'redes-sociales/la-cocina-08.webp', 'redes-sociales/la-cocina-09.webp', 'redes-sociales/la-cocina-10.webp', 'redes-sociales/la-cocina-11.webp'], ver: 'la-cocina' },
        { nombre: 'LCP · Liga de Clubes de Pickleball', con: 'La Cocina Pickleball', imagenes: ['redes-sociales/lcp-12.webp', 'redes-sociales/lcp-13.webp', 'redes-sociales/lcp-14.webp', 'redes-sociales/lcp-08.webp', 'redes-sociales/lcp-06.webp', 'redes-sociales/lcp-09.webp', 'redes-sociales/lcp-10.webp', 'redes-sociales/lcp-11.webp', 'redes-sociales/lcp-03.webp', 'redes-sociales/lcp-02.webp', 'redes-sociales/lcp-01.webp', 'redes-sociales/lcp-04.webp', 'redes-sociales/lcp-07.webp', 'redes-sociales/lcp-05.webp'], ver: 'lcp' },
        { nombre: 'Universidad Monteávila', con: 'Por mi cuenta', ver: 'uma', imagenes: ['uma/redes-01.webp', 'uma/redes-02.webp', 'uma/redes-03.webp', 'uma/redes-04.webp', 'uma/redes-05.webp', 'uma/redes-06.webp'] },
        { nombre: 'Churromania', con: 'Debar Inc.', imagenes: ['redes-sociales/churromania-01.webp', 'redes-sociales/churromania-02.webp', 'redes-sociales/churromania-03.webp', 'redes-sociales/churromania-04.webp', 'redes-sociales/churromania-05.webp', 'redes-sociales/churromania-06.webp', 'redes-sociales/churromania-07.webp'] },
        { nombre: 'Aropharma', con: 'Debar Inc.', imagenes: ['redes-sociales/aropharma-01.webp', 'redes-sociales/aropharma-02.webp', 'redes-sociales/aropharma-03.webp', 'redes-sociales/aropharma-04.webp', 'redes-sociales/aropharma-05.webp', 'redes-sociales/aropharma-06.webp', 'redes-sociales/aropharma-07.webp', 'redes-sociales/aropharma-08.webp', 'redes-sociales/aropharma-09.webp'] },
        { nombre: 'Point 4 Padel', con: 'Debar Inc.', imagenes: ['redes-sociales/point4padel-reel.mp4', 'redes-sociales/point4padel-01.webp', 'redes-sociales/point4padel-02.webp', 'redes-sociales/point4padel-03.webp', 'redes-sociales/point4padel-04.webp', 'redes-sociales/point4padel-05.webp', 'redes-sociales/point4padel-06.webp', 'redes-sociales/point4padel-07.webp', 'redes-sociales/point4padel-08.webp'] },
        { nombre: 'Laboratorios Vincenti', con: 'Debar Inc.', imagenes: ['redes-sociales/vincenti-04.webp', 'redes-sociales/vincenti-musica-1.mp4', 'redes-sociales/vincenti-musica-2.mp4', 'redes-sociales/vincenti-musica-3.mp4', 'redes-sociales/vincenti-05.webp', 'redes-sociales/vincenti-01.webp', 'redes-sociales/vincenti-02.webp', 'redes-sociales/vincenti-03.webp'] },
      ],
      herramientas: ['Photoshop', 'Illustrator', 'Lightroom'],
      enlaces: [{ texto: 'Ver en Behance', url: 'https://www.behance.net/gallery/189150245/Social-Media-Design' }],
    },
    {
      // Una marca con varios trabajos: identidad y redes. 11 dic: arriba de las
      // láminas, una pestaña por trabajo (la elegida se pinta del color del área).
      // 23 dic: sus textos.
      id: 'lcp', area: 'diseno', sub: ['identidad', 'redes'], titulo: 'LCP · Liga Venezolana de Clubes de Pickleball', tituloCorto: 'LCP Pickleball', tipo: 'Identidad visual', anio: '2024', plantilla: 'identidad',
      portada: 'portadas/lcp.webp',
      texto: 'Diseño y desarrollo de la identidad visual de la primera liga de clubes de pickleball de Venezuela, que organizó el primer torneo interclubes del país. El proyecto abarcó desde la conceptualización de la marca hasta el desarrollo de su comunicación gráfica en redes sociales y aplicaciones impresas para el torneo.',
      proceso: ['Brief y moodboard', 'Concepto y diseño de logo', 'Colores y tipografías', 'Aplicaciones'],
      // Su manual completo de Drive (sin la lámina de cierre, que trae su teléfono).
      // Las dos láminas de "Materiales digitales / RRSS" van en su pestaña.
      pestanas: [
        { id: 'identidad-visual', titulo: 'Identidad visual', imagenes: ['lcp/01.webp', 'lcp/02.webp', 'lcp/03.webp', 'lcp/04.webp', 'lcp/05.webp', 'lcp/06.webp', 'lcp/07.webp', 'lcp/08.webp', 'lcp/09.webp', 'lcp/10.webp'] },
        { id: 'redes-sociales', titulo: 'Redes sociales', destacadas: 2, imagenes: ['lcp/redes-01.webp', 'lcp/redes-02.webp'], posts: ['redes-sociales/lcp-12.webp', 'redes-sociales/lcp-13.webp', 'redes-sociales/lcp-14.webp', 'redes-sociales/lcp-08.webp', 'redes-sociales/lcp-06.webp', 'redes-sociales/lcp-09.webp', 'redes-sociales/lcp-10.webp', 'redes-sociales/lcp-11.webp', 'redes-sociales/lcp-03.webp', 'redes-sociales/lcp-02.webp', 'redes-sociales/lcp-01.webp', 'redes-sociales/lcp-04.webp', 'redes-sociales/lcp-07.webp', 'redes-sociales/lcp-05.webp'] },
      ],
      herramientas: ['Illustrator', 'Photoshop'],
      enlaces: [{ texto: 'Ver en Behance', url: 'https://www.behance.net/gallery/207706993/Diseno-de-Identidad-Visual-LCP' }, { texto: 'Instagram · @pickleball.lcp', url: 'https://www.instagram.com/pickleball.lcp/' }],
    },
    {
      // 11 dic: la misma diagramación de LCP. En "Identidad visual", primero su
      // animación (Drive, "Intro sin cambio") y debajo, chiquitas en carrusel (23 dic),
      // concepto, elementos gráficos y calcomanías; en "Colecciones", sus fotos.
      // 23 dic: el nombre va "Outline", no en mayúsculas, y sus textos.
      id: 'outline', area: 'diseno', sub: ['identidad', 'redes'], titulo: 'Outline', tipo: 'Marca de ropa · Proyecto independiente', anio: '2022', plantilla: 'identidad',
      portada: 'portadas/outline.webp',
      texto: 'Marca de franelas estampadas personalizadas con diseños completamente originales.',
      proceso: ['Dirección general de marca', 'Dirección creativa', 'Operaciones y logística', 'Gestión financiera', 'Diseño gráfico', 'Gestión de redes sociales', 'Atención al cliente'],
      pestanas: [
        { id: 'identidad-visual', titulo: 'Identidad visual', video: { tipo: 'archivo', src: 'video/outline.mp4', poster: 'proyectos/outline/video-poster.webp' }, destacadas: 0, imagenes: ['outline/02.webp', 'outline/03.webp', 'outline/04.webp'] },
        { id: 'colecciones', titulo: 'Colecciones', forma: 'grilla', imagenes: ['outline/foto-01.webp', 'outline/foto-02.webp', 'outline/foto-03.webp', 'outline/foto-05.webp', 'outline/foto-06.webp', 'outline/foto-07.webp', 'outline/foto-08.webp', 'outline/foto-09.webp', 'outline/foto-10.webp', 'outline/foto-11.webp'] },
        // 22 dic: sus posts. Primero el carrusel de la segunda colección, luego la primera.
        { id: 'redes-sociales', titulo: 'Redes sociales', posts: ['outline/redes-01.webp', 'outline/redes-02.webp', 'outline/redes-03.webp', 'outline/redes-04.webp', 'outline/redes-05.webp', 'outline/redes-06.webp', 'outline/redes-07.webp', 'outline/redes-08.webp', 'outline/redes-09.webp'] },
      ],
      herramientas: ['Illustrator', 'Photoshop', 'Lightroom'],
      enlaces: [{ texto: 'Instagram · @outline.ve', url: 'https://www.instagram.com/outline.ve/' }],
    },
    {
      // 11 dic: llegó su manual por Drive. 13 dic: es de 2024 y lo hizo en Photoshop
      // e Illustrator. 23 dic: sus textos; la primera lámina grande y el resto en carrusel.
      id: 'souvenir', area: 'diseno', sub: ['identidad'], titulo: 'Souvenir', tipo: 'Rediseño de identidad visual', anio: '2024', plantilla: 'identidad',
      portada: 'portadas/souvenir.webp',
      texto: 'Rediseño de identidad visual a partir del análisis de la marca existente, conservando su concepto original.\n\nEl proyecto se centró en la reconstrucción técnica del isotipo, optimizando sus proporciones, simetría y equilibrio visual, así como en el refinamiento de la paleta cromática y la selección tipográfica, para lograr una identidad más cohesiva, elegante y profesional.',
      proceso: ['Análisis y refinamiento de identidad visual', 'Reconstrucción del isotipo', 'Moodboard', 'Paleta de colores y tipografías', 'Aplicaciones de marca y mockups'],
      imagenes: ['souvenir/01.webp', 'souvenir/02.webp', 'souvenir/03.webp', 'souvenir/04.webp', 'souvenir/05.webp', 'souvenir/06.webp', 'souvenir/07.webp', 'souvenir/08.webp', 'souvenir/09.webp', 'souvenir/10.webp', 'souvenir/11.webp', 'souvenir/12.webp', 'souvenir/13.webp', 'souvenir/14.webp'],
      herramientas: ['Photoshop', 'Illustrator'],
    },
    {
      // 23 dic: su manual completo (PDF, hasta la página 10, la del isotipo) y su menú
      // ilustrado en su propio botón. Del menú no va la página de "Forma de entrega",
      // que trae nombres, cédulas, teléfonos y una cuenta bancaria.
      id: 'bake-the-cake', area: 'diseno', sub: ['identidad', 'ilustracion'], titulo: 'Bake The Cake', tipo: 'Rebranding', anio: '2021', plantilla: 'identidad',
      portada: 'portadas/bake-the-cake.webp',
      texto: 'Rebranding y diseño de menú ilustrado para un emprendimiento de pastelería.\n\nEl proyecto buscó refrescar la imagen de la marca con una identidad más agradable, profesional y cohesiva, utilizando formas geométricas simples como recurso gráfico para transmitir cercanía y darle un carácter lúdico y reconocible.',
      proceso: ['Rediseño de identidad visual', 'Paleta cromática y tipografías', 'Desarrollo de recursos gráficos', 'Ilustración', 'Diseño y diagramación de menú'],
      pestanas: [
        { id: 'identidad-visual', titulo: 'Identidad visual', imagenes: ['bake-the-cake/identidad-01.webp', 'bake-the-cake/identidad-02.webp', 'bake-the-cake/identidad-03.webp', 'bake-the-cake/identidad-04.webp', 'bake-the-cake/identidad-05.webp', 'bake-the-cake/identidad-06.webp', 'bake-the-cake/identidad-07.webp', 'bake-the-cake/identidad-08.webp', 'bake-the-cake/identidad-09.webp', 'bake-the-cake/identidad-10.webp'] },
        { id: 'menu-ilustrado', titulo: 'Menú ilustrado', posts: ['bake-the-cake/menu-01.webp', 'bake-the-cake/menu-02.webp', 'bake-the-cake/menu-03.webp', 'bake-the-cake/menu-04.webp', 'bake-the-cake/menu-05.webp', 'bake-the-cake/menu-06.webp', 'bake-the-cake/menu-07.webp', 'bake-the-cake/menu-08.webp', 'bake-the-cake/menu-09.webp', 'bake-the-cake/menu-10.webp'], tituloPosts: false },
      ],
      herramientas: ['Illustrator', 'Photoshop'],
      enlaces: [
        { texto: 'Rebranding en Behance', url: 'https://www.behance.net/gallery/126313065/Bake-The-Cake-Rebranding' },
        { texto: 'Menú en Behance', url: 'https://www.behance.net/gallery/126432389/Menu-Ilustrado-Bake-The-Cake' },
      ],
    },
    {
      // 4 dic: con la Monteávila también hizo redes e impresos; van en su página.
      // 23 dic: primero Redes sociales, luego Impresos y BTL y de último Mascota, con un
      // trofeo. En Impresos y BTL, cada diseño al lado de su foto ya impreso ("pares").
      id: 'uma', area: 'diseno', sub: ['ilustracion', 'redes', 'impresos'], titulo: 'Universidad Monteávila', tituloCorto: 'Universidad Monteávila', tipo: 'Freelance', anio: '2020–actualidad', plantilla: 'identidad',
      portada: 'portadas/uma.webp',
      texto: 'Apoyo gráfico a la Universidad Monteávila mediante el diseño y desarrollo de materiales digitales e impresos, adaptados a su identidad visual y necesidades de comunicación institucional. El trabajo abarca desde contenido para redes sociales hasta piezas gráficas para eventos y activaciones de marca.',
      proceso: ['Diseño gráfico', 'Diseño para redes sociales', 'Flyers y materiales impresos', 'Piezas gráficas para eventos y activaciones de marca', 'Aplicaciones de identidad visual'],
      pestanas: [
        { id: 'redes-sociales', titulo: 'Redes sociales', posts: ['uma/redes-01.webp', 'uma/redes-02.webp', 'uma/redes-03.webp', 'uma/redes-04.webp', 'uma/redes-05.webp', 'uma/redes-06.webp'], tituloPosts: false },
        { id: 'impresos-y-btl', titulo: 'Impresos y BTL',
          pares: [
            { digital: ['uma/btl-03.webp', 'uma/btl-05.webp'], impreso: ['uma/btl-foto-02.webp'] },
            { digital: ['uma/btl-06.webp'], impreso: ['uma/btl-foto-01.webp'] },
          ],
          posts: ['uma/btl-01.webp', 'uma/btl-02.webp', 'uma/btl-04.webp'], tituloPosts: 'Otros diseños' },
        { id: 'mascota', titulo: 'Mascota', icono: 'trofeo', subtitulo: 'Ganadora en el concurso de diseño de mascota de la Universidad Monteávila 2020.', imagenes: ['uma/01.webp', 'uma/02.webp', 'uma/03.webp', 'uma/04.webp', 'uma/05.webp', 'uma/06.webp', 'uma/07.webp', 'uma/08.webp', 'uma/09.webp', 'uma/10.webp', 'uma/11.webp', 'uma/12.webp'] },
      ],
      herramientas: ['Illustrator', 'Photoshop'],
      enlaces: [{ texto: 'La mascota en Behance', url: 'https://www.behance.net/gallery/126435623/Mascota-UMA-Buho' }],
    },
    {
      // 11 dic: pestañas de redes sociales y DUPR Nationals (22 dic: sin impresos y
      // BTL). 22 dic: la portada es su logo en blanco sobre negro. 23 dic: sus textos;
      // en Redes sociales, la lámina del feed va dentro del carrusel, en dos filas;
      // en DUPR, primero los videos, las fotos de Venezuela en una sola fila y España
      // y Puerto Rico una al lado de la otra.
      id: 'la-cocina', area: 'diseno', sub: ['redes', 'impresos'], titulo: 'La Cocina Pickleball', tipo: 'Diseñadora gráfica in-house', anio: '2023–2025', plantilla: 'identidad',
      portada: 'portadas/la-cocina.webp',
      texto: 'La Cocina Pickleball fue una empresa dedicada a promover el pickleball a través de Las Canchitas y de la organización de eventos internacionales en alianza con DUPR, con presencia en Venezuela, Puerto Rico, Estados Unidos y España.\n\nComo diseñadora gráfica in-house, estuve a cargo de:',
      proceso: ['Desarrollo de KV para la marca', 'Redes sociales', 'KV para eventos nacionales e internacionales', { texto: 'Desarrollo visual de su liga aliada, LCP', proyecto: 'lcp' }],
      pestanas: [
        { id: 'redes-sociales', titulo: 'Redes sociales', filas: 2, tituloPosts: false, posts: ['la-cocina/01.webp', 'redes-sociales/la-cocina-01.webp', 'redes-sociales/la-cocina-02.webp', 'redes-sociales/la-cocina-03.webp', 'redes-sociales/la-cocina-04.webp', 'redes-sociales/la-cocina-05.webp', 'redes-sociales/la-cocina-06.webp', 'redes-sociales/la-cocina-07.webp', 'redes-sociales/la-cocina-08.webp', 'redes-sociales/la-cocina-09.webp', 'redes-sociales/la-cocina-10.webp', 'redes-sociales/la-cocina-11.webp'] },
        // El DUPR va por país, con un pin; en Venezuela, sus videos del backing en Instagram.
        { id: 'dupr-nationals', titulo: 'DUPR Nationals',
          subtitulo: 'Primer torneo nacional de pickleball en Venezuela, realizado en alianza con DUPR, que contó con +300 asistentes y la participación de jugadores profesionales de talla mundial provenientes de Puerto Rico, Estados Unidos y España.',
          lugares: [
            { lugar: 'Venezuela', fila: true, fotoAlLado: true, imagenes: ['la-cocina/dupr-ve-01.webp', 'la-cocina/dupr-ve-02.webp', 'la-cocina/dupr-ve-03.webp', 'la-cocina/dupr-ve-04.webp', 'la-cocina/dupr-ve-05.webp', 'la-cocina/dupr-ve-06.webp', 'la-cocina/dupr-ve-07.webp', 'la-cocina/dupr-ve-08.webp', 'la-cocina/dupr-ve-09.webp', 'la-cocina/dupr-ve-10.webp', 'la-cocina/dupr-ve-11.webp'],
              ig: [{ id: 'C2sYG7FO44L', texto: 'Proceso del backing', nota: 'Con Andrea Goncalves', video: true }, { id: 'C33C4CyuOMd', texto: 'Los easter eggs del backing', video: true }, { id: 'C23QQAYrlV6', texto: 'DUPR Nationals dump' }] },
            { lugar: 'España', junto: true, imagenes: ['la-cocina/dupr-es-01.webp', 'la-cocina/dupr-es-02.webp'] },
            { lugar: 'Puerto Rico', junto: true, imagenes: ['la-cocina/dupr-pr-01.webp'] },
          ] },
      ],
      herramientas: ['Photoshop', 'Illustrator'],
      enlaces: [{ texto: 'Instagram de La Cocina', url: 'https://www.instagram.com/lacocina.pickleball/' }],
    },
    {
      // Por contrato no puede mostrarlo en público: tarjeta con clave.
      // En el prototipo la clave se revisa en el navegador; al lanzar, la ficha
      // y sus imágenes van protegidas en el servidor (PHP en Hostinger).
      // 23 dic: en pausa. No sale en la grilla hasta que Amarillo le dé permiso por
      // escrito (lo pregunta en enero); la página queda lista.
      oculto: true,
      id: 'natuchips', area: 'diseno', sub: ['redes', 'impresos'], titulo: 'Natuchips', tipo: 'Proyecto privado', anio: '',
      // Clave de prueba: "natuchips" (va su SHA-256, no la clave).
      privado: 'e8886b9ff6535aa39b8cccc9bb1f81ccedf9b74dcf71341392c91fd23d75dced',
      texto: 'Por contrato, este trabajo no se muestra en público. Si quieres verlo, escríbeme y te paso la clave.',
      // 22 dic: su página tiene tres botones. En Campañas, una por una en orden
      // cronológico ("campanas"); cada una puede llevar un subtítulo y secciones.
      // Todo queda "por agregar" hasta que mande el material ordenado.
      plantilla: 'identidad', tituloCorto: 'Natuchips',
      textoAbierto: 'Desarrollo y ejecución de la comunicación visual de la marca, incluyendo diseño para redes sociales, motion graphics, campañas publicitarias, material POP y experiencias de marca.\n\nVer selección de trabajos publicados en los canales oficiales de la marca.',
      pestanas: [
        { id: 'redes-sociales', titulo: 'Redes sociales', pendiente: 'Las publicaciones de Natuchips.' },
        { id: 'campanas', titulo: 'Campañas', campanas: [
          { titulo: 'Lanzamiento de nueva imagen', pendiente: 'El lanzamiento de la nueva imagen.' },
          { titulo: 'Carnavales y Semana Santa', secciones: [{ titulo: 'Carnavales', pendiente: 'Las publicaciones de Carnavales.' }, { titulo: 'Semana Santa', pendiente: 'Las publicaciones de Semana Santa.' }] },
          { titulo: 'Lanzamiento Yuca', subtitulo: 'Desarrollo gráfico de campaña en punto de venta, BTL digital y brand trip al Vigía.', pendiente: 'El lanzamiento de Natuchips Yuca.' },
          { titulo: 'Lanzamiento Yuca Limón', pendiente: 'El lanzamiento de Natuchips Yuca Limón.' },
          { titulo: 'Multimarca Navidad 2026', pendiente: 'La campaña multimarca de Navidad 2026.' },
        ] },
        { id: 'golea-y-gana', titulo: 'Golea y gana', subtitulo: '(Doritos, patrocinante oficial de la FIFA 2026)', pendiente: 'Las fotos y el video de Golea y gana.' },
      ],
    },

    {
      // 23 dic: sus textos; suma Premiere y Scenarist (el programa del guion).
      id: 'barril', area: 'cine', tambien: ['animacion'], sub: ['cortometrajes', '2d'], titulo: 'El Barril de Amontillado', tipo: 'Cortometraje animado 2D', anio: '2023', plantilla: 'identidad',
      detalle: 'Proyecto final de carrera · Universidad Monteávila (Comunicación Social)',
      portada: 'portadas/barril.webp',
      texto: 'Cortometraje animado basado en el cuento de Edgar Allan Poe, desarrollado como proyecto final de carrera en un equipo de tres personas.',
      proceso: ['Liderazgo de equipo', 'Adaptación del cuento a formato de guion', 'Guion literario', 'Guion técnico', 'Storyboard', 'Diseño de fondos', 'Diseño de personajes', 'Rigging', 'Animación', 'Montaje', 'Trabajo en equipo'],
      video: { tipo: 'youtube', id: 'RP6w4X-jmvk' },
      pestanas: [
        { id: 'cortometraje', titulo: 'Cortometraje', reproductor: true },
        { id: 'proceso', titulo: 'Proceso', imagenes: ['barril/01.webp', 'barril/02.webp', 'barril/03.webp', 'barril/04.webp', 'barril/05.webp', 'barril/06.webp', 'barril/07.webp', 'barril/08.webp', 'barril/09.webp', 'barril/10.webp', 'barril/11.webp', 'barril/12.webp', 'barril/13.webp', 'barril/14.webp'],
          videos: [
            { behance: 'C3S53KBJSGP', img: 'behance/C3S53KBJSGP.webp', texto: 'Animando en After Effects' },
            { behance: '7iVcgnHGSzE', img: 'behance/7iVcgnHGSzE.webp', texto: 'De la referencia en video a la animación', encuadre: 'center 100%' },
          ] },
      ],
      herramientas: ['After Effects', 'Illustrator', 'Photoshop', 'Premiere', 'Scenarist'],
      enlaces: [{ texto: 'Ver en YouTube', url: 'https://www.youtube.com/watch?v=RP6w4X-jmvk' }, { texto: 'Making of en Behance', url: 'https://www.behance.net/gallery/175283777/El-Barril-de-Amontillado-Cortometraje-Animado' }],
    },
    {
      // 13 dic: no tiene proceso, así que lleva solo el botón del corto, en grande.
      // El reproductor de Instagram no pasa de ~540 px: el video es el de su post
      // (720p, con sonido), servido desde la web. 23 dic: sus textos.
      id: 'caramelin', area: 'cine', tambien: ['animacion'], sub: ['cortometrajes', '2d'], titulo: 'Caramelín', tipo: 'Cortometraje animado 2D', anio: '2023', plantilla: 'identidad',
      detalle: 'Proyecto académico · Universidad Monteávila',
      portada: 'ig/CoJAoYzj1VB.webp',
      texto: 'Proyecto animado realizado en equipo como parte de la materia electiva de Cine de Animación, durante el sexto semestre de Comunicación Social en la Universidad Monteávila.',
      proceso: ['Dirección creativa', 'Animación de personajes', 'Montaje final'],
      video: { tipo: 'archivo', src: 'video/caramelin.mp4', poster: 'ig/CoJAoYzj1VB.webp', sonido: true },
      pestanas: [{ id: 'cortometraje', titulo: 'Cortometraje', reproductor: true }],
      enlaces: [{ texto: 'Ver en Instagram', url: 'https://www.instagram.com/p/CoJAoYzj1VB/' }],
    },
    {
      // 13 dic: el proceso (su post de Instagram) va en su botón. 23 dic: sus textos;
      // lo hizo en Autodesk Maya y lo editó en Filmora.
      id: 'hidden-moves', area: 'cine', tambien: ['animacion'], sub: ['cortometrajes', '3d'], titulo: 'Hidden Moves', tipo: 'Cortometraje experimental en 3D', anio: '2017', plantilla: 'identidad',
      portada: 'portadas/hidden-moves.webp',
      texto: 'Este proyecto tiene un significado especial para mí, porque fue mi primera experiencia en el mundo de la animación. Lo realicé cuando tenía apenas 16 años y todavía estaba en el colegio. Fue mi manera de familiarizarme con Maya y comenzar a comprender los principios básicos de la animación.\n\nCuenta la historia de una pelota que, al quedarse sola en una habitación, comienza a explorar su entorno. A través de distintas interacciones con los objetos de un escritorio y una inesperada tormenta, emprende un pequeño viaje de descubrimiento.',
      proceso: ['Idea original', 'Modelado 3D', 'Diseño de entornos 3D', 'Animación', 'Montaje final', 'Musicalización'],
      video: { tipo: 'youtube', id: 'HnRqYI3zqC0' },
      pestanas: [
        { id: 'cortometraje', titulo: 'Cortometraje', reproductor: true },
        { id: 'proceso', titulo: 'Proceso', igAbierto: 'Bc_T5HanUIM' },
      ],
      herramientas: ['Autodesk Maya', 'Filmora'],
      enlaces: [{ texto: 'Ver en YouTube', url: 'https://www.youtube.com/watch?v=HnRqYI3zqC0' }, { texto: 'El proceso en Instagram', url: 'https://www.instagram.com/p/Bc_T5HanUIM/' }],
    },
    {
      // 23 dic: sus textos.
      id: 'negozoo', area: 'cine', sub: ['documentales'], titulo: 'Negozoo', tipo: 'Documental', anio: '2019', plantilla: 'identidad',
      detalle: 'Colegio Santa Rosa de Lima',
      portada: 'portadas/negozoo.webp',
      texto: 'Documental que nace de mi interés por la protección de los animales y por visibilizar la crueldad que existe detrás del negocio de los zoológicos.\n\nEl proyecto busca cuestionar las condiciones en las que viven los animales en distintos zoológicos de Caracas y evidenciar las deficiencias de estos espacios en materia de bienestar animal.\n\nRealizado en equipo durante mi etapa escolar, el documental incluyó visitas al Zoológico El Pinar, el Parque del Este y Expanzoo.',
      proceso: ['Conceptualización', 'Dirección', 'Rodaje en exteriores', 'Edición audiovisual', 'Musicalización', 'Montaje final'],
      video: { tipo: 'youtube', id: '7pJ6t7Y-fP4' },
      pestanas: [{ id: 'documental', titulo: 'Documental', reproductor: true }],
      enlaces: [{ texto: 'Ver en YouTube', url: 'https://www.youtube.com/watch?v=7pJ6t7Y-fP4' }],
    },
    {
      // 23 dic: sigue, con una etiqueta de "Por estrenar" (como la Mención Especial
      // de Raíces) y su tráiler. Sus textos: fue Head of Animation.
      id: 'las-evas', area: 'cine', tambien: ['animacion'], sub: ['documentales', 'motion'], titulo: 'Las Evas', tipo: 'Documental', anio: '2027', plantilla: 'identidad',
      estreno: 'Por estrenar',
      portada: 'yt/-OoQ51khWJk.webp',
      texto: 'Participé en el documental como Head of Animation, liderando un equipo de tres personas encargado del desarrollo y la producción de los motion graphics del largometraje.\n\nDocumental que explora las historias de cuatro mujeres sobrevivientes de violencia de género, abordando los patrones sociales y culturales detrás de sus experiencias y su proceso de sanación a través del apoyo mutuo.',
      video: { tipo: 'youtube', id: '-OoQ51khWJk', poster: 'yt/-OoQ51khWJk.webp' },
      pestanas: [{ id: 'trailer', titulo: 'Tráiler', reproductor: true }],
      enlaces: [{ texto: 'Ver el tráiler en YouTube', url: 'https://www.youtube.com/watch?v=-OoQ51khWJk' }],
    },
    {
      // 11 dic: su logo de portada. El video es la lista de videos largos del canal
      // (UULF + el id del canal sin "UC"): YouTube muestra primero el más nuevo, así
      // que cuando suben un episodio aparece solo. Ojo: esa lista también trae los
      // vlogs del canal; en Hostinger se puede filtrar solo los "EP #" con su RSS.
      // 13 dic (su boceto): el texto al lado del título; a la izquierda el último
      // episodio, que arranca solo (sin sonido), con los enlaces debajo; a la derecha,
      // por secciones: escenas poscréditos, carruseles y colaboraciones (Golden y Los
      // Costillas). Todo es de @quemadito.podcast salvo el top 10 (con @coquito.creative)
      // y el rewind de Golden (publicado por @goldensabores).
      // 23 dic: escenas poscréditos, carruseles y colaboraciones van en botones (como
      // en LCP), para no tener que bajar; y su texto.
      id: 'podcast', area: 'contenido', tambien: ['cine'], sub: ['podcast-cine', 'cultura'], titulo: 'Quemadito Podcast', tituloCorto: 'Quemadito', tipo: 'Podcast en video · Co-creadora y host', anio: '2025', plantilla: 'carpeta', bloquesEnBotones: true,
      portada: 'portadas/quemadito.webp',
      video: { tipo: 'youtube-lista', id: 'UULFu4KV_PTlc76yrCgIikR7rg', poster: 'redes/quemadito-logo.webp', titulo: 'El último episodio', solo: true },
      texto: 'Quemadito Podcast es un proyecto audiovisual independiente que nace de nuestra pasión por el cine y las ganas de seguir conversando después de ver una película. A través de la investigación, el análisis cinematográfico, el humor y la conversación, exploramos las historias y los contextos que hay detrás de cada película, buscando extender la experiencia de ver cine.\n\nPorque el cine no termina cuando aparecen los créditos.',
      bloques: [
        { titulo: 'Escenas poscréditos', items: [
          { ig: 'DUYNUiKjInv', texto: 'Amistad de una década' },
          { ig: 'DTyJTbAEcQh', texto: 'Las nominaciones al Oscar' },
          { ig: 'DNeSStVxjtO', texto: 'Otro viernes de locos' },
          { ig: 'DMoZ8cdoIW3', texto: 'Los 4 Fantásticos' },
          { ig: 'DX42jpyBuMm', texto: 'Lo que vimos en abril' },
          { ig: 'DdPbsJLy7P0', texto: 'Cómo ganarle a Ticketmaster' },
          { ig: 'DUyw4MjkZKL', texto: '1984 y The Secret Agent' },
        ] },
        { titulo: 'Carruseles', items: [
          { ig: 'DZ8NquQiGjE', texto: 'Sigue el emoji' },
          { ig: 'DXffwqgFma9', texto: 'Si te gustaron estas películas' },
          { ig: 'DTSE435DGg2', texto: 'Mi top 10 de 2025' },
          { ig: 'DXrz17lFiXx', texto: 'Gaslight' },
        ] },
        { titulo: 'Colaboraciones', items: [
          { ig: 'DNyxQZ54uwJ', texto: 'Golden · nuestro primer gifting' },
          { ig: 'DS7xdk2kdB7', texto: 'Golden · un viaje vintage' },
          { ig: 'DV4GeekEYz8', texto: 'Los Costillas · predicciones al Oscar' },
          { youtube: 'Zpjc4Z9pPBg', texto: 'Los Costillas · EP #56 en YouTube' },
        ] },
      ],
      enlaces: [{ texto: 'Canal de YouTube · @QuemaditoPodcast', url: 'https://www.youtube.com/@QuemaditoPodcast' }, { texto: 'Instagram · @quemadito.podcast', url: 'https://www.instagram.com/quemadito.podcast/' }, { texto: 'Último episodio: ¿Obsession es la sorpresa del año? (EP #64)', url: 'https://www.youtube.com/watch?v=BhVFAS8F6kk' }],
    },

    {
      // 17 dic: como LCP y Outline, el texto y las herramientas a la izquierda y el video a la derecha.
      id: 'demo-reel', area: 'animacion', sub: ['2d', '3d'], titulo: 'Demo reel', tipo: 'Animación 2D y 3D', anio: '2023', plantilla: 'identidad',
      portada: 'portadas/demo-reel.webp', destacado: true,
      texto: 'Selección de proyectos realizados desde el 2020 hasta el 2023.',
      video: { tipo: 'behance', id: '8UMvPCorUIE' },
      pestanas: [{ id: 'reel', titulo: 'Demo reel', reproductor: true }],
      herramientas: ['Autodesk Maya', 'After Effects', 'Illustrator', 'Photoshop'],
      enlaces: [{ texto: 'Ver en Behance', url: 'https://www.behance.net/gallery/177248039/Demo-Reel-Animacion' }],
    },
    {
      // 13 dic: "son demasiadas cosas": los cinco lyric videos van juntos en una
      // carpeta, como Análisis y reflexiones. Los enlaces viejos de cada uno
      // (proyecto.html?p=the-one…) llevan aquí.
      id: 'lyric-videos', alias: ['the-one', 'starting-line', 'pretty', 'haunted-mansion', 'mi-suerte'], area: 'animacion', sub: ['lyric', 'tradicional', '2d'], titulo: 'Lyric videos', tipo: 'Animación tradicional y 2D', anio: '', plantilla: 'carpeta',
      portada: 'ig/CwlnqMVLL1H.webp', vertical: true, encuadre: 'center 41%',
      texto: 'Los lyric videos que he animado, en animación tradicional y en 2D. Toca uno para verlo.',
      bloques: [
        { items: [
          { ig: 'DezXRBDsOuC', texto: 'Starting Line', nota: 'Animación tradicional · 2026' },
          { ig: 'DfnVPTzA1BT', texto: 'Pretty', nota: 'Animación tradicional · 2026' },
          { ig: 'CwlnqMVLL1H', texto: 'the 1 · Taylor Swift', nota: 'Animación tradicional · 2023' },
          { ig: 'CHBvDUcDLXa', texto: 'Haunted Mansion', nota: 'Animación 2D · 2020' },
          { ig: 'CFDjEtPDXZz', texto: 'Mi suerte', nota: 'Animación 2D · 2020' },
        ] },
        { titulo: 'Making of · the 1', items: [
          { ig: 'CwwP58xsjms', texto: 'Los dibujos' },
          { ig: 'Cw3Wsp5Oa9S', texto: 'Cómo lo hicimos' },
        ] },
      ],
      enlaces: [{ texto: 'Instagram · @byalebri', url: 'https://www.instagram.com/byalebri/' }],
    },
    {
      // 13 dic: las dos intros en un solo cuadro, con el mismo display. 23 dic: primero
      // Energía que Cura, que arranca sola al entrar (sin sonido), y al terminar sigue
      // El Negocio de la Vida. Son sus videos de Drive, servidos desde la web.
      id: 'intros-podcast', alias: ['negocio-de-la-vida', 'energia-que-cura'], area: 'animacion', sub: ['intro-podcast'], titulo: 'Intros para podcast', tipo: 'Intros animadas', anio: '2020–2021', plantilla: 'carpeta',
      portada: 'portadas/intro-negocio-de-la-vida.webp',
      texto: 'Dos intros animadas para podcasts: El Negocio de la Vida y Energía que Cura. Toca una para verla.',
      bloques: [
        { forma: 'horizontal', items: [
          { archivo: 'video/intro-energia-que-cura.mp4', img: 'proyectos/intros/energia-que-cura.webp', texto: 'Energía que Cura', encadenar: true },
          { archivo: 'video/intro-negocio-de-la-vida.mp4', img: 'proyectos/intros/negocio-de-la-vida.webp', texto: 'El Negocio de la Vida', encadenar: true },
        ] },
      ],
      herramientas: ['After Effects', 'Illustrator'],
      enlaces: [
        { texto: 'Energía que Cura en Behance', url: 'https://www.behance.net/gallery/126432731/Intro-Animada-Energia-que-Cura' },
        { texto: 'El Negocio de la Vida en Behance', url: 'https://www.behance.net/gallery/126431985/Intro-Animada-El-Negocio-de-la-Vida-Podcast' },
      ],
    },

    {
      // 13 dic: Arte, Análisis, Golden y Los Costillas van como carpeta: el texto al
      // lado del título, las publicaciones a todo el ancho y debajo "Ver más
      // contenido". Ya no sale la portada gigante abajo.
      id: 'arte', area: 'contenido', sub: ['arte'], titulo: 'Arte e ilustración', tipo: 'Publicaciones en Instagram', anio: '2024–2026', plantilla: 'carpeta',
      portada: 'ig/DAZWz7WSkHZ.webp',
      texto: 'Hay historias que las palabras no siempre logran transmitir. Por eso, encuentro en otras formas de expresión artística, como la ilustración, la edición de video y el montaje audiovisual, distintas maneras de comunicar mis pensamientos, reflexiones y sensaciones.',
      bloques: [{ items: [{ ig: 'DAZWz7WSkHZ', texto: 'Hay conexiones tan fuertes' }, { ig: 'C-TXxaiy2m3', texto: 'Ilustración' }, { ig: 'DKxtfTCpIEc', texto: 'Ilustración' }, { ig: 'DFY8pEPvrtb', proyecto: 'colaboraciones#universidad-monteavila', texto: 'Con la Universidad Monteávila' }, { ig: 'DZqhPL0glKF', texto: 'Arte' }] }],
      enlaces: [{ texto: 'Instagram · @byalebri', url: 'https://www.instagram.com/byalebri/' }],
    },
    {
      id: 'analisis', area: 'contenido', tambien: ['cine'], sub: ['reflexiones', 'capsulas'], titulo: 'Análisis y reflexiones', tipo: 'Videos y publicaciones', anio: '2024–2026', plantilla: 'carpeta',
      portada: 'ig/DUyw4MjkZKL.webp', vertical: true, encuadre: 'center 62%',
      texto: 'Creo que lo más interesante de consumir contenido no es encontrar respuestas, sino descubrir nuevas preguntas. Este es un espacio donde comparto análisis y reflexiones que nacen de mi curiosidad y de las ideas que me invitan a seguir cuestionando lo que veo, escucho y leo.',
      bloques: [{ items: [{ ig: 'DUyw4MjkZKL', texto: '1984 y The Secret Agent' }, { ig: 'DDIpFwvS3Fp', texto: 'Civil War' }, { ig: 'C5haum_rgsB', texto: 'La animación no es un género' }, { ig: 'Df0hk1NxZFm', texto: 'No es que no te guste leer' }, { ig: 'DEBNETnyra0', texto: 'The magic of filling places' }] }],
      enlaces: [{ texto: 'Instagram · @byalebri', url: 'https://www.instagram.com/byalebri/' }, { texto: 'TikTok · @byalebri', url: 'https://www.tiktok.com/@byalebri' }],
    },
    {
      // 23 dic: Golden, Los Costillas y la Universidad Monteávila (antes, tres páginas)
      // van juntas, como La Cocina: a la izquierda su texto y los logos de las tres
      // marcas; a la derecha, un botón por marca. Al tocar un botón, su texto
      // reemplaza el de la izquierda. Las direcciones viejas abren su botón.
      id: 'colaboraciones', alias: ['golden', 'los-costillas', 'monteavila'], area: 'contenido', sub: ['colaboraciones'], titulo: 'Colaboraciones con marcas', tituloCorto: 'Colaboraciones', tipo: 'Colaboraciones con marcas', anio: '2025–2026', plantilla: 'identidad',
      portada: 'ig/DNyxQZ54uwJ.webp', vertical: true, encuadre: 'center 58%',
      texto: 'A veces, para que el contenido llegue más lejos, es necesario unir fuerzas con marcas que compartan tus ideales, conecten con tu audiencia y estén en sintonía con lo que quieres comunicar. Estas son algunas de las marcas con las que he colaborado.',
      logos: ['golden', 'los-costillas', 'uma'],
      pestanas: [
        { id: 'golden', alias: 'golden', titulo: 'Golden', logo: 'golden',
          tituloTexto: 'Golden × Quemadito Podcast',
          texto: 'Como parte del lanzamiento de Golden Piña, recibimos un gifting de la marca y realizamos un unboxing.\n\nMás adelante, participamos con Quemadito Podcast en el Rewind 2025 de Golden, en una sección dedicada a las tendencias vintage que volvieron a estar de moda. Desde nuestra perspectiva cinematográfica, conversamos sobre el regreso de películas, series y sagas icónicas a través de secuelas y reboots.',
          piezas: [{ ig: 'DNyxQZ54uwJ', texto: 'Unboxing de Golden Piña' }, { ig: 'DS7xdk2kdB7', texto: 'Rewind 2025 de Golden' }],
          enlaces: [{ texto: 'Golden · @goldensabores', url: 'https://www.instagram.com/goldensabores/' }] },
        { id: 'los-costillas', alias: 'los-costillas', titulo: 'Los Costillas', logo: 'los-costillas',
          tituloTexto: 'Los Costillas × Quemadito Podcast',
          texto: 'Para esta colaboración decidimos experimentar un poco más. La promoción del menú de Los Costillas coincidió con la temporada de los Oscars, lo que nos llevó a desarrollar un concepto creativo que exploraba los paralelismos entre el proceso de hacer una película y el de preparar un plato especial.\n\nEl resultado fueron dos piezas de contenido: un reel para Instagram que mostraba estos paralelismos y anunciaba nuestro episodio de Quemadito Podcast, y un video para YouTube en el que compartimos nuestras predicciones sobre las nominaciones a los Oscars mientras disfrutábamos del menú de la marca.',
          piezas: [{ ig: 'DV4GeekEYz8', texto: 'El reel en Instagram' }, { youtube: 'Zpjc4Z9pPBg', texto: '¿Quién ganará los Oscars 2026? · EP #56' }],
          enlaces: [{ texto: 'Ver el episodio en YouTube', url: 'https://www.youtube.com/watch?v=Zpjc4Z9pPBg' }] },
        { id: 'universidad-monteavila', alias: 'monteavila', titulo: 'Universidad Monteávila', logo: 'uma',
          tituloTexto: 'UMA × byalebri',
          texto: 'Con motivo de su 25.º aniversario, la Universidad Monteávila me invitó a compartir mi experiencia como egresada. A partir de un trend de redes sociales, desarrollé una pieza audiovisual que recorría distintas etapas de mi vida universitaria, incorporando referencias y pequeños detalles que quienes han estudiado en la UMA podrían reconocer.\n\nLa intención fue conectar con estudiantes y egresados a través de la nostalgia, los recuerdos compartidos y una reflexión sobre el paso del tiempo.',
          paginas: ['monteavila/01.webp', 'monteavila/02.webp', 'monteavila/03.webp', 'monteavila/04.webp', 'monteavila/05.webp', 'monteavila/06.webp', 'monteavila/07.webp'],
          igAbierto: 'DF3zpvwSdMb',
          enlaces: [{ texto: 'La pieza en Instagram', url: 'https://www.instagram.com/p/DFY8pEPvrtb/' }, { texto: 'El proceso en Instagram', url: 'https://www.instagram.com/p/DF3zpvwSdMb/' }] },
      ],
      enlaces: [{ texto: 'Quemadito · @quemadito.podcast', url: 'https://www.instagram.com/quemadito.podcast/' }],
    },



  ],

  // Reconocimientos: de su CV (24 nov). 4 dic: el premio grande y abajo, en gris,
  // dónde. Faltan sus fotos de los reconocimientos. 17 dic: Diseñadora del año.
  // 22 dic: varias fotos que van pasando solas; por ahora solo está la de Young Lions.
  fotosPremios: [
    { img: 'premios/disenadora-del-ano.webp', texto: 'Alejandra en los WOS Awards 2026 de Amarillo Creative Lab' },
    { img: 'redes/young-lions.webp', texto: 'Alejandra con su equipo en la premiación de Young Lions' },
    { img: 'premios/raices-mencion.webp', texto: 'Alejandra con la Mención Especial de Raíces en Cortoscopio' },
    { img: 'premios/cum-laude.webp', texto: 'Alejandra con su título cum laude' },
  ],
  // "abre": lo que sale al tocarlo. "imagenes" se ven en grande; "proyecto" muestra
  // la ficha en pequeño (con su botón, si va en "#") y "Ver proyecto completo".
  premios: [
    { titulo: 'Diseñadora del año', lugar: 'WOS Awards 2026 · Amarillo Creative Lab', area: 'diseno' },
    { titulo: 'Shortlist Digital', lugar: 'Young Lions Cannes Venezuela · 2026', area: 'animacion', abre: { imagenes: ['premios/shortlist-caso.webp'], esquina: 'premios/shortlist-certificado.webp' } },
    { titulo: 'Mención Especial', lugar: 'Cortoscopio 2023 · Raíces · Unión Europea en Venezuela', area: 'cine', abre: { proyecto: 'raices' } },
    { titulo: 'Cum laude', lugar: 'Comunicación Social · Universidad Monteávila · 4.º lugar de la promoción', area: 'contenido' },
    { titulo: 'Mascota ganadora', lugar: 'Universidad Monteávila · 2020', area: 'diseno', abre: { proyecto: 'uma#mascota' } },
  ],

  // Experiencia: línea de tiempo horizontal, de izquierda (lo primero) a derecha,
  // como en LinkedIn y sin la descripción de cada cargo (4 dic). En Amarillo
  // Creative Lab su cargo es para Natuchips (22 dic: ella pidió nombrarlo).
  experiencia: [
    { lugar: 'Debar Inc.', fechas: 'Ago 2022 – Sep 2023', roles: ['Pasante de producción', 'Pasante de diseño', 'Diseñadora gráfica junior'] },
    { lugar: 'La Cocina Pickleball', fechas: 'Oct 2023 – Ene 2025', roles: ['Lead Graphic Designer'] },
    { lugar: 'Amarillo Creative Lab', fechas: 'Jun 2025 – actualidad', roles: ['Lead Graphic Designer (Natuchips)'] },
  ],
  proyectosPersonales: [
    { nombre: 'Quemadito Podcast', rol: 'Co-creadora y host', fechas: 'Feb 2025 – actualidad', proyecto: 'podcast' },
    { nombre: 'Outline', rol: 'Mi marca de franelas', fechas: '2022', proyecto: 'outline' },
  ],

  // Programas: sin nivel (24 nov). Lista de su CV más Maya. Ella va a cambiar el título.
  habilidades: ['Illustrator', 'Photoshop', 'After Effects', 'Premiere', 'Autodesk Maya', 'Canva', 'CapCut'],
  idiomas: [
    { nombre: 'Español', nivel: 'nativo' },
    { nombre: 'Inglés', nivel: 'C1' },
    { nombre: 'Italiano', nivel: 'A1' },
  ],

  redes: [
    { nombre: 'Instagram', usuario: '@byalebri', url: 'https://www.instagram.com/byalebri/' },
    { nombre: 'TikTok', usuario: '@byalebri', url: 'https://www.tiktok.com/@byalebri' },
    { nombre: 'Quemadito Podcast', usuario: 'YouTube · @QuemaditoPodcast', url: 'https://www.youtube.com/@QuemaditoPodcast' },
    { nombre: 'Substack', usuario: '@byalebri', url: 'https://substack.com/@byalebri' },
    { nombre: 'Behance', usuario: 'alebri_', url: 'https://www.behance.net/alebri_' },
    { nombre: 'LinkedIn', usuario: 'alebri', url: 'https://ve.linkedin.com/in/alebri' },
  ],
};
