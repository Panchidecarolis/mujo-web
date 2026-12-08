import { useEffect } from 'react'
import { site } from '@/config/site'

/** Título y descripción por ruta (SPA). Para SEO completo, ver README: prerender / Next.js. */
export function useSeo(title: string | null, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} · MUJO` : 'MUJO · La suavidad de lo cotidiano'
    const d = description ?? site.description
    document.querySelector('meta[name="description"]')?.setAttribute('content', d)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', d)
  }, [title, description])
}
