import { useRef } from 'react'
import { silk, smud } from '@/data/products'
import { ProductCard } from '@/components/ProductCard'
import { ImageReveal, RevealHeading, ScrollMarquee, TextLink, WhatsAppCTA, useStaggerReveal } from '@/components/ui'
import { Petal, Seal } from '@/components/Brand'
import { site } from '@/config/site'
import { gsap, useGsap } from '@/lib/motion'

/* ------------------------------------------------------------------ */
/* Sección 08 — Catálogo editorial                                     */
/* ------------------------------------------------------------------ */
export function EditorialCatalog() {
  const ref = useRef<HTMLElement>(null)
  useStaggerReveal(ref)
  return (
    <section ref={ref} className="ecat section" aria-labelledby="ecat-title">
      <div className="wrap">
        <div className="ecat__head">
          <RevealHeading className="ecat__title serif" lines={[<span id="ecat-title" key="a">Pocas cosas,</span>, <em key="b">bien elegidas.</em>]} />
          <div className="ecat__side" data-reveal>
            <p className="muted">
              Nuestra colección es breve a propósito. Cada objeto tiene un lugar concreto en tu día y una razón para estar.
            </p>
            <TextLink to="/colecciones">Ver todos los productos</TextLink>
          </div>
        </div>
        <div className="ecat__grid">
          <ProductCard product={silk} size="lg" source="catalogo" className="ecat__a" />
          <ProductCard product={smud} size="md" source="catalogo" className="ecat__b" />
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Sección 09 — Filosofía y rituales: un día, dos momentos             */
/* ------------------------------------------------------------------ */
export function DailyRituals() {
  const ref = useRef<HTMLElement>(null)
  useStaggerReveal(ref)
  useGsap(ref, ({ reduced, mobile }) => {
    if (reduced || mobile) return
    gsap.fromTo(
      ref.current!.querySelector('.daily__sun'),
      { rotate: -30 },
      { rotate: 30, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } },
    )
  })
  return (
    <section ref={ref} className="daily" aria-labelledby="daily-title">
      <ScrollMarquee
        text={
          <>
            Esencia <Petal size={18} /> Simple <Petal size={18} /> Presente <Petal size={18} />
          </>
        }
      />
      <div className="wrap daily__grid section">
        <div className="daily__intro">
          <RevealHeading className="daily__title serif" lines={[<span id="daily-title" key="a">Pequeños rituales.</span>, <em key="b">Grandes sensaciones.</em>]} />
          <p className="lead" data-reveal>
            El bienestar no está en los grandes cambios, sino en cómo repetimos los gestos simples. Dos momentos del día, dos maneras de volver a vos.
          </p>
          <svg className="daily__sun" viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="30" />
            <path d="M50 4v10M50 86v10M4 50h10M86 50h10M17 17l7 7M76 76l7 7M17 83l7-7M76 24l7-7" />
          </svg>
        </div>

        <article className="daily__moment daily__moment--am">
          <ImageReveal image={smud.variants[0].images[1]} className="daily__img" parallax={6} from="left" />
          <div className="daily__text" data-reveal>
            <p className="daily__time">Por la mañana</p>
            <h3 className="serif">El cuidado empieza en vos.</h3>
            <p className="muted">
              La ducha, el agua tibia, unos minutos sin apuro. SMUD se suma a ese momento con un gesto simple: círculos suaves y nada más.
            </p>
            <TextLink to={smud.route}>Ritual de cuidado</TextLink>
          </div>
        </article>

        <article className="daily__moment daily__moment--pm">
          <ImageReveal image={silk.variants[1].images[1]} className="daily__img" parallax={6} from="right" />
          <div className="daily__text" data-reveal>
            <p className="daily__time">Por la noche</p>
            <h3 className="serif">Descansá en seda. Despertá diferente.</h3>
            <p className="muted">
              Luz baja, sábanas frescas y una funda que se siente como una pausa. El descanso también es un ritual.
            </p>
            <TextLink to={silk.route}>Ritual de descanso</TextLink>
          </div>
        </article>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Sección 10 — Contacto                                               */
/* ------------------------------------------------------------------ */
export function ContactBand() {
  const ref = useRef<HTMLElement>(null)
  useStaggerReveal(ref)
  return (
    <section ref={ref} className="cband" aria-labelledby="cband-title">
      <div className="wrap cband__grid">
        <Seal size={40} className="cband__seal" />
        <RevealHeading
          className="cband__title serif"
          lines={[<span id="cband-title" key="a">Encontrá tu</span>, <em key="b">próximo ritual.</em>]}
        />
        <div className="cband__side" data-reveal>
          <p className="lead">Descubrí nuestros productos y consultanos por precio y disponibilidad. Te respondemos de manera personal.</p>
          <WhatsAppCTA source="home">Escribinos por WhatsApp</WhatsAppCTA>
          <p className="cband__num">
            WhatsApp <a href={site.whatsapp.base} target="_blank" rel="noopener noreferrer">{site.whatsapp.display}</a>
          </p>
        </div>
      </div>
    </section>
  )
}
