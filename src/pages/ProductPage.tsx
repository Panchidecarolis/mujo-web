import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { Product } from '@/data/types'
import { getVariant, silk, smud } from '@/data/products'
import { Link, useRouter } from '@/lib/router'
import { useSeo } from '@/lib/seo'
import { buildInquiryMessage, whatsappLink } from '@/lib/whatsapp'
import { Accordion, ColorSelector, Img, LazyVideo, RevealHeading, WhatsAppCTA, useStaggerReveal } from '@/components/ui'
import { ProductGallery } from '@/components/ProductGallery'
import { SilkCanvas } from '@/components/SilkCanvas'
import { Hotspots, UsageSequence } from '@/sections/home/SmudUniverse'
import { Petal } from '@/components/Brand'

function Breadcrumb({ product }: { product: Product }) {
  return (
    <nav className="crumbs" aria-label="Ruta de navegación">
      <ol>
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/colecciones">Colecciones</Link></li>
        <li><Link to={`/colecciones/${product.collection}`}>{product.category}</Link></li>
        <li aria-current="page">{product.shortName}</li>
      </ol>
    </nav>
  )
}

function ProductLayout({ product, children }: { product: Product; children?: ReactNode }) {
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

  const images = [...v.images, ...product.gallery]
  const dark = isSilk && v.id === 'negro'

  return (
    <>
      <section
        className={`pdp pdp--${product.collection} ${dark ? 'pdp--dark' : ''}`}
        style={{ '--amb': v.ambient, '--amb-ink': v.ambientInk } as CSSProperties}
        aria-labelledby="pdp-title"
      >
        <div className="wrap pdp__grid">
          <div className="pdp__gallery">
            <ProductGallery images={images} label={`${product.name}, color ${v.name}`} />
          </div>
          <aside className="pdp__info">
            <div className="pdp__sticky">
              <Breadcrumb product={product} />
              <p className="pdp__brand">{isSilk ? 'MUJO Silk' : 'SMUD'}</p>
              <h1 id="pdp-title" className="pdp__title serif">
                {isSilk ? (
                  <>
                    Funda de almohada <em>de seda natural</em>
                  </>
                ) : (
                  <>
                    Borrador de vello <em>de cristal</em>
                  </>
                )}
              </h1>
              <p className="pdp__tagline">{product.tagline}</p>
              <p className="pdp__desc">{product.description}</p>

              <ColorSelector variants={product.variants} value={vid} onChange={setVid} dark={dark} />
              {v.note && <p className="pending-note">{v.note}</p>}

              <div className="pdp__price">
                <span>Precio</span>
                <span>Consultar por WhatsApp</span>
              </div>

              <div className="pdp__ctas" ref={ctaRef}>
                <WhatsAppCTA product={product} variant={v} source="ficha" style={dark ? 'light' : 'solid'} className="pdp__cta">
                  Consultar disponibilidad
                </WhatsAppCTA>
                <WhatsAppCTA product={product} variant={v} source="ficha" style="ghost">
                  Consultar precio
                </WhatsAppCTA>
              </div>
              <p className="pdp__msg">
                <span>Tu mensaje:</span> «{buildInquiryMessage(product, v)}»
              </p>

              <Accordion
                className="pdp__acc"
                defaultOpen={0}
                items={[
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
                  {
                    title: 'Descripción',
                    content: product.longDescription.map((p) => <p key={p.slice(0, 20)}>{p}</p>),
                  },
                  ...(product.care
                    ? [
                        {
                          title: 'Cuidados y mantenimiento',
                          pending: product.care.pending,
                          content: (
                            <ul className="bullets">
                              {product.care.items.map((c) => (
                                <li key={c}>{c}</li>
                              ))}
                            </ul>
                          ),
                        },
                      ]
                    : []),
                  ...(product.usage
                    ? [
                        {
                          title: 'Modo de uso',
                          content: (
                            <ol className="bullets bullets--num">
                              {product.usage.map((u) => (
                                <li key={u.title}>
                                  <strong>{u.title}.</strong> {u.text}
                                </li>
                              ))}
                            </ol>
                          ),
                        },
                      ]
                    : []),
                  {
                    title: 'Envíos y consultas',
                    pending: true,
                    content: <p>Coordinamos precio, disponibilidad y envío de manera personal por WhatsApp.</p>,
                  },
                ]}
              />
            </div>
          </aside>
        </div>
      </section>

      {children}

      <ProductFaq product={product} />
      <CrossSell current={product} />

      <div className={`pbar ${barOn ? 'is-on' : ''}`} aria-hidden={!barOn}>
        <span className="pbar__sw" style={{ '--sw': v.swatch } as CSSProperties} />
        <span className="pbar__txt">
          <strong>{product.shortName}</strong>
          <span>{v.name}</span>
        </span>
        <a
          className="pbar__btn"
          href={whatsappLink({ product, variant: v, source: 'ficha-sticky' })}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={barOn ? 0 : -1}
        >
          Consultar
        </a>
      </div>
    </>
  )
}

function ProductFaq({ product }: { product: Product }) {
  return (
    <section className="pfaq section" aria-labelledby="pfaq-title">
      <div className="wrap pfaq__grid">
        <RevealHeading className="pfaq__title serif" lines={[<span id="pfaq-title" key="a">Preguntas</span>, <em key="b">frecuentes</em>]} />
        <Accordion items={product.faq.map((f) => ({ title: f.q, content: <p>{f.a}</p>, pending: f.pending }))} />
      </div>
    </section>
  )
}

function CrossSell({ current }: { current: Product }) {
  const other = current.brand === 'MUJO' ? smud : silk
  const ov = getVariant(other)
  return (
    <section className={`xsell xsell--${other.collection}`} aria-labelledby="xsell-title">
      <Link to={other.route} className="xsell__link wrap" data-cursor="Descubrir">
        <div className="xsell__text">
          <p className="xsell__kicker">El otro ritual</p>
          <h2 id="xsell-title" className="xsell__title serif">
            {other.category} <em>· {other.shortName}</em>
          </h2>
          <p className="muted">{other.tagline}</p>
          <span className="tlink">
            <span>Descubrir</span> <ArrowUpRight size={15} strokeWidth={1.4} aria-hidden="true" />
          </span>
        </div>
        <div className="xsell__img">
          <Img image={ov.images[0]} />
        </div>
      </Link>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Ficha MUJO Silk                                                     */
/* ------------------------------------------------------------------ */
export function SilkProductPage() {
  const ref = useRef<HTMLElement>(null)
  useStaggerReveal(ref)
  return (
    <ProductLayout product={silk}>
      <section ref={ref} className="silk-story section" aria-labelledby="ss-title">
        <div className="silk-story__canvas">
          <SilkCanvas base="#efe5dc" shadow="#d2bcb1" light="#fffaf5" depth={1} />
        </div>
        <div className="wrap silk-story__grid">
          <div className="silk-story__momme" data-reveal>
            <span className="serif">22</span>
            <span>momme</span>
          </div>
          <div className="silk-story__text">
            <RevealHeading className="serif silk-story__title" lines={[<span id="ss-title" key="a">El peso justo</span>, <em key="b">de la suavidad.</em>]} />
            <p className="lead" data-reveal>
              El momme mide el peso de la seda. A mayor número, más densidad: una tela con más cuerpo, que cae con naturalidad y conserva su brillo sereno.
            </p>
            <ul className="silk-story__list" data-reveal>
              {silk.benefits.map((b) => (
                <li key={b.title}>
                  <Petal size={12} />
                  <span>
                    <strong>{b.title}.</strong> {b.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </ProductLayout>
  )
}

/* ------------------------------------------------------------------ */
/* Ficha SMUD                                                          */
/* ------------------------------------------------------------------ */
export function SmudProductPage() {
  const ref = useRef<HTMLElement>(null)
  useStaggerReveal(ref)
  return (
    <ProductLayout product={smud}>
      <section ref={ref} className="smud-story section" aria-labelledby="sms-title">
        <div className="wrap">
          <div className="smud-story__head">
            <p className="smu__kicker">Cómo funciona</p>
            <RevealHeading className="serif smud-story__title" lines={[<span id="sms-title" key="a">Fricción suave,</span>, <em key="b">sin cuchillas.</em>]} />
          </div>
          <div className="smud-story__grid">
            <div className="smud-story__video" data-reveal>
              <LazyVideo src={smud.videos[1].src} poster={smud.videos[1].poster} label={smud.videos[1].alt} />
              <span className="smu__cap">Material audiovisual del cliente · recorte en loop</span>
            </div>
            <Hotspots className="smud-story__hots" />
          </div>
          <div className="smud-story__benefits">
            {smud.benefits.map((b, i) => (
              <div key={b.title} className="smud-story__b" data-reveal data-delay={i * 0.06}>
                <h3>{b.title}</h3>
                <p className="muted">{b.text}</p>
              </div>
            ))}
          </div>
          <UsageSequence />
          <p className="source-note">
            Características y modo de uso según la información oficial de SMUD (trysmud.com). Consultá a un profesional de la salud si tenés la piel sensible.
          </p>
        </div>
      </section>
    </ProductLayout>
  )
}
