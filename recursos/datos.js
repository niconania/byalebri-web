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
    video: { horizontal: 'video/portada-horizontal.mp4', vertical: '' },
    poster: { horizontal: 'img/marca/portada-final.webp', vertical: '' },
    horizontal: {
      diseno: { franja: [0, 45.23, 55.34, 51.16], texto: [53.2, 87.4, 'der'] },
      animacion: { franja: [55.34, 0, 25.42, 100], texto: [57.1, 37.4] },
      cine: { franja: [80.76, 45.23, 19.24, 51.16], texto: [82.5, 87.4] },
      contenido: { franja: [55.34, 45.23, 25.42, 51.16], texto: [57.1, 87.4] },
      titular: [3.75, 23.6, 52],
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
    contenido: { arte: 'Arte', cultura: 'Cultura', reflexiones: 'Reflexiones', lifestyle: 'Lifestyle', colaboraciones: 'Colaboraciones' },
  },

  // Cifras: "+7 años" y los cortometrajes los confirmó el 4 dic (4 animados:
  // El Barril de Amontillado, Raíces, Caramelín y Hidden Moves; y 2 documentales:
  // Negozoo y otro que falta nombrar). Marcas y proyectos siguen sin confirmar.
  numeros: [
    { valor: 15, texto: 'marcas en redes sociales' },
    { valor: 14, texto: 'proyectos publicados' },
    { valor: 4, texto: 'cortometrajes animados', junto: { valor: 2, texto: 'documentales' } },
    { valor: 7, texto: 'años creando', prefijo: '+' },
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
  //    El botón elegido queda en el enlace (#redes-sociales).
  //  - 'lado': el título con lo que hizo al lado; a la izquierda el video y a la
  //    derecha sus láminas o publicaciones (Quemadito y los videos de Instagram).
  //  - 'marcas': redes sociales en cuadrícula: un botón por marca y, al tocarlo,
  //    se despliegan debajo sus publicaciones en un carrusel.
  // "ig" son publicaciones de Instagram: su miniatura está en img/ig/<código>.webp
  // y al tocarla se abre la publicación. El año de esas publicaciones sale de la
  // fecha en que se publicaron.
  proyectos: [
    {
      id: 'raices', area: 'cine', tambien: ['animacion'], sub: ['cortometrajes', '2d'], titulo: 'Raíces', tipo: 'Cortometraje animado', anio: '2023',
      portada: 'portadas/raices.webp', destacado: true,
      premio: 'Mención Especial · Cortoscopio 2023',
      texto: 'Un corto animado sobre la tala de árboles en Caracas y sus consecuencias para la fauna de la ciudad. Fue selección oficial de Cortoscopio 2023, el concurso de la Unión Europea en Venezuela y Oportunidad AC, y recibió una Mención Especial del jurado en la categoría Juventud y Medio Ambiente.',
      proceso: ['Historia y guion', 'Diseño de personajes', 'Storyboard', 'Rigging y animación en After Effects'],
      video: { tipo: 'youtube', id: 'TQ5DnfnzFUA' },
      extras: [{ tipo: 'behance', id: 'QvHjIcdDuSy' }, { tipo: 'behance', id: 'HfQyxmgNyVg' }],
      imagenes: ['raices/01.webp', 'raices/02.webp', 'raices/03.webp', 'raices/04.webp', 'raices/05.webp', 'raices/06.webp', 'raices/07.webp', 'raices/08.webp', 'raices/09.webp', 'raices/10.webp'],
      herramientas: ['After Effects', 'Illustrator', 'Photoshop'],
      enlaces: [{ texto: 'Ver en YouTube', url: 'https://www.youtube.com/watch?v=TQ5DnfnzFUA' }, { texto: 'Making of en Behance', url: 'https://www.behance.net/gallery/188360267/Raices-Cortometraje-Animado' }],
    },
    {
      id: 'mocachin', area: 'diseno', sub: ['identidad'], titulo: 'Mocachín', tipo: 'Identidad visual', anio: '2026', plantilla: 'identidad',
      portada: 'portadas/mocachin.webp', destacado: true,
      texto: 'Manual de identidad para una marca de café: del brief y el moodboard al logo, sus mascotas Mike y Jessy, la paleta, las tipografías y las aplicaciones en vasos, empaques y bolsas.',
      proceso: ['Brief y moodboard', 'Concepto y mascotas', 'Logo, colores y tipografías', 'Aplicaciones'],
      imagenes: ['mocachin/01.webp', 'mocachin/02.webp', 'mocachin/03.webp', 'mocachin/04.webp', 'mocachin/05.webp', 'mocachin/06.webp', 'mocachin/07.webp', 'mocachin/08.webp', 'mocachin/09.webp', 'mocachin/10.webp', 'mocachin/11.webp', 'mocachin/12.webp', 'mocachin/13.webp', 'mocachin/14.webp', 'mocachin/15.webp'],
      herramientas: ['Illustrator', 'Photoshop'],
      enlaces: [{ texto: 'Ver en Behance', url: 'https://www.behance.net/gallery/248088163/mocachin' }],
    },
    {
      // 11 dic: las marcas en cuadrícula, una al lado de la otra y en su orden;
      // al tocar una se despliega abajo una fila con sus publicaciones, chiquitas
      // y sin mockups de teléfono. Mientras ella elige las mejores, cada marca
      // muestra las que se recortaron de sus láminas de "social media" (Drive).
      // Cetaphil sale sin Cones Group, y Dingo, Maalu y los profesionales de la
      // salud quedan fuera porque no están en su lista.
      id: 'redes-sociales', area: 'diseno', sub: ['redes'], titulo: 'Redes sociales', tipo: 'Social media · por marca', anio: '2022–2026', plantilla: 'marcas',
      portada: 'portadas/redes-sociales.webp', destacado: true,
      texto: 'Redes es lo que más he hecho: con la agencia Debar Inc., como diseñadora in-house de La Cocina Pickleball, para la Liga de Clubes de Pickleball, en Amarillo Creative Lab y por mi cuenta. Toca una marca para ver sus publicaciones.',
      marcas: [
        { nombre: 'Natuchips', con: 'Amarillo Creative Lab', ver: 'natuchips', privado: true },
        { nombre: 'La Cocina Pickleball', con: 'In-house', imagenes: ['redes-sociales/la-cocina-01.webp', 'redes-sociales/la-cocina-02.webp', 'redes-sociales/la-cocina-03.webp', 'redes-sociales/la-cocina-04.webp', 'redes-sociales/la-cocina-05.webp', 'redes-sociales/la-cocina-06.webp'], ver: 'la-cocina' },
        { nombre: 'LCP · Liga de Clubes de Pickleball', con: 'La Cocina Pickleball', imagenes: ['redes-sociales/lcp-01.webp', 'redes-sociales/lcp-02.webp', 'redes-sociales/lcp-03.webp', 'redes-sociales/lcp-04.webp', 'redes-sociales/lcp-05.webp', 'redes-sociales/lcp-06.webp'], ver: 'lcp' },
        { nombre: 'Universidad Monteávila', con: 'Por mi cuenta', ver: 'uma', pendiente: 'Publicaciones por agregar' },
        { nombre: 'Churromania', con: 'Debar Inc.', imagenes: ['redes-sociales/churromania-01.webp', 'redes-sociales/churromania-02.webp', 'redes-sociales/churromania-03.webp', 'redes-sociales/churromania-04.webp', 'redes-sociales/churromania-05.webp', 'redes-sociales/churromania-06.webp'] },
        { nombre: 'Aropharma', con: 'Debar Inc.', imagenes: ['redes-sociales/aropharma-01.webp', 'redes-sociales/aropharma-02.webp', 'redes-sociales/aropharma-03.webp', 'redes-sociales/aropharma-04.webp', 'redes-sociales/aropharma-05.webp', 'redes-sociales/aropharma-06.webp', 'redes-sociales/aropharma-07.webp'] },
        { nombre: 'Cetaphil', con: 'Debar Inc.', imagenes: ['redes-sociales/cetaphil-01.webp', 'redes-sociales/cetaphil-02.webp', 'redes-sociales/cetaphil-03.webp'] },
        { nombre: 'Point 4 Padel', con: 'Debar Inc.', imagenes: ['redes-sociales/point4padel-01.webp', 'redes-sociales/point4padel-02.webp', 'redes-sociales/point4padel-03.webp', 'redes-sociales/point4padel-04.webp'] },
        { nombre: 'Laboratorios Vincenti', con: 'Debar Inc.', imagenes: ['redes-sociales/vincenti-01.webp', 'redes-sociales/vincenti-02.webp'] },
      ],
      herramientas: ['Photoshop', 'Illustrator', 'Lightroom'],
      enlaces: [{ texto: 'Ver en Behance', url: 'https://www.behance.net/gallery/189150245/Social-Media-Design' }],
    },
    {
      // Una marca con varios trabajos: identidad, redes e impresos y BTL. Sale en
      // cada una de esas divisiones de Diseño. 11 dic: arriba de las láminas, una
      // pestaña por trabajo (la elegida se pinta del color del área).
      id: 'lcp', area: 'diseno', sub: ['identidad', 'redes', 'impresos'], titulo: 'LCP · Liga Venezolana de Clubes de Pickleball', tituloCorto: 'LCP Pickleball', tipo: 'Identidad visual', anio: '2024', plantilla: 'identidad',
      portada: 'portadas/lcp.webp',
      texto: 'Identidad para la Liga Venezolana de Clubes de Pickleball: concepto, paleta, tipografías, versiones del logo y sus aplicaciones en redes sociales, credenciales y merch.',
      proceso: ['Concepto', 'Paleta y tipografías', 'Aplicaciones en redes', 'Mockups y usos indebidos'],
      // Su manual completo de Drive (sin la lámina de cierre, que trae su teléfono).
      // Las dos láminas de "Materiales digitales / RRSS" van en su pestaña.
      pestanas: [
        { id: 'identidad-visual', titulo: 'Identidad visual', imagenes: ['lcp/01.webp', 'lcp/02.webp', 'lcp/03.webp', 'lcp/04.webp', 'lcp/05.webp', 'lcp/06.webp', 'lcp/07.webp', 'lcp/08.webp', 'lcp/09.webp', 'lcp/10.webp'] },
        { id: 'redes-sociales', titulo: 'Redes sociales', imagenes: ['lcp/redes-01.webp', 'lcp/redes-02.webp'] },
        { id: 'impresos-y-btl', titulo: 'Impresos y BTL', pendiente: 'El material para sus eventos.' },
      ],
      herramientas: ['Illustrator', 'Photoshop'],
      enlaces: [{ texto: 'Ver en Behance', url: 'https://www.behance.net/gallery/207706993/Diseno-de-Identidad-Visual-LCP' }, { texto: 'Instagram · @pickleball.lcp', url: 'https://www.instagram.com/pickleball.lcp/' }],
    },
    {
      // 11 dic: la misma diagramación de LCP. En "Identidad visual", primero su
      // animación (Drive, "Intro sin cambio") y después concepto, elementos
      // gráficos y calcomanías; en "Colecciones", sus fotos profesionales.
      id: 'outline', area: 'diseno', sub: ['identidad'], titulo: 'OUTLINE', tipo: 'Identidad visual · marca propia', anio: '2022', plantilla: 'identidad',
      portada: 'portadas/outline.webp',
      texto: 'Mi marca de franelas estampadas. La llevé de punta a punta: la marca, las colecciones, la operación y sus redes.',
      proceso: ['Dirección general', 'Dirección creativa de la marca', 'Operaciones y logística', 'Diseño gráfico para las camisas', 'Manejo de redes sociales'],
      pestanas: [
        { id: 'identidad-visual', titulo: 'Identidad visual', video: { tipo: 'archivo', src: 'video/outline.mp4', poster: 'proyectos/outline/video-poster.webp' }, imagenes: ['outline/02.webp', 'outline/03.webp', 'outline/04.webp'] },
        { id: 'colecciones', titulo: 'Colecciones', forma: 'grilla', imagenes: ['outline/foto-01.webp', 'outline/foto-02.webp', 'outline/foto-03.webp', 'outline/foto-04.webp', 'outline/foto-05.webp', 'outline/foto-06.webp', 'outline/foto-07.webp', 'outline/foto-08.webp', 'outline/foto-09.webp', 'outline/foto-10.webp', 'outline/foto-11.webp'] },
        { id: 'redes-sociales', titulo: 'Redes sociales', pendiente: 'Las publicaciones de @outline.ve.' },
      ],
      herramientas: ['Illustrator'],
      enlaces: [{ texto: 'Instagram · @outline.ve', url: 'https://www.instagram.com/outline.ve/' }],
    },
    {
      // 11 dic: llegó su manual por Drive. El texto sale de sus láminas; falta el año.
      id: 'souvenir', area: 'diseno', sub: ['identidad'], titulo: 'Souvenir', tipo: 'Rediseño de identidad visual', anio: '', plantilla: 'identidad',
      portada: 'portadas/souvenir.webp',
      texto: 'Rediseño del logo de Souvenir by Susana Carolina, una marca de accesorios femeninos: la S de Susana y la S de Souvenir se juntan en el isotipo, que reconstruí con cuadrículas y circunferencias, con una serif elegante, una paleta nueva y sus aplicaciones.',
      proceso: ['Análisis y tratamiento', 'Construcción del isotipo', 'Moodboard, paleta y tipografías', 'Aplicaciones y mockups'],
      imagenes: ['souvenir/01.webp', 'souvenir/02.webp', 'souvenir/03.webp', 'souvenir/04.webp', 'souvenir/05.webp', 'souvenir/06.webp', 'souvenir/07.webp', 'souvenir/08.webp', 'souvenir/09.webp', 'souvenir/10.webp', 'souvenir/11.webp', 'souvenir/12.webp', 'souvenir/13.webp', 'souvenir/14.webp'],
    },
    {
      id: 'bake-the-cake', area: 'diseno', sub: ['identidad', 'ilustracion'], titulo: 'Bake The Cake', tipo: 'Rebranding y menú ilustrado', anio: '2021', plantilla: 'identidad',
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
      // 4 dic: con la Monteávila también hizo redes e impresos; van en su página.
      id: 'uma', area: 'diseno', sub: ['ilustracion', 'redes', 'impresos'], titulo: 'Universidad Monteávila', tituloCorto: 'Universidad Monteávila', tipo: 'Mascota, redes e impresos', anio: '2020', plantilla: 'identidad',
      portada: 'portadas/uma.webp',
      premio: 'Ganadora · Mascota Universidad Monteávila 2020',
      texto: 'Un búho como mascota de la UMA, el diseño ganador de 2020 en la Universidad Monteávila: paleta, poses y aplicaciones en calcomanías, chapas, lanyards y hoodies.',
      proceso: ['Personaje y paleta', 'Poses', 'Aplicaciones'],
      pestanas: [
        { id: 'mascota', titulo: 'Mascota', imagenes: ['uma/01.webp', 'uma/02.webp', 'uma/03.webp', 'uma/04.webp', 'uma/05.webp', 'uma/06.webp', 'uma/07.webp', 'uma/08.webp', 'uma/09.webp', 'uma/10.webp', 'uma/11.webp', 'uma/12.webp'] },
        { id: 'redes-sociales', titulo: 'Redes sociales', pendiente: 'Las publicaciones que hice para la universidad.' },
        { id: 'impresos-y-btl', titulo: 'Impresos y BTL', pendiente: 'Los impresos que hice para la universidad.' },
      ],
      herramientas: ['Illustrator', 'Photoshop'],
      enlaces: [{ texto: 'La mascota en Behance', url: 'https://www.behance.net/gallery/126435623/Mascota-UMA-Buho' }],
    },
    {
      // 11 dic: pestañas de redes sociales, impresos y BTL y DUPR Nationals. La
      // portada nueva es el centro de su collage de DUPR, sin los bordes grises.
      id: 'la-cocina', area: 'diseno', sub: ['redes', 'impresos'], titulo: 'La Cocina Pickleball', tipo: 'Redes, impresos y DUPR Nationals', anio: '2023–2025', plantilla: 'identidad',
      portada: 'portadas/la-cocina.webp',
      texto: 'Fui la diseñadora in-house de La Cocina Pickleball: el contenido para sus redes y la identidad de su torneo DUPR Nationals, con el material para el evento.',
      pestanas: [
        { id: 'redes-sociales', titulo: 'Redes sociales', destacadas: 1, imagenes: ['la-cocina/01.webp', 'redes-sociales/la-cocina-01.webp', 'redes-sociales/la-cocina-02.webp', 'redes-sociales/la-cocina-03.webp', 'redes-sociales/la-cocina-04.webp', 'redes-sociales/la-cocina-05.webp', 'redes-sociales/la-cocina-06.webp'] },
        { id: 'impresos-y-btl', titulo: 'Impresos y BTL', pendiente: 'El material impreso y de punto de venta.' },
        { id: 'dupr-nationals', titulo: 'DUPR Nationals', pendiente: 'La identidad del torneo y el material del evento.' },
      ],
      herramientas: ['Photoshop', 'Illustrator'],
      enlaces: [{ texto: 'Instagram de La Cocina', url: 'https://www.instagram.com/lacocina.pickleball/' }],
    },
    {
      // Por contrato no puede mostrarlo en público: tarjeta con clave.
      // En el prototipo la clave se revisa en el navegador; al lanzar, la ficha
      // y sus imágenes van protegidas en el servidor (PHP en Hostinger).
      id: 'natuchips', area: 'diseno', sub: ['redes', 'impresos'], titulo: 'Natuchips', tipo: 'Proyecto privado', anio: '',
      // Clave de prueba: "natuchips" (va su SHA-256, no la clave).
      privado: 'e8886b9ff6535aa39b8cccc9bb1f81ccedf9b74dcf71341392c91fd23d75dced', pendiente: 'Material por agregar',
      texto: 'Por contrato, este trabajo no se muestra en público. Si quieres verlo, escríbeme y te paso la clave.',
    },

    {
      id: 'barril', area: 'cine', tambien: ['animacion'], sub: ['cortometrajes', '2d'], titulo: 'El Barril de Amontillado', tipo: 'Cortometraje animado', anio: '2023',
      portada: 'portadas/barril.webp',
      texto: 'Corto animado en equipo basado en el cuento de Edgar Allan Poe: adaptación a guion, guion técnico, storyboard, fondos, diseño de personajes, rigging y animación.',
      proceso: ['Guion y guion técnico', 'Storyboard', 'Fondos y personajes', 'Rigging, animación y edición'],
      video: { tipo: 'youtube', id: 'RP6w4X-jmvk' },
      extras: [{ tipo: 'behance', id: 'C3S53KBJSGP' }, { tipo: 'behance', id: '7iVcgnHGSzE' }],
      imagenes: ['barril/01.webp', 'barril/02.webp', 'barril/03.webp', 'barril/04.webp', 'barril/05.webp', 'barril/06.webp', 'barril/07.webp', 'barril/08.webp', 'barril/09.webp', 'barril/10.webp', 'barril/11.webp', 'barril/12.webp', 'barril/13.webp', 'barril/14.webp'],
      herramientas: ['After Effects', 'Illustrator', 'Photoshop'],
      enlaces: [{ texto: 'Ver en YouTube', url: 'https://www.youtube.com/watch?v=RP6w4X-jmvk' }, { texto: 'Making of en Behance', url: 'https://www.behance.net/gallery/175283777/El-Barril-de-Amontillado-Cortometraje-Animado' }],
    },
    {
      id: 'caramelin', area: 'cine', tambien: ['animacion'], sub: ['cortometrajes', '2d'], titulo: 'Caramelín', tipo: 'Cortometraje animado 2D', anio: '2023',
      portada: 'ig/CoJAoYzj1VB.webp',
      texto: 'Cortometraje animado en 2D.',
      video: { tipo: 'instagram', id: 'CoJAoYzj1VB' },
      enlaces: [{ texto: 'Ver en Instagram', url: 'https://www.instagram.com/p/CoJAoYzj1VB/' }],
    },
    {
      id: 'hidden-moves', area: 'cine', tambien: ['animacion'], sub: ['cortometrajes', '3d'], titulo: 'Hidden Moves', tipo: 'Corto experimental 3D', anio: '2017',
      portada: 'portadas/hidden-moves.webp',
      texto: 'Corto experimental en animación 3D.',
      video: { tipo: 'youtube', id: 'HnRqYI3zqC0' },
      ig: [{ id: 'Bc_T5HanUIM', texto: 'Proceso' }],
      enlaces: [{ texto: 'Ver en YouTube', url: 'https://www.youtube.com/watch?v=HnRqYI3zqC0' }, { texto: 'El proceso en Instagram', url: 'https://www.instagram.com/p/Bc_T5HanUIM/' }],
    },
    {
      id: 'negozoo', area: 'cine', sub: ['documentales'], titulo: 'Negozoo', tipo: 'Documental', anio: '2019',
      portada: 'portadas/negozoo.webp',
      texto: 'Documental hecho en equipo.',
      video: { tipo: 'youtube', id: '7pJ6t7Y-fP4' },
      enlaces: [{ texto: 'Ver en YouTube', url: 'https://www.youtube.com/watch?v=7pJ6t7Y-fP4' }],
    },
    {
      // 11 dic: "el otro documental". Todavía no se estrena; ella pasa el póster y
      // le pregunta a la profesora si puede mostrar los motion graphics que hizo.
      id: 'las-evas', area: 'cine', tambien: ['animacion'], sub: ['documentales', 'motion'], titulo: 'Las Evas', tipo: 'Documental · motion graphics', anio: '',
      pendiente: 'Por estrenar · póster por agregar',
      texto: 'Un documental que todavía no se ha estrenado. Hice sus motion graphics.',
    },
    {
      // 11 dic: su logo de portada. El video es la lista de videos largos del canal
      // (UULF + el id del canal sin "UC"): YouTube muestra primero el más nuevo, así
      // que cuando suben un episodio aparece solo. Ojo: esa lista también trae los
      // vlogs del canal; en Hostinger se puede filtrar solo los "EP #" con su RSS.
      // "Escena poscréditos con alebri" es su sección: la de 1984 está en su Instagram.
      id: 'podcast', area: 'contenido', tambien: ['cine'], sub: ['podcast-cine', 'cultura'], titulo: 'Quemadito Podcast', tituloCorto: 'Quemadito', tipo: 'Podcast en video · co-creadora y host', anio: '2025', plantilla: 'lado',
      portada: 'portadas/quemadito.webp',
      video: { tipo: 'youtube-lista', id: 'UULFu4KV_PTlc76yrCgIikR7rg', poster: 'redes/quemadito-logo.webp', titulo: 'El último episodio' },
      texto: 'Quemadito es el podcast que co-creé y conduzco desde febrero de 2025: episodios dedicados al análisis, el disfrute y la difusión del cine. Me encargo de la conceptualización, la producción, la identidad gráfica y la estrategia de contenido, e investigo cada película desde una mirada analítica y de autor.',
      ig: [{ id: 'DUyw4MjkZKL', texto: 'Escena poscréditos · 1984' }, { id: 'DXrz17lFiXx', texto: 'Carrusel · Gaslight' }, { id: 'DXffwqgFma9', texto: 'Carrusel · Si te gustaron estas películas' }],
      masPendiente: 'Más escenas poscréditos',
      enlaces: [{ texto: 'Canal de YouTube · @QuemaditoPodcast', url: 'https://www.youtube.com/@QuemaditoPodcast' }, { texto: 'Último episodio: ¿Obsession es la sorpresa del año? (EP #64)', url: 'https://www.youtube.com/watch?v=BhVFAS8F6kk' }],
    },

    {
      id: 'demo-reel', area: 'animacion', sub: ['2d', '3d'], titulo: 'Demo reel', tipo: 'Animación 2D y 3D', anio: '2023',
      portada: 'portadas/demo-reel.webp', destacado: true,
      texto: 'Una selección de mi animación en 2D y 3D.',
      video: { tipo: 'behance', id: '8UMvPCorUIE' },
      herramientas: ['Autodesk Maya', 'After Effects', 'Illustrator', 'Photoshop'],
      enlaces: [{ texto: 'Ver en Behance', url: 'https://www.behance.net/gallery/177248039/Demo-Reel-Animacion' }],
    },
    {
      id: 'the-one', area: 'animacion', sub: ['lyric', 'tradicional'], titulo: 'the 1', tipo: 'Lyric video · animación tradicional', anio: '2023',
      portada: 'ig/CwlnqMVLL1H.webp', vertical: true, encuadre: 'center 41%',
      texto: 'Lyric video de "the 1", de Taylor Swift, en animación tradicional.',
      video: { tipo: 'instagram', id: 'CwlnqMVLL1H' },
      ig: [{ id: 'CwwP58xsjms', texto: 'Proceso · los dibujos' }, { id: 'Cw3Wsp5Oa9S', texto: 'Proceso · cómo lo hicimos' }],
      enlaces: [{ texto: 'Ver en Instagram', url: 'https://www.instagram.com/p/CwlnqMVLL1H/' }],
    },
    {
      id: 'starting-line', area: 'animacion', sub: ['lyric', 'tradicional'], titulo: 'Starting Line', tipo: 'Lyric video · animación tradicional', anio: '2026',
      portada: 'ig/DezXRBDsOuC.webp', vertical: true,
      texto: 'Lyric video en animación tradicional.',
      video: { tipo: 'instagram', id: 'DezXRBDsOuC' },
      enlaces: [{ texto: 'Ver en Instagram', url: 'https://www.instagram.com/p/DezXRBDsOuC/' }],
    },
    {
      id: 'pretty', area: 'animacion', sub: ['lyric', 'tradicional'], titulo: 'Pretty', tipo: 'Lyric video · animación tradicional', anio: '2026',
      portada: 'ig/DfnVPTzA1BT.webp',
      texto: 'Lyric video en animación tradicional.',
      video: { tipo: 'instagram', id: 'DfnVPTzA1BT' },
      enlaces: [{ texto: 'Ver en Instagram', url: 'https://www.instagram.com/p/DfnVPTzA1BT/' }],
    },
    {
      id: 'haunted-mansion', area: 'animacion', sub: ['lyric', '2d'], titulo: 'Haunted Mansion', tipo: 'Lyric video · animación 2D', anio: '2020',
      portada: 'ig/CHBvDUcDLXa.webp',
      texto: 'Lyric video de "Grim Grinning Ghosts", la canción de Haunted Mansion, en animación 2D.',
      video: { tipo: 'instagram', id: 'CHBvDUcDLXa' },
      enlaces: [{ texto: 'Ver en Instagram', url: 'https://www.instagram.com/p/CHBvDUcDLXa/' }],
    },
    {
      id: 'mi-suerte', area: 'animacion', sub: ['lyric', '2d'], titulo: 'Mi suerte', tipo: 'Lyric video · animación 2D', anio: '2020',
      portada: 'ig/CFDjEtPDXZz.webp', vertical: true,
      texto: 'Lyric video de "Mi suerte" en animación 2D.',
      video: { tipo: 'instagram', id: 'CFDjEtPDXZz' },
      enlaces: [{ texto: 'Ver en Instagram', url: 'https://www.instagram.com/p/CFDjEtPDXZz/' }],
    },
    {
      id: 'negocio-de-la-vida', area: 'animacion', sub: ['intro-podcast'], titulo: 'El Negocio de la Vida', tipo: 'Intro animada de podcast', anio: '2021',
      portada: 'portadas/intro-negocio-de-la-vida.webp',
      texto: 'Intro animada para el podcast El Negocio de la Vida.',
      video: { tipo: 'behance', id: 'R5VxTqSF6_B' },
      herramientas: ['After Effects', 'Illustrator'],
      enlaces: [{ texto: 'Ver en Behance', url: 'https://www.behance.net/gallery/126431985/Intro-Animada-El-Negocio-de-la-Vida-Podcast' }],
    },
    {
      id: 'energia-que-cura', area: 'animacion', sub: ['intro-podcast'], titulo: 'Energía que Cura', tipo: 'Intro animada de podcast', anio: '2021',
      portada: 'portadas/intro-energia-que-cura.webp',
      texto: 'Intro animada para Energía que Cura.',
      video: { tipo: 'behance', id: 'Ts9NPTPPXYy' },
      herramientas: ['After Effects', 'Illustrator'],
      enlaces: [{ texto: 'Ver en Behance', url: 'https://www.behance.net/gallery/126432731/Intro-Animada-Energia-que-Cura' }],
    },

    {
      id: 'arte', area: 'contenido', sub: ['arte'], titulo: 'Arte e ilustración', tipo: 'Publicaciones en Instagram', anio: '2024–2026',
      portada: 'ig/DAZWz7WSkHZ.webp',
      texto: 'Ilustraciones y arte que publico en mi Instagram.',
      ig: [{ id: 'DAZWz7WSkHZ', texto: 'Hay conexiones tan fuertes' }, { id: 'C-TXxaiy2m3', texto: 'Ilustración' }, { id: 'DKxtfTCpIEc', texto: 'Ilustración' }, { id: 'DFY8pEPvrtb', texto: 'Con la Universidad Monteávila' }, { id: 'DZqhPL0glKF', texto: 'Arte' }],
      enlaces: [{ texto: 'Mi Instagram', url: 'https://www.instagram.com/byalebri/' }],
    },
    {
      id: 'analisis', area: 'contenido', tambien: ['cine'], sub: ['reflexiones', 'capsulas'], titulo: 'Análisis y reflexiones', tipo: 'Videos y publicaciones', anio: '2024–2026',
      portada: 'ig/DUyw4MjkZKL.webp', vertical: true, encuadre: 'center 62%',
      texto: 'Mis análisis de cine y mis reflexiones, en video y en publicaciones.',
      ig: [{ id: 'DUyw4MjkZKL', texto: '1984' }, { id: 'DDIpFwvS3Fp', texto: 'Civil War' }, { id: 'C5haum_rgsB', texto: 'La animación no es un género' }, { id: 'Df0hk1NxZFm', texto: 'No es que no te guste leer' }, { id: 'DEBNETnyra0', texto: 'The magic of filling places' }],
      enlaces: [{ texto: 'Mi Instagram', url: 'https://www.instagram.com/byalebri/' }],
    },
    {
      id: 'golden', area: 'contenido', sub: ['colaboraciones'], titulo: 'Golden', tipo: 'Colaboración con marca', anio: '2025',
      portada: 'ig/DNyxQZ54uwJ.webp', vertical: true, encuadre: 'center 58%',
      texto: 'Contenido que hicimos con Golden.',
      ig: [{ id: 'DNyxQZ54uwJ', texto: 'Colaboración' }, { id: 'DS7xdk2kdB7', texto: 'Colaboración' }],
      enlaces: [{ texto: 'Ver en Instagram', url: 'https://www.instagram.com/p/DNyxQZ54uwJ/' }],
    },
    {
      id: 'los-costillas', area: 'contenido', sub: ['colaboraciones'], titulo: 'Los Costillas', tipo: 'Colaboración con marca', anio: '2026',
      portada: 'ig/DV4GeekEYz8.webp', vertical: true,
      texto: 'Contenido que hicimos con Los Costillas.',
      ig: [{ id: 'DV4GeekEYz8', texto: 'Colaboración' }],
      enlaces: [{ texto: 'Ver en Instagram', url: 'https://www.instagram.com/p/DV4GeekEYz8/' }],
    },
    {
      id: 'monteavila', area: 'contenido', sub: ['colaboraciones', 'arte'], titulo: 'Ilustración con la UMA', tipo: 'Colaboración · Universidad Monteávila', anio: '2025',
      portada: 'ig/DFY8pEPvrtb.webp',
      texto: 'Una ilustración que hicimos con la Universidad Monteávila, y su proceso.',
      ig: [{ id: 'DFY8pEPvrtb', texto: 'La ilustración' }, { id: 'DF3zpvwSdMb', texto: 'Proceso' }],
      enlaces: [{ texto: 'Ver en Instagram', url: 'https://www.instagram.com/p/DFY8pEPvrtb/' }],
    },
    {
      id: 'tiktok', area: 'contenido', sub: ['lifestyle'], titulo: 'TikTok', tipo: 'Lifestyle · mi día a día', anio: '',
      marca: '@byalebri',
      texto: 'Una ventana a mi vida en el día a día.',
      enlaces: [{ texto: 'Ver en TikTok', url: 'https://www.tiktok.com/@byalebri' }],
    },
    {
      id: 'substack', area: 'contenido', sub: ['reflexiones'], titulo: 'Substack', tipo: 'Mis textos', anio: '',
      marca: '@byalebri',
      texto: 'Donde escribo.',
      enlaces: [{ texto: 'Leer en Substack', url: 'https://substack.com/@byalebri' }],
    },
  ],

  // Reconocimientos: de su CV (24 nov). 4 dic: el premio grande y abajo, en gris,
  // dónde. Faltan sus fotos de los reconocimientos.
  premios: [
    { titulo: 'Shortlist Digital', lugar: 'Young Lions Cannes Venezuela · 2026', area: 'animacion' },
    { titulo: 'Mención Especial', lugar: 'Cortoscopio 2023 · Raíces · Unión Europea en Venezuela', area: 'cine' },
    { titulo: 'Selección oficial', lugar: 'Cortoscopio 2023 · Unión Europea en Venezuela y Oportunidad AC', area: 'cine' },
    { titulo: 'Cum laude', lugar: 'Comunicación Social · Universidad Monteávila · 4.º lugar de la promoción', area: 'contenido' },
    { titulo: 'Mascota ganadora', lugar: 'Universidad Monteávila · 2020', area: 'diseno' },
  ],

  // Experiencia: línea de tiempo horizontal, de izquierda (lo primero) a derecha,
  // como en LinkedIn y sin la descripción de cada cargo (4 dic). En Amarillo
  // Creative Lab su cargo es para Natuchips: no se nombra hasta que ella confirme.
  experiencia: [
    { lugar: 'Debar Inc.', fechas: 'Ago 2022 – Sep 2023', roles: ['Pasante de producción', 'Pasante de diseño', 'Diseñadora gráfica junior'] },
    { lugar: 'La Cocina Pickleball', fechas: 'Oct 2023 – Ene 2025', roles: ['Lead Graphic Designer'] },
    { lugar: 'Amarillo Creative Lab', fechas: 'Jun 2025 – actualidad', roles: ['Lead Graphic Designer'] },
  ],
  proyectosPersonales: [
    { nombre: 'Quemadito Podcast', rol: 'Co-creadora y host', fechas: 'Feb 2025 – actualidad', proyecto: 'podcast' },
    { nombre: 'OUTLINE', rol: 'Mi marca de franelas', fechas: '2022', proyecto: 'outline' },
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
