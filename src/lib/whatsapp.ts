import { site } from '@/config/site'
import type { Product, ProductVariant } from '@/data/types'

export type InquirySource =
  | 'home'
  | 'hero'
  | 'experiencia-seda'
  | 'universo-smud'
  | 'catalogo'
  | 'ficha'
  | 'ficha-sticky'
  | 'coleccion'
  | 'menu'
  | 'menu-mobile'
  | 'footer'
  | 'contacto'
  | 'flotante'
  | 'faq'

const sourceLabel: Record<InquirySource, string> = {
  home: 'Inicio',
  hero: 'Inicio',
  'experiencia-seda': 'Inicio · Experiencia seda',
  'universo-smud': 'Inicio · Universo SMUD',
  catalogo: 'Catálogo',
  ficha: 'Ficha de producto',
  'ficha-sticky': 'Ficha de producto',
  coleccion: 'Colección',
  menu: 'Menú',
  'menu-mobile': 'Menú',
  footer: 'Pie de página',
  contacto: 'Contacto',
  flotante: 'Botón de contacto',
  faq: 'Preguntas frecuentes',
}

export const GENERAL_MESSAGE = 'Hola, MUJO. Me gustaría conocer más sobre sus productos.'

/** Arma el texto de la consulta según producto y variante. */
export function buildInquiryMessage(product?: Product, variant?: ProductVariant): string {
  if (!product) return GENERAL_MESSAGE
  if (product.brand === 'SMUD') {
    const name = variant ? `${product.inquiryName}, en color ${variant.name}` : product.inquiryName
    return `Hola, MUJO. Me interesa ${name}. Quisiera conocer más sobre el producto, su precio y disponibilidad.`
  }
  const color = variant ? `, en color ${variant.name}` : ''
  return `Hola, MUJO. Me interesa ${product.inquiryName}${color}. Quisiera consultar precio y disponibilidad.`
}

/**
 * Genera el enlace de WhatsApp de MUJO con el mensaje codificado.
 * Todos los CTA comerciales del sitio pasan por acá.
 */
export function whatsappLink(opts: { product?: Product; variant?: ProductVariant; source?: InquirySource; message?: string } = {}) {
  let text = opts.message ?? buildInquiryMessage(opts.product, opts.variant)
  if (site.whatsapp.includeSource && opts.source) {
    text += `\n\n(Consulta desde la web · ${sourceLabel[opts.source]})`
  }
  return `${site.whatsapp.base}?text=${encodeURIComponent(text)}`
}
