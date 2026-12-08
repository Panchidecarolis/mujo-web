import { useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { Product, ProductImage } from '@/data/types'
import { getVariant, silk, smud } from '@/data/products'
import { Link, useRouter } from '@/lib/router'
import { useSeo } from '@/lib/seo'
import { whatsappLink } from '@/lib/whatsapp'
import { Accordion, ColorSelector, Img, WhatsAppCTA } from '@/components/ui'
import { ProductGallery } from '@/components/ProductGallery'

/**
 * Ficha compacta: galería protagonista + columna de compra en la primera pantalla.
 * La base es siempre neutra: el color de la variante sólo cambia la foto, el selector,
 * el nombre y un acento mínimo. Nada de columnas con fondos distintos.
 */
function ProductLayout({ product }: { product: Product }) {
  const { state } = useRouter()
  const [vid, setVid] = useState(() => getVariant(product, state?.color).id)
  const v = getVariant(product, vid)
  const isSilk = product.brand === 'MUJO'
  const [barOn, setBarOn] = useState(false)
  const ctaRef = useRef<HTMLDivElement>(null)
  useSeo(product.seo.title, product.seo.description)

  useEffect(() => {
    const el = ctaRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setBarOn(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Primera foto de cada variante (para el crossfade) + fotos extra del producto.
  const extras = useMemo<ProductImage[]>(() => [...v.images.slice(1), ...product.gallery], [v, product])
  const other = isSilk ? smud : silk
  const needsCredit = product.gallery.some((g) => g.source === 'oficial-pendiente-autorizacion')

  return (
    <>
      <section className={`pd pd--${product.collection}`} style={{ '--accent-v': v.swatch } as CSSProperties} aria-labelledby="pd-title">
        <div className="wrap pd__grid">
          <div className="pd__gallery">
            <ProductGallery variants={product.variants} active={vid} extras={extras} label={`${product.name}, color ${v.name}`} />
            {needsCredit && <p className="pd__credit">Imágenes: trysmud.com · uso sujeto a autorización de SMUD.</p>}
          </div>

          <div className="pd__info">
            <div className="pd__sticky">
              <nav className="pd__crumbs" aria-label="Ruta de navegación">
                <Link to="/">Inicio</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{product.shortName}</span>
              </nav>
              <p className="pd__line">{product.line}</p>
              <h1 id="pd-title" className="pd__title serif">
                {isSilk ? 'Funda de almohada de seda natural' : 'Borrador de vello de cristal'}
              </h1>
              <p className="pd__desc">{product.description}</p>

              <ColorSelector variants={product.variants} value={vid} onChange={setVid} />
              {v.note && <p className="pending-note">{v.note}</p>}

              <ul className="pd__facts">
                {product.specs
                  .filter((s) => !s.pending && s.label !== 'Colores')
                  .slice(0, 3)
                  .map((s) => (
                    <li key={s.label}>
                      <span>{s.label}</span>
                      {s.value.split('.')[0]}
                    </li>
                  ))}
              </ul>

              <div className="pd__cta" ref={ctaRef}>
                <WhatsAppCTA product={product} variant={v} source="ficha">
                  Consultar por WhatsApp
                </WhatsAppCTA>
                <p className="pd__hint">Precio, stock y envío por WhatsApp.</p>
              </div>

              <Accordion
                className="pd__acc"
                items={[
                  { title: 'Descripción', content: product.longDescription.map((p) => <p key={p.slice(0, 24)}>{p}</p>) },
                  {
                    title: 'Especificaciones',
                    content: (
                      <dl className="specs">
                        {product.specs.map((s) => (
                          <div key={s.label} className={s.pending ? 'is-pending' : ''}>
                            <dt>{s.label}</dt>
                            <dd>
                              {s.value}
                              {s.pending && <span className="pending-tag">a confirmar</span>}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    ),
                  },
                  product.care
                    ? {
                        title: 'Cuidados',
                        pending: product.care.pending,
                        content: (
                          <ul className="bullets">
                            {product.care.items.map((c) => (
                              <li key={c}>{c}</li>
                            ))}
                          </ul>
                        ),
                      }
                    : {
                        title: 'Modo de uso',
                        content: (
                          <ol className="bullets bullets--num">
                            {(product.usage ?? []).map((u) => (
                              <li key={u.title}>
                                <strong>{u.title}.</strong> {u.text}
                              </li>
                            ))}
                          </ol>
                        ),
                      },
                  {
                    title: 'Preguntas frecuentes',
                    content: (
                      <dl className="pd__faq">
                        {product.faq.map((f) => (
                          <div key={f.q}>
                            <dt>{f.q}</dt>
                            <dd>{f.a}</dd>
                          </div>
                        ))}
                      </dl>
                    ),
                  },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="pd-next" aria-label="El otro producto">
        <Link to={other.route} className="wrap pd-next__link" data-cursor="Ver producto">
          <span className="pd-next__img">
            <Img image={getVariant(other).images[0]} className={getVariant(other).images[0].blend ? 'is-blend' : ''} sizes="160px" />
          </span>
          <span className="pd-next__text">
            <span className="pd-next__k">También en MUJO</span>
            <span className="pd-next__name serif">{other.brand === 'MUJO' ? 'Funda de seda natural' : 'SMUD · Borrador de vello'}</span>
          </span>
          <ArrowUpRight className="pd-next__arrow" size={22} strokeWidth={1.2} aria-hidden="true" />
        </Link>
      </section>

      <div className={`pbar ${barOn ? 'is-on' : ''}`} aria-hidden={!barOn}>
        <span className="pbar__sw" style={{ '--sw': v.swatch } as CSSProperties} />
        <span className="pbar__txt">
          <strong>{product.shortName}</strong>
          <span>{v.name}</span>
        </span>
        <a className="pbar__btn" href={whatsappLink({ product, variant: v, source: 'ficha-sticky' })} target="_blank" rel="noopener noreferrer" tabIndex={barOn ? 0 : -1}>
          Consultar
        </a>
      </div>
    </>
  )
}

export function SilkProductPage() {
  return <ProductLayout product={silk} />
}

export function SmudProductPage() {
  return <ProductLayout product={smud} />
}
