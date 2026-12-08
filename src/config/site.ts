/**
 * Configuración comercial centralizada de MUJO.
 * Todo dato marcado como `pending` debe confirmarse con el cliente antes de publicar.
 */
export const site = {
  name: 'MUJO',
  kanji: '無常',
  romaji: 'Mujō',
  claim: 'Esencia · Simple · Presente',
  tagline: 'La belleza de lo efímero.',
  description:
    'MUJO: descanso y cuidado personal con inspiración japonesa. Funda de almohada de seda natural de 22 momme y Sakura, borrador de vello de cristal. Consultas por WhatsApp.',
  /** Dominio definitivo: pendiente. Se usa para canonical, sitemap y Open Graph. */
  url: 'https://mujo.com.ar',
  urlPending: true,
  locale: 'es_AR',

  whatsapp: {
    display: '+54 9 2914 44-0014',
    number: '5492914440014',
    base: 'https://wa.me/5492914440014',
    /** Agrega al final del mensaje desde qué sección se hizo la consulta. */
    includeSource: true,
  },

  /** Sin datos reales todavía: no se muestran en el sitio mientras sean null. */
  instagram: null as null | { handle: string; url: string },
  email: null as null | string,

  commerce: {
    /** Primera versión: catálogo visual sin carrito ni checkout. */
    checkoutEnabled: false,
    showPrices: false,
    currency: 'ARS',
  },
} as const

export type Site = typeof site
