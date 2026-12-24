// Contenido en inglés (24 dic). Se mezcla sobre window.ALEBRI (datos.js) cuando la
// web está en inglés: los objetos, clave por clave; "proyectos" y "pestanas", por su id;
// las demás listas, por posición ({} = sin cambios); las listas de textos (pasos,
// cargos) se reemplazan enteras. Solo va lo que cambia en inglés: ids, rutas, enlaces,
// números y nombres propios salen de datos.js.
// Los textos marcados "(suyo)" son de su documento (referencia/feedback-2026-12-23/
// originales/textos-web-alebri-bilingue.docx) o de sus audios ("Coming soon"), tal
// como los escribió. El resto es traducción nuestra, por revisar: está en
// referencia/feedback-2026-12-23/traducciones-por-revisar.md.
window.ALEBRI_EN = {
  contenido: {
    areas: {
      diseno: {
        nombre: 'Design',
        texto: 'Visual identity, social media, illustration, print and BTL.', // (suyo)
      },
      animacion: {
        nombre: 'Animation',
        texto: '2D, 3D, traditional animation, motion graphics, lyric videos and podcast intros.', // (suyo)
      },
      cine: {
        nombre: 'Film',
        texto: 'Short films, documentaries, podcasts and film analysis videos.', // (suyo)
      },
      contenido: {
        nombre: 'Content',
        texto: 'Art, culture, reflections, lifestyle and collaborations.', // (suyo)
      },
    },
    subareas: {
      diseno: {
        identidad: 'Visual identity',
        redes: 'Social media',
        ilustracion: 'Illustration',
        impresos: 'Print and BTL',
      },
      animacion: { tradicional: 'Traditional', 'intro-podcast': 'Podcast intros' },
      cine: { cortometrajes: 'Short films', documentales: 'Documentaries', capsulas: 'Explainers and analysis' },
      contenido: { arte: 'Art', cultura: 'Culture', reflexiones: 'Reflections', colaboraciones: 'Collaborations' },
    },
    numeros: [
      { texto: 'Brands I’ve worked with' },
      { texto: 'Years of experience' }, // (suyo)
      {
        texto: 'Animated short films', // (suyo)
        junto: { texto: 'Documentaries' }, // (suyo)
      },
    ],
    proyectos: {
      raices: {
        tipo: '2D Animated Short Film', // (suyo)
        premio: 'Special Mention · Cortoscopio 2023',
        texto: '2D animated short film that aims to raise awareness of a serious environmental issue in Caracas: the indiscriminate and irresponsible removal of trees.\n\nOfficial selection of Cortoscopio 2023, the European Union’s short film competition, where it received a Special Jury Mention in the Youth and Environment category.', // (suyo)
        proceso: [
          'Story & scriptwriting', // (suyo)
          'Character design', // (suyo)
          'Storyboarding', // (suyo)
          'Rigging', // (suyo)
          'Animation in After Effects', // (suyo)
          'Editing & music selection', // (suyo)
          'Poster design', // (suyo)
        ],
        pestanas: {
          cortometraje: { titulo: 'Short Film' },
          proceso: {
            titulo: 'Process',
            videos: [
              { texto: 'First animation test and final result' },
              { texto: 'From storyboard to final result' },
            ],
          },
        },
        enlaces: [
          { texto: 'Watch on YouTube' },
          { texto: 'Making of on Behance' },
        ],
      },
      mocachin: {
        tipo: 'Visual Identity',
        texto: 'Visual identity design for a specialty coffee shop project in Mexico, with an innovative, approachable and welcoming concept.', // (suyo)
        proceso: [
          'Creative brief & moodboard', // (suyo)
          'Concept development, logo & mascot design', // (suyo)
          'Color palette & typography', // (suyo)
          'Brand applications', // (suyo)
        ],
        enlaces: [
          { texto: 'View on Behance' },
        ],
      },
      'redes-sociales': {
        titulo: 'Social Media', // (suyo)
        tipo: 'Social Media · By Brand',
        texto: 'Design and production of digital content for social media, including static and animated assets tailored to each brand’s visual identity and communication needs.\n\nProjects developed under the intellectual property of Amarillo Creative Lab and Debar Inc. are credited accordingly for each brand. This selection also includes freelance work and projects developed within in-house design teams.', // (suyo)
        marcas: [
          {},
          {},
          {},
          { con: 'Freelance' },
          {},
          {},
          {},
          {},
        ],
        enlaces: [
          { texto: 'View on Behance' },
        ],
      },
      lcp: {
        tipo: 'Visual Identity',
        texto: 'Visual identity design and development for Venezuela’s first pickleball club league, which organized the country’s first interclub tournament. The project covered everything from brand conceptualization to social media design and printed materials for the tournament.', // (suyo)
        proceso: [
          'Creative brief & moodboard', // (suyo)
          'Concept development, logo & mascot design', // (suyo)
          'Color palette & typography', // (suyo)
          'Brand applications', // (suyo)
        ],
        pestanas: {
          'identidad-visual': { titulo: 'Visual Identity' },
          'redes-sociales': { titulo: 'Social Media' },
        },
        enlaces: [
          { texto: 'View on Behance' },
          {},
        ],
      },
      outline: {
        tipo: 'Clothing Brand · Independent Project', // (suyo)
        texto: 'Custom printed T-shirt brand featuring entirely original designs.', // (suyo)
        proceso: [
          'Brand management', // (suyo)
          'Creative direction', // (suyo)
          'Operations & logistics', // (suyo)
          'Financial management', // (suyo)
          'Graphic design', // (suyo)
          'Social media management', // (suyo)
          'Customer service', // (suyo)
        ],
        pestanas: {
          'identidad-visual': { titulo: 'Visual Identity' },
          colecciones: { titulo: 'Collections' },
          'redes-sociales': { titulo: 'Social Media' },
        },
      },
      souvenir: {
        tipo: 'Visual Identity Redesign',
        texto: 'Visual identity redesign based on an analysis of the existing brand, preserving its original concept.\n\nThe project focused on refining the brand symbol’s proportions, symmetry and visual balance, alongside improvements to the color palette and typography, to achieve a more cohesive, elegant and professional visual identity.', // (suyo)
        proceso: [
          'Visual identity analysis & refinement', // (suyo)
          'Brand symbol reconstruction', // (suyo)
          'Moodboard', // (suyo)
          'Color palette & typography', // (suyo)
          'Brand applications & mockups', // (suyo)
        ],
      },
      'bake-the-cake': {
        texto: 'Rebranding and illustrated menu design for a bakery business.\n\nThe project aimed to refresh the brand’s image with a more approachable, professional and cohesive visual identity, using simple geometric shapes to create a playful and distinctive graphic language.', // (suyo)
        proceso: [
          'Visual identity redesign', // (suyo)
          'Color palette & typography', // (suyo)
          'Graphic asset development', // (suyo)
          'Illustration', // (suyo)
          'Menu design & layout', // (suyo)
        ],
        pestanas: {
          'identidad-visual': { titulo: 'Visual Identity' },
          'menu-ilustrado': { titulo: 'Illustrated Menu' },
        },
        enlaces: [
          { texto: 'Rebranding on Behance' },
          { texto: 'Menu on Behance' },
        ],
      },
      uma: {
        anio: '2020–present',
        texto: 'Freelance graphic design support for Universidad Monteávila, developing digital and print materials aligned with its visual identity and institutional communication needs. The work ranges from social media content to graphic assets for events and brand activations.', // (suyo)
        proceso: [
          'Graphic design', // (suyo)
          'Social media design', // (suyo)
          'Flyers & print materials', // (suyo)
          'Event & brand activation graphics', // (suyo)
          'Visual identity applications', // (suyo)
        ],
        pestanas: {
          'redes-sociales': { titulo: 'Social Media' }, // (suyo)
          'impresos-y-btl': {
            titulo: 'Print materials', // (suyo)
            tituloPosts: 'Other designs',
          },
          mascota: {
            titulo: 'Mascot design', // (suyo)
            subtitulo: 'Winner of the Universidad Monteávila 2020 mascot design contest.',
          },
        },
        enlaces: [
          { texto: 'The mascot on Behance' },
        ],
      },
      'la-cocina': {
        tipo: 'In-house Graphic Designer', // (suyo)
        texto: 'La Cocina Pickleball was a company dedicated to promoting pickleball through Las Canchitas and the organization of international events in partnership with DUPR, with a presence across Venezuela, Puerto Rico, the United States and Spain.\n\nAs an in-house graphic designer, I was responsible for:', // (suyo)
        proceso: [
          'Brand key visual (KV) development', // (suyo)
          'Social media design', // (suyo)
          'Key visual development for national and international events', // (suyo)
          { texto: 'Visual identity development for its partner league, LCP' }, // (suyo)
        ],
        pestanas: {
          'redes-sociales': { titulo: 'Social Media' },
          'dupr-nationals': {
            subtitulo: 'Venezuela’s first national pickleball tournament, organized in partnership with DUPR, welcomed 300+ attendees and world-class professional players from Puerto Rico, the United States and Spain.', // (suyo)
            lugares: [
              {
                ig: [
                  { texto: 'Making the backdrop', nota: 'With Andrea Goncalves' },
                  { texto: 'The easter eggs in the backdrop' },
                  {},
                ],
              },
              { lugar: 'Spain' },
              {},
            ],
          },
        },
        enlaces: [
          { texto: 'La Cocina on Instagram' },
        ],
      },
      natuchips: {
        tipo: 'Private Project',
        texto: 'Due to a contract, this work can’t be shown publicly. If you’d like to see it, write to me and I’ll send you the password.',
        textoAbierto: 'Development and execution of the brand’s visual communication, including social media design, motion graphics, advertising campaigns, POP materials and brand experiences.\n\nSee a selection of work published on the brand’s official channels.',
        pestanas: {
          'redes-sociales': { titulo: 'Social Media', pendiente: 'Natuchips posts.' },
          campanas: {
            titulo: 'Campaigns',
            campanas: [
              { titulo: 'New brand image launch', pendiente: 'The launch of the new brand image.' },
              {
                titulo: 'Carnival and Holy Week',
                secciones: [
                  { titulo: 'Carnival', pendiente: 'Carnival posts.' },
                  { titulo: 'Holy Week', pendiente: 'Holy Week posts.' },
                ],
              },
              {
                titulo: 'Yuca launch',
                subtitulo: 'Campaign graphics for point of sale, digital BTL and a brand trip to El Vigía.',
                pendiente: 'The launch of Natuchips Yuca.',
              },
              { titulo: 'Yuca Limón launch', pendiente: 'The launch of Natuchips Yuca Limón.' },
              { titulo: 'Multibrand Christmas 2026', pendiente: 'The multibrand Christmas 2026 campaign.' },
            ],
          },
          'golea-y-gana': {
            subtitulo: '(Doritos, official sponsor of FIFA 2026)',
            pendiente: 'Photos and video from Golea y gana.',
          },
        },
      },
      barril: {
        tipo: '2D Animated Short Film', // (suyo)
        detalle: 'Final Degree Project · Universidad Monteávila (Social Communication)', // (suyo)
        texto: 'Animated short film based on Edgar Allan Poe’s short story of the same name, developed as a final degree project by a team of three.', // (suyo)
        proceso: [
          'Team leadership', // (suyo)
          'Short story adaptation for the screen', // (suyo)
          'Screenplay', // (suyo)
          'Shooting script',
          'Storyboarding', // (suyo)
          'Background design', // (suyo)
          'Character design', // (suyo)
          'Rigging', // (suyo)
          'Animation', // (suyo)
          'Editing', // (suyo)
          'Teamwork', // (suyo)
        ],
        pestanas: {
          cortometraje: { titulo: 'Short Film' },
          proceso: {
            titulo: 'Process',
            videos: [
              { texto: 'Animating in After Effects' },
              { texto: 'From video reference to animation' },
            ],
          },
        },
        enlaces: [
          { texto: 'Watch on YouTube' },
          { texto: 'Making of on Behance' },
        ],
      },
      caramelin: {
        tipo: '2D Animated Short Film', // (suyo)
        detalle: 'Academic Project · Universidad Monteávila', // (suyo)
        texto: 'Collaborative animation project developed as part of the Animated Film elective during the sixth semester of the Social Communication degree at Universidad Monteávila.', // (suyo)
        proceso: ['Creative direction', 'Character animation', 'Final editing'], // (suyo)
        pestanas: {
          cortometraje: { titulo: 'Short Film' },
        },
        enlaces: [
          { texto: 'Watch on Instagram' },
        ],
      },
      'hidden-moves': {
        tipo: 'Experimental 3D Animated Short Film', // (suyo)
        texto: 'This project holds a special place in my heart because it was my very first experience with animation. I created it when I was just 16 years old and still in high school. It was how I first became familiar with Maya and began to understand the fundamental principles of animation.\n\nAn experimental 3D animated short film that follows a ball left alone in a room as it begins to explore its surroundings. Through interactions with objects on a desk and an unexpected storm, it embarks on a little journey of discovery.', // (suyo)
        proceso: [
          'Original concept', // (suyo)
          '3D modeling', // (suyo)
          '3D environment design', // (suyo)
          'Animation', // (suyo)
          'Final editing', // (suyo)
          'Music selection', // (suyo)
        ],
        pestanas: {
          cortometraje: { titulo: 'Short Film' },
          proceso: { titulo: 'Process' },
        },
        enlaces: [
          { texto: 'Watch on YouTube' },
          { texto: 'The process on Instagram' },
        ],
      },
      negozoo: {
        tipo: 'Documentary', // (suyo)
        texto: 'A documentary born out of my interest in animal welfare and my desire to shed light on the cruelty behind the zoo industry. The project seeks to question the living conditions of animals in different zoos across Caracas and highlight their shortcomings in terms of animal welfare.\n\nDeveloped as a team project during my high school years, the documentary included visits to El Pinar Zoo, Parque del Este and Expanzoo.', // (suyo)
        proceso: [
          'Concept development', // (suyo)
          'Direction', // (suyo)
          'On-location filming', // (suyo)
          'Video editing', // (suyo)
          'Music selection', // (suyo)
          'Final cut', // (suyo)
        ],
        pestanas: {
          documental: { titulo: 'Documentary' },
        },
        enlaces: [
          { texto: 'Watch on YouTube' },
        ],
      },
      'las-evas': {
        tipo: 'Documentary', // (suyo)
        estreno: 'Coming soon', // (suyo)
        texto: 'I worked on the documentary as Head of Animation, leading a three-person team responsible for the development and production of the film’s motion graphics.\n\nA documentary exploring the stories of four women who have survived gender-based violence, examining the social and cultural patterns behind their experiences and their journey toward healing through mutual support.', // (suyo)
        pestanas: {
          trailer: { titulo: 'Trailer' },
        },
        enlaces: [
          { texto: 'Watch the trailer on YouTube' },
        ],
      },
      podcast: {
        tipo: 'Video Podcast · Co-creator & host', // (suyo)
        video: { titulo: 'The latest episode' },
        texto: 'Quemadito Podcast is an independent audiovisual project born out of our shared passion for film and our desire to keep the conversation going after watching a movie. Through research, film analysis, humor and conversation, we explore the stories and contexts behind each film, extending the moviegoing experience beyond the screen.\n\nBecause cinema doesn’t end when the credits roll.', // (suyo)
        bloques: [
          {
            titulo: 'Post-Credit Scenes',
            items: [
              { texto: 'A decade of friendship' },
              { texto: 'The Oscar nominations' },
              { texto: 'Freakier Friday' },
              { texto: 'The Fantastic Four' },
              { texto: 'What we watched in April' },
              { texto: 'How to beat Ticketmaster' },
              { texto: '1984 and The Secret Agent' },
            ],
          },
          {
            titulo: 'Carousels',
            items: [
              { texto: 'Follow the emoji' },
              { texto: 'If you liked these movies' },
              { texto: 'My top 10 of 2025' },
              {},
            ],
          },
          {
            titulo: 'Collaborations',
            items: [
              { texto: 'Golden · our first PR package' },
              { texto: 'Golden · a vintage trip' },
              { texto: 'Los Costillas · Oscar predictions' },
              { texto: 'Los Costillas · EP #56 on YouTube' },
            ],
          },
        ],
        enlaces: [
          { texto: 'YouTube channel · @QuemaditoPodcast' },
          {},
          { texto: 'Latest episode: ¿Obsession es la sorpresa del año? (EP #64)' },
        ],
      },
      'demo-reel': {
        tipo: '2D and 3D Animation',
        texto: 'A selection of projects made from 2020 to 2023.',
        enlaces: [
          { texto: 'View on Behance' },
        ],
      },
      'lyric-videos': {
        tipo: 'Traditional and 2D Animation',
        texto: 'Lyric videos I’ve created using traditional and 2D animation techniques. Select one to watch.', // (suyo)
        bloques: [
          {
            items: [
              { nota: 'Traditional animation · 2026' },
              { nota: 'Traditional animation · 2026' },
              { nota: 'Traditional animation · 2023' },
              { nota: '2D animation · 2020' },
              { nota: '2D animation · 2020' },
            ],
          },
          {
            items: [
              { texto: 'The drawings' },
              { texto: 'How we made it' },
            ],
          },
        ],
      },
      'intros-podcast': {
        titulo: 'Podcast Intros', // (suyo)
        tipo: 'Animated Intros',
        texto: 'Two animated podcast intros for El Negocio de la Vida and Energía que Cura. Select one to watch.', // (suyo)
        enlaces: [
          { texto: 'Energía que Cura on Behance' },
          { texto: 'El Negocio de la Vida on Behance' },
        ],
      },
      arte: {
        titulo: 'Art & Illustration',
        tipo: 'Instagram Posts',
        texto: 'Some stories can’t always be expressed through words. That’s why I turn to other forms of artistic expression, such as illustration, video editing and visual storytelling, to communicate my thoughts, reflections and feelings.', // (suyo)
        bloques: [
          {
            items: [
              { texto: 'Some connections are so strong' },
              { texto: 'Illustration' },
              { texto: 'Illustration' },
              { texto: 'With Universidad Monteávila' },
              { texto: 'Art' },
            ],
          },
        ],
      },
      analisis: {
        titulo: 'Analysis & Reflections',
        tipo: 'Videos and Posts',
        texto: 'I believe the most interesting part of consuming content isn’t finding answers, but discovering new questions. This is a space where I share analyses and reflections inspired by my curiosity and the ideas that encourage me to keep questioning what I watch, hear and read.', // (suyo)
        bloques: [
          {
            items: [
              { texto: '1984 and The Secret Agent' },
              {},
              { texto: 'Animation is not a genre' },
              { texto: 'It’s not that you don’t like reading' },
              {},
            ],
          },
        ],
      },
      colaboraciones: {
        titulo: 'Brand Collaborations',
        tituloCorto: 'Collaborations',
        tipo: 'Brand Collaborations',
        texto: 'Sometimes, taking content further means joining forces with brands that share your values, connect with your audience and align with what you want to communicate. Here are some of the brands I’ve collaborated with.', // (suyo)
        pestanas: {
          golden: {
            texto: 'As part of the Golden Piña launch, we received a PR package from the brand and created an unboxing video.\n\nLater, we joined Golden’s 2025 Rewind with Quemadito Podcast, taking part in a segment dedicated to the comeback of vintage trends. From our film-focused perspective, we discussed the return of iconic movies, series and franchises through sequels and reboots.', // (suyo)
            piezas: [
              { texto: 'Golden Piña unboxing' },
              { texto: 'Golden’s 2025 Rewind' },
            ],
          },
          'los-costillas': {
            texto: 'For this collaboration, we decided to take a more experimental approach. The promotion of Los Costillas’ menu coincided with Oscars season, inspiring us to develop a creative concept that explored the parallels between filmmaking and the process of preparing a special dish.\n\nThe result was two pieces of content: an Instagram reel highlighting these parallels and announcing our Quemadito Podcast episode, and a YouTube video where we shared our Oscar nomination predictions while enjoying the brand’s menu.', // (suyo)
            piezas: [
              { texto: 'The Instagram reel' },
              {},
            ],
            enlaces: [
              { texto: 'Watch the episode on YouTube' },
            ],
          },
          'universidad-monteavila': {
            texto: 'To celebrate its 25th anniversary, Universidad Monteávila invited me to share my experience as a graduate. Drawing inspiration from a social media trend, I created a video that revisited different stages of my university life, incorporating references and little details that those who have studied at UMA would recognize.\n\nThe aim was to connect with current students and alumni through nostalgia, shared memories and a reflection on the passage of time.', // (suyo)
            enlaces: [
              { texto: 'The piece on Instagram' },
              { texto: 'The process on Instagram' },
            ],
          },
        },
      },
    },
    fotosPremios: [
      { texto: 'Alejandra at Amarillo Creative Lab’s WOS Awards 2026' },
      { texto: 'Alejandra with her team at the Young Lions awards ceremony' },
      { texto: 'Alejandra with the Special Mention for Raíces at Cortoscopio' },
      { texto: 'Alejandra with her cum laude degree' },
    ],
    premios: [
      { titulo: 'Designer of the Year' },
      {},
      { titulo: 'Special Mention', lugar: 'Cortoscopio 2023 · Raíces · European Union in Venezuela' },
      { lugar: 'Social Communication · Universidad Monteávila · 4th in my graduating class' },
      { titulo: 'Winning mascot' },
    ],
    experiencia: [
      {
        fechas: 'Aug 2022 – Sep 2023',
        roles: ['Production Intern', 'Design Intern', 'Junior Graphic Designer'],
      },
      { fechas: 'Oct 2023 – Jan 2025' },
      { fechas: 'Jun 2025 – present' },
    ],
    proyectosPersonales: [
      { rol: 'Co-creator & host', fechas: 'Feb 2025 – present' },
      { rol: 'My T-shirt brand' },
    ],
    idiomas: [
      { nombre: 'Spanish', nivel: 'native' },
      { nombre: 'English' },
      { nombre: 'Italian' },
    ],
  },
};
