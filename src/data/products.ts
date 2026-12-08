import type { Collection, Product, ProductImage } from './types'

const img = (
  src: string,
  alt: string,
  width: number,
  height: number,
  extra: Partial<ProductImage> = {},
): ProductImage => ({ src, alt, width, height, source: 'cliente', provisional: true, ...extra })

/* ------------------------------------------------------------------ */
/* MUJO — Funda de almohada de seda natural                            */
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
  line: 'Descanso',
  title: 'Funda de seda natural',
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
/* Sakura — dispositivo de cuidado personal                            */
/* Fotos: cuadros de los videos del cliente, ampliados y recortados.    */
/* Reemplazables por fotografía de estudio sin tocar los componentes.   */
/* ------------------------------------------------------------------ */

const skHand = (color: string, label: string) =>
  img(`images/sakura/sakura-${color}-mano.webp`, `Dispositivo Sakura color ${label}, sostenido en la mano`, 1000, 1000, {
    cutout: true,
    provisional: false,
    anchor: 'bottom',
  })
const skGlass = (color: string, label: string) =>
  img(`images/sakura/sakura-${color}-cristal.webp`, `Dispositivo Sakura color ${label}, vista de la superficie de cristal`, 800, 1120, {
    cutout: true,
    provisional: true,
  })

export const sakura: Product = {
  id: 'sakura-cristal',
  slug: 'sakura',
  route: '/productos/sakura',
  name: 'Sakura · Borrador de vello de cristal',
  shortName: 'Sakura',
  brand: 'Sakura',
  collection: 'cuidado',
  category: 'Cuidado personal',
  tagline: 'Cuidado personal, simple y manual.',
  summary: 'Borrador de vello de cristal, de uso manual.',
  line: 'Cuidado personal',
  title: 'Sakura',
  description:
    'Un dispositivo de uso manual con superficie de cristal texturado y una carcasa de forma orgánica que se acomoda a la mano.',
  longDescription: [
    'Sakura es un borrador de vello de cristal: una pieza de uso manual con una cara de cristal texturado y una carcasa redondeada que se toma con comodidad.',
    'Te contamos por WhatsApp cómo se usa, los colores disponibles y todo lo que necesites saber antes de elegirlo.',
  ],
  variants: [
    {
      id: 'lavanda',
      name: 'Lavanda',
      swatch: '#A994CF',
      ambient: '#F2DFE2',
      ambientInk: '#302D2B',
      availability: 'consultar',
      images: [skHand('lavanda', 'lavanda'), skGlass('lavanda', 'lavanda')],
    },
    {
      id: 'negro',
      name: 'Negro',
      swatch: '#2A2A2C',
      ambient: '#F2DFE2',
      ambientInk: '#302D2B',
      availability: 'consultar',
      images: [skHand('negro', 'negro'), skGlass('negro', 'negro')],
    },
    {
      id: 'rosa',
      name: 'Rosa',
      swatch: '#E59AA6',
      ambient: '#F2DFE2',
      ambientInk: '#302D2B',
      availability: 'consultar',
      images: [skHand('rosa', 'rosa'), skGlass('rosa', 'rosa')],
    },
  ],
  defaultVariant: 'rosa',
  gallery: [],
  videos: [],
  specs: [
    { label: 'Tipo', value: 'Borrador de vello de cristal, de uso manual' },
    { label: 'Superficie', value: 'Cristal texturado' },
    { label: 'Colores', value: 'Lavanda, Negro, Rosa' },
    { label: 'Medidas y peso', value: 'A confirmar', pending: true },
    { label: 'Materiales de la carcasa', value: 'A confirmar', pending: true },
  ],
  benefits: [],
  usage: [],
  faq: [
    {
      q: '¿Cómo se usa?',
      a: 'Te compartimos el modo de uso completo por WhatsApp, junto con las recomendaciones para cada zona.',
      pending: true,
    },
    {
      q: '¿Qué colores hay?',
      a: 'Hoy lo tenemos en lavanda, negro y rosa. Consultanos por disponibilidad de cada color.',
    },
    {
      q: '¿Cómo lo consigo?',
      a: 'Escribinos por WhatsApp indicando el color que te interesa y te respondemos con precio, stock y envío.',
    },
  ],
  availability: 'consultar',
  status: 'published',
  inquiryName: 'el borrador de vello de cristal Sakura',
  seo: {
    title: 'Sakura · Borrador de vello de cristal',
    description:
      'Sakura, borrador de vello de cristal de uso manual, en lavanda, negro y rosa. Consultá precio y disponibilidad por WhatsApp.',
  },
  pendingNotes: [
    'Confirmar colores definitivos, medidas, peso y materiales con el cliente.',
    'Confirmar modo de uso y zonas recomendadas (tomarlos del folleto del envase).',
    'Portadas por color: imágenes del cliente (08/12). Vista del cristal: cuadros de los videos del cliente ampliados, provisorios.',
  ],
}

export const products: Product[] = [silk, sakura]

export const collections: Collection[] = [
  {
    id: 'descanso',
    route: '/productos/funda-de-seda',
    name: 'Descanso',
    ritual: 'Descanso',
    intro: 'Fundas de seda natural de 22 momme en cuatro colores.',
    mood: 'Seda, luz cálida, pliegues naturales.',
  },
  {
    id: 'cuidado',
    route: '/productos/sakura',
    name: 'Cuidado personal',
    ritual: 'Cuidado personal',
    intro: 'Sakura, borrador de vello de cristal de uso manual.',
    mood: 'Piel, luz natural.',
  },
]

export const getProduct = (slug: string) => products.find((p) => p.slug === slug)
export const getVariant = (p: Product, id?: string | null) =>
  p.variants.find((v) => v.id === id) ?? p.variants.find((v) => v.id === p.defaultVariant) ?? p.variants[0]
