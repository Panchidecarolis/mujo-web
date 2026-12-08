/**
 * Modelo de producto preparado para un e-commerce futuro.
 * Hoy se alimenta con datos locales; mañana puede venir de un CMS o de Shopify/Tiendanube
 * sin reconstruir las fichas: los componentes sólo consumen este contrato.
 */

export type ProductStatus = 'published' | 'draft' | 'hidden'
export type Availability = 'consultar' | 'disponible' | 'sin-stock' | 'preventa'
export type SourceStatus = 'cliente' | 'generativo' | 'propio'

export interface ProductImage {
  src: string
  alt: string
  width: number
  height: number
  /** Origen del recurso, para el registro de fuentes. */
  source: SourceStatus
  /** Indica si la imagen debe reemplazarse antes de publicar. */
  provisional?: boolean
  caption?: string
  /** PNG recortado sin fondo: se muestra entero (contain) sobre la superficie. */
  cutout?: boolean
  /** Foto de producto sobre fondo claro: se integra a la superficie con multiply. */
  blend?: boolean
  /** Recorte que llega hasta el borde inferior (p. ej. una mano): se apoya sobre la base del lienzo. */
  anchor?: 'bottom'
}

export interface ProductVideo {
  src: string
  poster: string
  alt: string
  source: SourceStatus
  provisional?: boolean
}

export interface ProductVariant {
  id: string
  name: string
  /** Color de muestra del selector. */
  swatch: string
  /** Color ambiental de la sección cuando la variante está activa. */
  ambient: string
  /** Color de texto apto sobre `ambient`. */
  ambientInk: string
  images: ProductImage[]
  hoverImage?: ProductImage
  sku?: string
  availability: Availability
  price?: number
  /** Aclaraciones pendientes sobre la variante. */
  note?: string
}

export interface Spec {
  label: string
  value: string
  pending?: boolean
}

export interface Benefit {
  title: string
  text: string
}

export interface Step {
  title: string
  text: string
}

export interface FaqItem {
  q: string
  a: string
  pending?: boolean
}

export interface Product {
  id: string
  slug: string
  route: string
  name: string
  shortName: string
  brand: 'MUJO' | 'Sakura'
  collection: 'descanso' | 'cuidado'
  category: string
  tagline: string
  /** Línea funcional para tarjetas y menú. */
  summary: string
  /** Marca o línea visible sobre el nombre. */
  line: string
  /** Nombre corto visible en tarjetas, menú y footer. */
  title: string
  description: string
  longDescription: string[]
  variants: ProductVariant[]
  defaultVariant: string
  gallery: ProductImage[]
  videos: ProductVideo[]
  specs: Spec[]
  benefits: Benefit[]
  usage?: Step[]
  care?: { items: string[]; pending: boolean }
  faq: FaqItem[]
  availability: Availability
  price?: number
  sku?: string
  status: ProductStatus
  /** Texto del producto para el mensaje de WhatsApp. */
  inquiryName: string
  seo: { title: string; description: string }
  /** Notas internas: datos a confirmar antes de publicar. */
  pendingNotes: string[]
}

export interface Collection {
  id: 'descanso' | 'cuidado'
  route: string
  name: string
  ritual: string
  intro: string
  mood: string
}
