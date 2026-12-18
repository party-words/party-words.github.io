import type { SiteLocale } from '@/config/routes'

export interface GameModeItem {
  id: 'drawing' | 'gestures' | 'random'
  title: string
  rule: string
  funnyNote: string
}

export interface HowToPlayStep {
  step: string
  title: string
  description: string
}

export interface WordSetItem {
  id: string
  name: string
  vibe: string
  examples: string[]
}

export interface FaqItem {
  question: string
  answer: string
}

export interface SiteContent {
  brand: string
  contactEmail: string
  playStoreUrl: string
  appStoreUrl: string
  nav: {
    home: string
    howToPlay: string
    wordSets: string
    privacy: string
    terms: string
    eula: string
    dataDeletion: string
  }
  hero: {
    eyebrow: string
    title: string
    subtitle: string
    mascotCaption: string
    highlights: string[]
  }
  modes: {
    eyebrow: string
    title: string
    subtitle: string
    items: GameModeItem[]
  }
  steps: {
    eyebrow: string
    title: string
    subtitle: string
    items: HowToPlayStep[]
  }
  sets: {
    eyebrow: string
    title: string
    subtitle: string
    ctaLabel: string
    custom: {
      eyebrow: string
      title: string
      description: string
      highlights: string[]
    }
    items: WordSetItem[]
  }
  faq: {
    eyebrow: string
    title: string
    items: FaqItem[]
  }
  cta: {
    title: string
    subtitle: string
  }
}

export const SITE_CONTENT: Record<SiteLocale, SiteContent> = {
  en: {
    brand: 'Party Words',
    contactEmail: 'drodriguez.apps@gmail.com',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=drodriguez.apps.Words',
    appStoreUrl: 'https://apps.apple.com/us/app/id1608977829',
    nav: {
      home: 'Home',
      howToPlay: 'How to Play',
      wordSets: 'Word Sets',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      eula: 'EULA',
      dataDeletion: 'Data Deletion',
    },
    hero: {
      eyebrow: 'Free Local Multiplayer Party Game',
      title: 'Draw badly. Mime dramatically. Blame your teammates.',
      subtitle:
        'Party Words turns one phone, a bunch of friends, and zero preparation into loud living-room chaos. Split into teams, pick a word set, and race the timer without uttering a single clue.',
      mascotCaption: 'Zero accounts required. Just pass the phone and panic.',
      highlights: [
        'Free to play on iOS & Android',
        'Drawing + Gestures + Random modes',
        '11+ themed word sets for any group',
      ],
    },
    modes: {
      eyebrow: 'Two (Actually Three) Ways to Embarrass Yourself',
      title: 'Pick your chaos mode',
      subtitle:
        'Whether your friends are frustrated Picassos or silent-film legends, every round keeps the room loud.',
      items: [
        {
          id: 'drawing',
          title: 'Drawing Mode',
          rule: 'Grab pen and paper and sketch the secret word before time runs out.',
          funnyNote: 'Strict rule: zero letters, zero numbers, and yes—stick figures still count.',
        },
        {
          id: 'gestures',
          title: 'Gestures Mode',
          rule: 'Act it out with pure body language, facial expressions, and questionable dance moves.',
          funnyNote: 'Not a single sound allowed. Lip-reading counts as cheating.',
        },
        {
          id: 'random',
          title: 'Mixed Chaos',
          rule: 'Let the app surprise each turn with either drawing or miming on the fly.',
          funnyNote: 'Perfect for groups who cannot agree on anything.',
        },
      ],
    },
    steps: {
      eyebrow: 'How to Play in 60 Seconds',
      title: 'From awkward silence to shouting guesses',
      subtitle: 'No board to unfold, no missing cards under the sofa. Just follow six quick steps.',
      items: [
        {
          step: '01',
          title: 'Create your teams',
          description: 'Form as many teams as you want and pick an animal mascot for each squad.',
        },
        {
          step: '02',
          title: 'Choose a word set',
          description: 'Pick a category together—without peeking at the words inside.',
        },
        {
          step: '03',
          title: 'Pass the phone',
          description: 'Hand the phone to the brave teammate representing the words this round.',
        },
        {
          step: '04',
          title: 'Draw or mime',
          description: 'Check the mode icon and start sketching or acting. Only you see the word.',
        },
        {
          step: '05',
          title: 'Tap Correct or Skip',
          description:
            'Nailed it? Hit Correct. Impossible word? Hit Skip and keep the streak alive.',
        },
        {
          step: '06',
          title: 'Swap players & repeat',
          description:
            'Next round, a new teammate takes the hot seat until one team takes the crown.',
        },
      ],
    },
    sets: {
      eyebrow: 'Themed Word Sets',
      title: 'Categories for families, movie nerds, and chaotic friends',
      subtitle:
        'From everyday objects to Springfield trivia, pick a deck that fits your crowd—or mix them up.',
      ctaLabel: 'Explore all word sets',
      custom: {
        eyebrow: 'Custom Word Sets',
        title: 'Create your own sets for free — play on different devices',
        description:
          'Want inside jokes, family trivia, or a niche theme? Build your own custom word sets for free right inside Party Words and play with them across different phones and tablets.',
        highlights: [
          '100% free to create custom sets',
          'Play your sets on different devices',
          'Mix custom decks with built-in categories',
        ],
      },
      items: [
        {
          id: 'animals',
          name: 'Animals',
          vibe: 'Flap, roar, or draw a suspiciously round platypus.',
          examples: ['Penguin', 'Octopus', 'Chameleon'],
        },
        {
          id: 'films',
          name: 'Films',
          vibe: 'Act out iconic blockbusters without quoting a single line.',
          examples: ['Titanic', 'Jurassic Park', 'The Matrix'],
        },
        {
          id: 'food',
          name: 'Food',
          vibe: 'Try miming spaghetti vs. a taco without making everyone hungry.',
          examples: ['Sushi', 'Croissant', 'Pineapple Pizza'],
        },
        {
          id: 'actions',
          name: 'Actions',
          vibe: 'Pure physical comedy for players who go all-in.',
          examples: ['Sleepwalking', 'Juggling', 'Parallel Parking'],
        },
        {
          id: 'videogames',
          name: 'Video Games',
          vibe: 'Boss fights, power-ups, and frantic controller miming.',
          examples: ['Speedrun', 'Tetris', 'Final Boss'],
        },
        {
          id: 'simpsons',
          name: 'The Simpsons',
          vibe: 'Yellow-skinned chaos for superfans of Springfield.',
          examples: ['Donut', 'Nuclear Plant', 'Skateboard'],
        },
        {
          id: 'jobs',
          name: 'Jobs',
          vibe: 'Mime a dentist, astronaut, or stressed barista in 60 seconds.',
          examples: ['Firefighter', 'Archaeologist', 'DJ'],
        },
        {
          id: 'geography',
          name: 'Geography',
          vibe: 'Landmarks, countries, and wild hand-drawn maps.',
          examples: ['Eiffel Tower', 'Volcano', 'Sahara'],
        },
        {
          id: 'art',
          name: 'Art',
          vibe: 'Draw a famous painting badly enough to make art teachers cry.',
          examples: ['Sculpture', 'Origami', 'Self-Portrait'],
        },
        {
          id: 'literature',
          name: 'Literature',
          vibe: 'Classic stories, dragons, and dramatic bookworm energy.',
          examples: ['Sherlock Holmes', 'Dragon', 'Plot Twist'],
        },
        {
          id: 'things',
          name: 'Everyday Things',
          vibe: 'Simple words that somehow become impossible under a timer.',
          examples: ['Toaster', 'Umbrella', 'Stapler'],
        },
      ],
    },
    faq: {
      eyebrow: 'Quick Answers',
      title: 'Frequently asked party questions',
      items: [
        {
          question: 'Is Party Words free to play?',
          answer:
            'Yes! Party Words is free to download and play on both iOS and Android, with optional in-app purchases or rewarded ads if you want to remove ads.',
        },
        {
          question: 'How many people can play?',
          answer:
            'You can create as many teams as your living room can hold—great for 4 players, big family dinners, or full house parties.',
        },
        {
          question: 'Do we need multiple phones or accounts?',
          answer:
            'Nope. Everyone plays around one phone or tablet in local pass-and-play multiplayer. No sign-ups, no lobby codes, no waiting.',
        },
        {
          question: 'Are letters or numbers allowed in Drawing mode?',
          answer:
            'Never! No letters, no numbers, and no talking in Gestures mode. If you break the rule, your friends are legally obligated to roast you.',
        },
      ],
    },
    cta: {
      title: 'Ready to ruin someone’s drawing reputation?',
      subtitle: 'Download Party Words free on Android or iOS and start round one in seconds.',
    },
  },
  es: {
    brand: 'Party Words',
    contactEmail: 'drodriguez.apps@gmail.com',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=drodriguez.apps.Words',
    appStoreUrl: 'https://apps.apple.com/us/app/id1608977829',
    nav: {
      home: 'Inicio',
      howToPlay: 'Cómo jugar',
      wordSets: 'Categorías',
      privacy: 'Privacidad',
      terms: 'Términos',
      eula: 'EULA',
      dataDeletion: 'Eliminar datos',
    },
    hero: {
      eyebrow: 'Juego de Fiesta Multijugador Gratis',
      title: 'Dibuja fatal. Haz mímica sin pudor. Échale la culpa a tu equipo.',
      subtitle:
        'Party Words convierte un solo móvil, un grupo de amigos y cero preparación en una tarde épica de risas. Formad equipos, elegid categoría y acertad palabras antes de que acabe el tiempo.',
      mascotCaption: 'Sin registros ni cuentas. Pasa el móvil y a improvisar.',
      highlights: [
        'Gratis en iOS y Android',
        'Modos Dibujo, Gestos y Aleatorio',
        'Más de 11 categorías para todas las edades',
      ],
    },
    modes: {
      eyebrow: 'Dos (en realidad tres) formas de hacer el ridículo',
      title: 'Elige tu modo de juego',
      subtitle:
        'Tanto si en tu grupo hay un Picasso frustrado como un actor de cine mudo, cada ronda dispara las risas.',
      items: [
        {
          id: 'drawing',
          title: 'Modo Dibujo',
          rule: 'Coge papel y boli y dibuja la palabra secreta a contrarreloj.',
          funnyNote: 'Prohibido escribir letras o números. Los monigotes con palos sí valen.',
        },
        {
          id: 'gestures',
          title: 'Modo Gestos',
          rule: 'Representa la palabra solo con mímica, caras imposibles y bailecitos dudosos.',
          funnyNote: 'Ni un solo sonido. Leer los labios cuenta como trampa.',
        },
        {
          id: 'random',
          title: 'Modo Mixto',
          rule: 'La app alterna dibujo y mímica al azar en cada turno para que nadie se acomode.',
          funnyNote: 'Ideal para grupos que tardan media hora en ponerse de acuerdo.',
        },
      ],
    },
    steps: {
      eyebrow: 'Cómo jugar en 60 segundos',
      title: 'De sobremesa tranquila a gritar respuestas',
      subtitle: 'Sin tableros ni tarjetas perdidas debajo del sofá. Solo seis pasos rápidos.',
      items: [
        {
          step: '01',
          title: 'Crea los equipos',
          description:
            'Forma tantos equipos como necesites y elige una mascota animal para cada uno.',
        },
        {
          step: '02',
          title: 'Elige una categoría',
          description:
            'Escoged un set de palabras entre todos, pero sin mirar las palabras de dentro.',
        },
        {
          step: '03',
          title: 'Pasa el móvil',
          description: 'Entrega el teléfono a la persona valiente que va a representar la ronda.',
        },
        {
          step: '04',
          title: 'Dibuja o haz mímica',
          description: 'Mira el icono del modo y empieza. Solo tú puedes ver la palabra secreta.',
        },
        {
          step: '05',
          title: 'Pulsa Acierto o Pasar',
          description:
            '¿Lo han adivinado? Acierto. ¿Es imposible? Pasa a la siguiente y sigue sumando.',
        },
        {
          step: '06',
          title: 'Cambia de jugador',
          description:
            'En la siguiente ronda le toca a otro compañero hasta coronar al equipo campeón.',
        },
      ],
    },
    sets: {
      eyebrow: 'Categorías de Palabras',
      title: 'Sets para familias, cinéfilos y tardes con amigos',
      subtitle:
        'Desde objetos cotidianos hasta cine o Los Simpson: elige la temática que mejor encaje con tu grupo.',
      ctaLabel: 'Ver todas las categorías',
      custom: {
        eyebrow: 'Categorías Personalizadas',
        title: 'Crea tus propios sets gratis y juega en distintos dispositivos',
        description:
          '¿Quieres bromas internas, palabras de tu grupo o una temática única? Crea tus propias categorías personalizadas gratis en Party Words y juega con ellas en diferentes móviles y tablets.',
        highlights: [
          'Crea sets personalizados totalmente gratis',
          'Juega con tus sets en distintos dispositivos',
          'Combina tus mazos con las categorías incluidas',
        ],
      },
      items: [
        {
          id: 'animals',
          name: 'Animales',
          vibe: 'Aletea, ruge o dibuja un ornitorrinco sospechosamente redondo.',
          examples: ['Pingüino', 'Pulpo', 'Camaleón'],
        },
        {
          id: 'films',
          name: 'Películas',
          vibe: 'Interpreta grandes clásicos del cine sin soltar ni una frase.',
          examples: ['Titanic', 'Parque Jurásico', 'Matrix'],
        },
        {
          id: 'food',
          name: 'Comida',
          vibe: 'Intenta diferenciar espaguetis de un taco haciendo gestos.',
          examples: ['Sushi', 'Croissant', 'Pizza con piña'],
        },
        {
          id: 'actions',
          name: 'Acciones',
          vibe: 'Comedia física pura para quienes se lo toman demasiado en serio.',
          examples: ['Sonámbulo', 'Malabares', 'Aparcar en paralelo'],
        },
        {
          id: 'videogames',
          name: 'Videojuegos',
          vibe: 'Jefes finales, saltos imposibles y mímica frenética con el mando.',
          examples: ['Speedrun', 'Tetris', 'Jefe final'],
        },
        {
          id: 'simpsons',
          name: 'Los Simpson',
          vibe: 'Locura amarilla para fans incondicionales de Springfield.',
          examples: ['Rosquilla', 'Central nuclear', 'Monopatín'],
        },
        {
          id: 'jobs',
          name: 'Profesiones',
          vibe: 'Haz de dentista, astronauta o camarero estresado en 60 segundos.',
          examples: ['Bombero', 'Arqueólogo', 'DJ'],
        },
        {
          id: 'geography',
          name: 'Geografía',
          vibe: 'Monumentos, países y mapas dibujados con dudosa precisión.',
          examples: ['Torre Eiffel', 'Volcán', 'Sáhara'],
        },
        {
          id: 'art',
          name: 'Arte',
          vibe: 'Dibuja un cuadro famoso tan mal que haría llorar a un profesor.',
          examples: ['Escultura', 'Origami', 'Autorretrato'],
        },
        {
          id: 'literature',
          name: 'Literatura',
          vibe: 'Novelas clásicas, dragones y giros de guion teatrales.',
          examples: ['Sherlock Holmes', 'Dragón', 'Giro final'],
        },
        {
          id: 'things',
          name: 'Cosas',
          vibe: 'Palabras sencillas que se vuelven imposibles cuando corre el reloj.',
          examples: ['Tostadora', 'Paraguas', 'Grapadora'],
        },
      ],
    },
    faq: {
      eyebrow: 'Preguntas Frecuentes',
      title: 'Dudas rápidas antes de empezar la partida',
      items: [
        {
          question: '¿Party Words es gratis?',
          answer:
            '¡Sí! Puedes descargarlo y jugar gratis en iOS y Android. También incluye compras opcionales o anuncios recompensados si quieres quitar la publicidad.',
        },
        {
          question: '¿Cuántas personas pueden jugar?',
          answer:
            'Puedes crear tantos equipos como quieras: funciona genial para 4 personas, comidas familiares o fiestas grandes.',
        },
        {
          question: '¿Hace falta instalarlo en todos los móviles?',
          answer:
            'No. Todo el grupo juega con un único móvil o tablet pasando el dispositivo en cada turno, sin cuentas ni códigos de sala.',
        },
        {
          question: '¿Se pueden escribir letras o números al dibujar?',
          answer:
            '¡Nunca! En Dibujo nada de letras ni números, y en Gestos está prohibido hablar. Quien haga trampa pierde el respeto de la mesa.',
        },
      ],
    },
    cta: {
      title: '¿Listos para descubrir quién dibuja peor del grupo?',
      subtitle: 'Descarga Party Words gratis en Android o iOS y empieza la primera ronda ya.',
    },
  },
}
