import type { Collection, Product, ProductImage } from './types'

const img = (
  src: string,
  alt: string,
  width: number,
  height: number,
  extra: Partial<ProductImage> = {},
): ProductImage => ({ src, alt, width, height, source: 'cliente', provisional: true, ...extra })

/* ------------------------------------------------------------------ */
/* MUJO Silk — Ritual de descanso                                      */
/* ------------------------------------------------------------------ */

const silkStack = img(
  'images/silk/stack-cuatro-colores.png',
  'Cuatro fundas de almohada de seda apiladas: rosa Dior, beige, gris y negro',
  727,
  654,
  { caption: 'Las cuatro variantes', cutout: true },
)
const silkAmbient = img(
  'images/silk/ambiente-beige.webp',
  'Funda de seda color beige sobre una cama de lino, con luz cálida',
  853,
  452,
  { caption: 'Ambientación · color Beige' },
)
const silkFold = img(
  'images/silk/detalle-pliegue.webp',
  'Detalle del brillo y los pliegues de la seda color beige',
  523,
  292,
  { caption: 'Detalle de pliegue' },
)

export const silk: Product = {
  id: 'mujo-silk-funda-22',
  slug: 'funda-de-seda',
  route: '/productos/funda-de-seda',
  name: 'Funda de almohada de seda natural',
  shortName: 'Funda de seda',
  brand: 'MUJO',
  collection: 'descanso',
  category: 'Ritual de descanso',
  tagline: 'Descansá en seda. Despertá diferente.',
  description:
    'Seda natural de 22 momme, de tacto liso y brillo sereno. Una funda pensada para que el descanso también sea un momento de cuidado.',
  longDescription: [
    'La funda MUJO está confeccionada en 100 % seda natural de 22 momme, un gramaje que se percibe en la mano: más cuerpo, más densidad, una caída suave y un brillo que cambia con la luz.',
    'Su superficie lisa reduce el roce entre la almohada, el cabello y el rostro. Es un gesto simple que transforma la manera en que empezás y terminás el día.',
  ],
  variants: [
    {
      id: 'rosa-dior',
      name: 'Rosa Dior',
      swatch: '#D7AEAB',
      ambient: '#F2E2DE',
      ambientInk: '#2E2624',
      availability: 'consultar',
      images: [img('images/silk/funda-rosa-dior.png', 'Funda de almohada de seda color rosa Dior', 756, 454, { cutout: true })],
    },
    {
      id: 'beige',
      name: 'Beige',
      swatch: '#E2CDB5',
      ambient: '#EFE5D7',
      ambientInk: '#2E2A25',
      availability: 'consultar',
      images: [img('images/silk/funda-beige.png', 'Funda de almohada de seda color beige', 756, 454, { cutout: true }), silkAmbient],
    },
    {
      id: 'gris',
      name: 'Gris',
      swatch: '#A9A6A6',
      ambient: '#E5E3DF',
      ambientInk: '#2A2928',
      availability: 'consultar',
      images: [img('images/silk/funda-gris.png', 'Funda de almohada de seda color gris', 756, 454, { cutout: true })],
    },
    {
      id: 'negro',
      name: 'Negro',
      swatch: '#2B2928',
      ambient: '#2C2A28',
      ambientInk: '#F4EEE6',
      availability: 'consultar',
      images: [img('images/silk/funda-negro.png', 'Funda de almohada de seda color negro', 756, 454, { cutout: true })],
    },
  ],
  defaultVariant: 'rosa-dior',
  gallery: [silkStack, silkFold],
  videos: [],
  specs: [
    { label: 'Material', value: '100 % seda natural' },
    { label: 'Gramaje', value: '22 momme' },
    { label: 'Medidas', value: '51 × 76 cm' },
    { label: 'Colores', value: 'Rosa Dior, Beige, Gris, Negro' },
    { label: 'Cierre', value: 'A confirmar', pending: true },
    { label: 'Composición del hilo y origen', value: 'A confirmar', pending: true },
  ],
  benefits: [
    {
      title: 'Suavidad que se siente',
      text: 'Una superficie lisa y continua, agradable al tacto desde el primer contacto.',
    },
    {
      title: 'Menos fricción sobre el cabello',
      text: 'El cabello se desliza sobre la seda en lugar de engancharse en la trama, como suele pasar con otras telas.',
    },
    {
      title: 'Delicada con la piel',
      text: 'Un contacto suave para el rostro durante toda la noche.',
    },
    {
      title: 'Confort en cada estación',
      text: 'Una fibra natural, liviana y de sensación fresca al tacto.',
    },
  ],
  care: {
    pending: true,
    items: [
      'Lavar a mano o en ciclo delicado, con agua fría y jabón neutro.',
      'No usar lavandina ni suavizantes.',
      'No retorcer. Secar a la sombra, en posición horizontal.',
      'Planchar del revés, a baja temperatura.',
    ],
  },
  faq: [
    {
      q: '¿Qué significa 22 momme?',
      a: 'El momme es la unidad de peso de la seda. Cuanto mayor es el número, más densa es la tela. 22 momme se considera un gramaje alto para fundas de almohada: más cuerpo y una caída más pesada.',
    },
    {
      q: '¿Qué medida tiene la funda?',
      a: '51 × 76 cm, la medida estándar de almohada. Si tu almohada tiene otra medida, escribinos y te asesoramos.',
    },
    {
      q: '¿Cómo la cuido?',
      a: 'Te recomendamos lavado delicado en agua fría con jabón neutro y secado a la sombra. Con cada funda te compartimos las indicaciones definitivas de cuidado.',
      pending: true,
    },
    {
      q: '¿Cómo compro?',
      a: 'Por ahora atendemos cada consulta de manera personal por WhatsApp. Elegí el color, tocá «Consultar disponibilidad» y te respondemos con precio, stock y formas de envío.',
    },
    {
      q: '¿Hacen envíos?',
      a: 'Coordinamos el envío al confirmar tu pedido por WhatsApp.',
      pending: true,
    },
  ],
  availability: 'consultar',
  status: 'published',
  inquiryName: 'la funda de almohada de seda natural de 22 momme',
  seo: {
    title: 'Funda de almohada de seda natural 22 momme',
    description:
      'Funda de almohada MUJO de 100 % seda natural, 22 momme, 51 × 76 cm. Colores rosa Dior, beige, gris y negro. Consultá precio y disponibilidad por WhatsApp.',
  },
  pendingNotes: [
    'Confirmar composición, gramaje y medidas definitivas (dato tomado de las piezas comerciales).',
    'Confirmar tipo de cierre, origen y cuidados de lavado.',
    'Reemplazar las imágenes por fotografía profesional de cada variante.',
  ],
}

/* ------------------------------------------------------------------ */
/* SMUD — Ritual de cuidado                                            */
/* ------------------------------------------------------------------ */

const smudTrio = img('images/smud/trio-cristal.webp', 'Tres borradores de vello SMUD con la superficie de cristal hacia arriba: lavanda, negro y rosa', 848, 480, { caption: 'Superficie de cristal' })
const smudBacks = img('images/smud/trio-dorso.webp', 'Dorso ergonómico de los borradores en lavanda, negro y rosa', 848, 480, { caption: 'Dorso ergonómico' })

export const smud: Product = {
  id: 'smud-borrador-vello',
  slug: 'smud-borrador-de-vello',
  route: '/productos/smud-borrador-de-vello',
  name: 'SMUD · Borrador de vello',
  shortName: 'SMUD',
  brand: 'SMUD',
  collection: 'cuidado',
  category: 'Ritual de cuidado',
  tagline: 'Piel suave, sin cuchillas ni baterías.',
  description:
    'Un borrador de vello de cristal, reutilizable, que actúa por fricción con movimientos circulares suaves. Sin cuchillas, sin baterías, sin cremas.',
  longDescription: [
    'SMUD es una herramienta de cuidado corporal con una superficie de cristal texturado. Al deslizarla en círculos suaves sobre la piel, el vello se retira por fricción, sin cortes y sin tirones desde la raíz.',
    'No necesita batería ni enchufe y se puede usar en la ducha. Su forma redondeada se acomoda a la mano para un gesto preciso y liviano.',
  ],
  variants: [
    {
      id: 'lavanda',
      name: 'Lavanda',
      swatch: '#A994CF',
      ambient: '#E7E3EA',
      ambientInk: '#262428',
      availability: 'consultar',
      note: 'Color observado en el material del cliente; confirmar denominación oficial.',
      images: [
        img('images/smud/mano-lavanda.webp', 'Mano sosteniendo el borrador SMUD lavanda, con la superficie de cristal a la vista', 508, 480),
        img('images/smud/perfil-lavanda.webp', 'Perfil del borrador SMUD lavanda, sostenido en la palma', 680, 480),
        img('images/smud/detalle-cristal.webp', 'Detalle de la textura del cristal del borrador SMUD', 450, 400),
      ],
      hoverImage: img('images/smud/dorso-lavanda.webp', 'Dorso del borrador SMUD lavanda', 320, 440),
    },
    {
      id: 'negro',
      name: 'Negro',
      swatch: '#2A2A2C',
      ambient: '#DEDCD8',
      ambientInk: '#232220',
      availability: 'consultar',
      images: [
        img('images/smud/mano-negro.webp', 'Mano sosteniendo el borrador SMUD negro, con la superficie de cristal a la vista', 508, 480),
        img('images/smud/detalle-negro.webp', 'Borrador SMUD negro visto de cerca', 550, 460),
      ],
      hoverImage: img('images/smud/dorso-negro.webp', 'Dorso del borrador SMUD negro', 320, 440),
    },
    {
      id: 'rosa',
      name: 'Rosa',
      swatch: '#DB8E9B',
      ambient: '#EEDFDD',
      ambientInk: '#2B2324',
      availability: 'consultar',
      images: [img('images/smud/mano-rosa.webp', 'Mano sosteniendo el borrador SMUD rosa, con la superficie de cristal a la vista', 508, 480)],
      hoverImage: img('images/smud/dorso-rosa.webp', 'Dorso del borrador SMUD rosa', 320, 440),
    },
  ],
  defaultVariant: 'lavanda',
  gallery: [smudTrio, smudBacks],
  videos: [
    {
      src: 'videos/smud-uso-mano.mp4',
      poster: 'videos/smud-uso-mano-poster.webp',
      alt: 'Una mano toma el borrador SMUD lavanda y muestra la superficie de cristal',
      source: 'cliente',
      provisional: true,
    },
    {
      src: 'videos/smud-variantes.mp4',
      poster: 'videos/smud-variantes-poster.webp',
      alt: 'Recorrido por los tres colores del borrador SMUD',
      source: 'cliente',
      provisional: true,
    },
  ],
  specs: [
    { label: 'Tipo', value: 'Borrador de vello por fricción' },
    { label: 'Superficie', value: 'Cristal texturado' },
    { label: 'Energía', value: 'No usa baterías ni carga' },
    { label: 'Uso', value: 'En seco o en la ducha' },
    { label: 'Reutilizable', value: 'Sí. Vida útil estimada por la marca: 1 a 3 años, según el uso' },
    { label: 'Colores', value: 'Lavanda, Negro, Rosa', pending: true },
    { label: 'Medidas y peso', value: 'A confirmar', pending: true },
  ],
  benefits: [
    { title: 'Sin cuchillas', text: 'Actúa por fricción sobre el vello, sin cortes.' },
    { title: 'Sin baterías', text: 'No necesita carga ni enchufe. Siempre lista.' },
    { title: 'Reutilizable', text: 'Una sola herramienta para un uso prolongado.' },
    { title: 'En la ducha o en seco', text: 'Resiste el agua y se limpia con facilidad.' },
  ],
  usage: [
    { title: 'Piel limpia y seca', text: 'La primera vez, probá en seco y en la ducha para encontrar tu manera.' },
    { title: 'Círculos suaves', text: 'Deslizá con movimientos circulares y presión leve. Aumentala sólo si hace falta.' },
    { title: 'Unos segundos por zona', text: 'Alrededor de diez segundos por área son suficientes.' },
    { title: 'Hidratá', text: 'Terminá con una crema o emulsión hidratante.' },
  ],
  faq: [
    {
      q: '¿Cómo funciona?',
      a: 'La superficie de cristal texturado retira el vello por fricción cuando se desliza con movimientos circulares sobre la piel. No corta ni arranca el vello desde la raíz.',
    },
    {
      q: '¿En qué zonas se puede usar?',
      a: 'Según la información oficial de SMUD, está pensado para zonas como brazos y piernas. La marca no lo recomienda para rostro ni axilas.',
    },
    {
      q: '¿Con qué frecuencia?',
      a: 'La marca sugiere entre 2 y 4 usos por semana. Si tenés piel sensible, empezá por brazos o piernas y observá cómo responde tu piel.',
    },
    {
      q: '¿Puedo usarlo si tengo la piel sensible?',
      a: 'Puede aparecer una leve irritación las primeras veces. Si tenés rosácea o piel muy sensible, consultá antes con un profesional de la salud.',
    },
    {
      q: '¿Cómo lo consigo?',
      a: 'Escribinos por WhatsApp indicando el color que te interesa y te respondemos con precio y disponibilidad.',
    },
  ],
  availability: 'consultar',
  status: 'published',
  inquiryName: 'el borrador de vello SMUD',
  seo: {
    title: 'SMUD · Borrador de vello de cristal',
    description:
      'SMUD, el borrador de vello de cristal reutilizable: sin cuchillas, sin baterías, en seco o en la ducha. Colores lavanda, negro y rosa. Consultá por WhatsApp.',
  },
  pendingNotes: [
    'Confirmar que las unidades comercializadas son SMUD oficial: el empaque del video dice «Crystal Hair Removal» y no muestra la marca SMUD.',
    'Confirmar colores y su denominación oficial (la web de SMUD lista Original, Black, Pink y Teal; el video muestra lavanda, negro y rosa).',
    'Confirmar autorización para usar la marca y los recursos oficiales de SMUD.',
    'Características y modo de uso tomados de trysmud.com (consultado el 08/12/2026).',
  ],
}

export const products: Product[] = [silk, smud]

export const collections: Collection[] = [
  {
    id: 'descanso',
    route: '/colecciones/descanso',
    name: 'MUJO Silk',
    ritual: 'Ritual de descanso',
    intro:
      'Seda natural para el momento más silencioso del día. Fundas de 22 momme en cuatro colores serenos.',
    mood: 'Seda, luz cálida, pliegues naturales.',
  },
  {
    id: 'cuidado',
    route: '/colecciones/cuidado',
    name: 'SMUD',
    ritual: 'Ritual de cuidado',
    intro:
      'Herramientas simples para cuidar la piel en casa. SMUD, el borrador de vello de cristal, reutilizable y sin baterías.',
    mood: 'Piel, minerales, luz natural.',
  },
]

export const getProduct = (slug: string) => products.find((p) => p.slug === slug)
export const getVariant = (p: Product, id?: string | null) =>
  p.variants.find((v) => v.id === id) ?? p.variants.find((v) => v.id === p.defaultVariant) ?? p.variants[0]
