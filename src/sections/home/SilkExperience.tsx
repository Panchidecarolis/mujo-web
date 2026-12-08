import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { silk, getVariant } from '@/data/products'
import { ButtonLink, ColorSelector, Img, WhatsAppCTA, RevealHeading } from '@/components/ui'
import { gsap, prefersReducedMotion } from '@/lib/motion'

/**
 * Sección 04 — Silk Color Experience.
 * Al cambiar de color cambian: fotografía (barrido tipo tela), nombre de la variante,
 * selector, mensaje de WhatsApp y el color ambiental de toda la sección.
 */
export function SilkExperience() {
  const [vid, setVid] = useState(silk.defaultVariant)
  const variant = getVariant(silk, vid)
  const stage = useRef<HTMLDivElement>(null)
  const first = useRef(true)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const el = stage.current
    if (!el || prefersReducedMotion()) return
    const img = el.querySelector(`[data-v="${vid}"]`)
    const sheen = el.querySelector('.sx__sheen')
    const tl = gsap.timeline()
    tl.fromTo(
      img,
      { clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)' },
      { clipPath: 'polygon(0% 0%, 112% 0%, 100% 100%, 0% 100%)', duration: 1.1, ease: 'expo.inOut' },
    )
      .fromTo(img!.querySelector('img'), { scale: 1.08, xPercent: -3 }, { scale: 1, xPercent: 0, duration: 1.6, ease: 'expo.out' }, 0)
      .fromTo(sheen, { xPercent: -120, autoAlpha: 1 }, { xPercent: 220, duration: 1.15, ease: 'power2.inOut' }, 0.05)
      .set(sheen, { autoAlpha: 0 })
  }, [vid])

  const dark = variant.id === 'negro'
  return (
    <section
      className={`sx ${dark ? 'sx--dark' : ''}`}
      style={{ '--amb': variant.ambient, '--amb-ink': variant.ambientInk } as CSSProperties}
      aria-labelledby="sx-title"
    >
      <div className="wrap sx__grid">
        <div className="sx__stage" ref={stage} data-cursor="Ver ficha">
          <span className="sx__ghost serif" aria-hidden="true" key={variant.id}>
            {variant.name.split('').map((ch, i) => (
              <span key={i} style={{ '--i': i } as CSSProperties}>
                {ch === ' ' ? ' ' : ch}
              </span>
            ))}
          </span>
          <div className="sx__photos">
            {silk.variants.map((v) => (
              <div key={v.id} className={`sx__photo ${v.id === vid ? 'is-active' : ''}`} data-v={v.id} aria-hidden={v.id !== vid}>
                <Img image={v.images[0]} sizes="(max-width: 767px) 100vw, 56vw" />
              </div>
            ))}
            <span className="sx__sheen" aria-hidden="true" />
          </div>
          <span className="prov">Imagen provisional</span>
        </div>

        <div className="sx__info">
          <p className="sx__kicker">Ritual de descanso · Producto protagonista</p>
          <RevealHeading
            as="h2"
            className="sx__title serif"
            lines={[
              <span id="sx-title" key="t">
                Funda de seda
              </span>,
              <em key="e">natural</em>,
            ]}
          />
          <p className="sx__desc">{silk.description}</p>
          <dl className="sx__specs">
            <div>
              <dt>Material</dt>
              <dd>100 % seda natural</dd>
            </div>
            <div>
              <dt>Gramaje</dt>
              <dd>22 momme</dd>
            </div>
            <div>
              <dt>Medidas</dt>
              <dd>51 × 76 cm</dd>
            </div>
          </dl>
          <ColorSelector variants={silk.variants} value={vid} onChange={setVid} dark={dark} />
          <div className="sx__ctas">
            <WhatsAppCTA product={silk} variant={variant} source="experiencia-seda" style={dark ? 'light' : 'solid'}>
              {`Consultar por ${variant.name}`}
            </WhatsAppCTA>
            <ButtonLink to={silk.route} state={{ color: variant.id }} variant="ghost" icon={false}>
              Ver ficha completa
            </ButtonLink>
          </div>
          <p className="sx__note">Precio y disponibilidad por WhatsApp.</p>
        </div>
      </div>
    </section>
  )
}
