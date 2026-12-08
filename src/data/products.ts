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
  1445,
  1289,
  { caption: 'Las cuatro variantes', cutout: true, provisional: false },
)
const silkAmbient = img(
  'images/silk/ambiente-beige.webp',
  'Funda de seda color beige sobre una cama de lino, con luz cálida',
  1706,
  904,
  { caption: 'Ambientación · color Beige' },
)
const silkFold = img(
  'images/silk/detalle-pliegue.webp',
  'Detalle del brillo y los pliegues de la seda color beige',
  1046,
  584,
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
  summary: 'Funda de almohada de 100 % seda natural, 22 momme.',
  line: 'MUJO Silk',
  description:
    'Seda natural de 22 momme, de tacto liso y brillo sereno, en medida estándar de 51 × 76 cm.',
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
      images: [img('images/silk/funda-rosa-dior.png', 'Funda de almohada de seda color rosa Dior', 1503, 908, { cutout: true, provisional: false })],
    },
    {
      id: 'beige',
      name: 'Beige',
      swatch: '#E2CDB5',
      ambient: '#EFE5D7',
      ambientInk: '#2E2A25',
      availability: 'consultar',
      images: [img('images/silk/funda-beige.png', 'Funda de almohada de seda color beige', 1503, 908, { cutout: true, provisional: false })],
    },
    {
      id: 'gris',
      name: 'Gris',
      swatch: '#A9A6A6',
      ambient: '#E5E3DF',
      ambientInk: '#2A2928',
      availability: 'consultar',
      images: [img('images/silk/funda-gris.png', 'Funda de almohada de seda color gris', 1503, 908, { cutout: true, provisional: false })],
    },
    {
      id: 'negro',
      name: 'Negro',
      swatch: '#2B2928',
      ambient: '#2C2A28',
      ambientInk: '#F4EEE6',
      availability: 'consultar',
      images: [img('images/silk/funda-negro.png', 'Funda de almohada de seda color negro', 1503, 908, { cutout: true, provisional: false })],
    },
  ],
  defaultVariant: 'rosa-dior',
  gallery: [silkStack, silkAmbient, silkFold],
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

const smudTrio = img('https://cdn.shopify.com/s/files/1/0644/8503/1990/files/1_ed42affb-349d-43f1-8eb2-feddb84c6ac1.jpg?v=1777895870&width=1400', 'Borrador de vello SMUD', 1400, 1400, { source: 'oficial-pendiente-autorizacion', provisional: true, caption: 'SMUD original' })
const smudBacks = img('https://cdn.shopify.com/s/files/1/0644/8503/1990/files/3_1.jpg?v=1777896006&width=1400', 'Borrador de vello SMUD en uso', 1400, 1400, { source: 'oficial-pendiente-autorizacion', provisional: true, caption: 'SMUD original' })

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
  summary: 'Borrador de vello de cristal, reutilizable y sin baterías.',
  line: 'SMUD',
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
        img('https://cdn.shopify.com/s/files/1/0644/8503/1990/files/1_ed42affb-349d-43f1-8eb2-feddb84c6ac1.jpg?v=1777895870&width=1400', 'Borrador de vello SMUD color original', 1400, 1400, { source: 'oficial-pendiente-autorizacion', provisional: true, blend: true }),
        img('https://cdn.shopify.com/s/files/1/0644/8503/1990/files/3_1.jpg?v=1777896006&width=1400', 'Borrador de vello SMUD color original, detalle', 1400, 1400, { source: 'oficial-pendiente-autorizacion', provisional: true, blend: true }),
        img('https://cdn.shopify.com/s/files/1/0644/8503/1990/files/8.jpg?v=1777895870&width=1400', 'Borrador de vello SMUD color original, en uso', 1400, 1400, { source: 'oficial-pendiente-autorizacion', provisional: true, blend: true }),
      ],
      hoverImage: img('https://cdn.shopify.com/s/files/1/0644/8503/1990/files/8.jpg?v=1777895870&width=1400', 'Borrador de vello SMUD color original', 1400, 1400, { source: 'oficial-pendiente-autorizacion', provisional: true, blend: true }),
    },
    {
      id: 'negro',
      name: 'Negro',
      swatch: '#2A2A2C',
      ambient: '#DEDCD8',
      ambientInk: '#232220',
      availability: 'consultar',
      images: [
        img('https://cdn.shopify.com/s/files/1/0644/8503/1990/files/77.png?v=1781110646&width=1400', 'Borrador de vello SMUD negro', 1400, 1400, { source: 'oficial-pendiente-autorizacion', provisional: true, blend: true }),
        img('https://cdn.shopify.com/s/files/1/0644/8503/1990/files/84.png?v=1781110647&width=1400', 'Borrador de vello SMUD negro, otra vista', 1400, 1400, { source: 'oficial-pendiente-autorizacion', provisional: true, blend: true }),
        img('https://cdn.shopify.com/s/files/1/0644/8503/1990/files/83.png?v=1781110647&width=1400', 'Borrador de vello SMUD negro, detalle', 1400, 1400, { source: 'oficial-pendiente-autorizacion', provisional: true, blend: true }),
      ],
      hoverImage: img('https://cdn.shopify.com/s/files/1/0644/8503/1990/files/80.png?v=1781110646&width=1400', 'Borrador de vello SMUD negro', 1400, 1400, { source: 'oficial-pendiente-autorizacion', provisional: true, blend: true }),
    },
    {
      id: 'rosa',
      name: 'Rosa',
      swatch: '#DB8E9B',
      ambient: '#EEDFDD',
      ambientInk: '#2B2324',
      availability: 'consultar',
      images: [
        img('https://cdn.shopify.com/s/files/1/0644/8503/1990/files/70.png?v=1780928038&width=1400', 'Borrador de vello SMUD rosa', 1400, 1400, { source: 'oficial-pendiente-autorizacion', provisional: true, blend: true }),
        img('https://cdn.shopify.com/s/files/1/0644/8503/1990/files/76.png?v=1780928037&width=1400', 'Borrador de vello SMUD rosa, otra vista', 1400, 1400, { source: 'oficial-pendiente-autorizacion', provisional: true, blend: true }),
        img('https://cdn.shopify.com/s/files/1/0644/8503/1990/files/75.png?v=1780928037&width=1400', 'Borrador de vello SMUD rosa, detalle', 1400, 1400, { source: 'oficial-pendiente-autorizacion', provisional: true, blend: true }),
      ],
      hoverImage: img('https://cdn.shopify.com/s/files/1/0644/8503/1990/files/72.png?v=1780928038&width=1400', 'Borrador de vello SMUD rosa', 1400, 1400, { source: 'oficial-pendiente-autorizacion', provisional: true, blend: true }),
    },
  ],
  defaultVariant: 'lavanda',
  gallery: [smudTrio, smudBacks],
  videos: [],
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
