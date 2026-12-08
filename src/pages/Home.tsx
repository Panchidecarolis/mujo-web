import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { silk, smud } from '@/data/products'
import { Link, useRouter, useSection } from '@/lib/router'
import { useSeo } from '@/lib/seo'
import { gsap, prefersReducedMotion } from '@/lib/motion'
import { site } from '@/config/site'
import { whatsappLink } from '@/lib/whatsapp'
import { ProductCard } from '@/components/ProductCard'
import { Img, WhatsAppCTA } from '@/components/ui'
import { Seal } from '@/components/Brand'

/**
 * Home en cinco bloques: hero · los dos productos · esencia · diferenciales · contacto.
 * `section` permite llegar a un bloque desde el menú o desde rutas antiguas.
 */
export function HomePage({ section }: { section?: string }) {
  useSeo(null)
  const { state } = useRouter()
  const target = state?.section ?? section
  useEffect(() => {
    if (!target) return
    const id = window.setTimeout(() => {
      const el = document.getElementById(target)
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 64 })
    }, 60)
    return () => window.clearTimeout(id)
  }, [target])

  return (
    <>
      <Hero />
      <Products />
      <Essence />
      <Values />
      <ContactBand />
    </>
  )
}

/* ------------------------------------------------------------------ */
/* 01 · Hero                                                           */
/* ------------------------------------------------------------------ */
function Hero() {
  const ref = useRef<HTMLElement>(null)
  const go = useSection()

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('[data-in]', { y: 24, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.06 })
      gsap.from('.hero2__stack', { y: 40, opacity: 0, scale: 0.97, duration: 1.4, ease: 'expo.out', delay: 0.1 })
    }, el)
    // la pila de fundas responde levemente al cursor
    const stack = el.querySelector<HTMLElement>('.hero2__stack')
    const xTo = stack && gsap.quickTo(stack, 'x', { duration: 1.2, ease: 'power3.out' })
    const yTo = stack && gsap.quickTo(stack, 'y', { duration: 1.2, ease: 'power3.out' })
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !xTo || !yTo) return
      xTo((e.clientX / window.innerWidth - 0.5) * -18)
      yTo((e.clientY / window.innerHeight - 0.5) * -12)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      ctx.revert()
    }
  }, [])

  return (
    <section ref={ref} className="hero2" aria-labelledby="hero-title">
      <div className="wrap hero2__grid">
        <div className="hero2__text">
          <p className="hero2__kicker" data-in>
            Descanso y cuidado personal
          </p>
          <h1 id="hero-title" className="hero2__title serif" data-in>
            La suavidad <br />
            de lo cotidiano.
          </h1>
          <p className="hero2__lead" data-in>
            Fundas de seda natural y un borrador de vello de cristal. Dos productos, elegidos con criterio.
          </p>
          <div className="hero2__ctas" data-in>
            <button type="button" className="btn btn--solid" onClick={() => go('productos')}>
              <span className="btn__label">
                <span className="btn__text">Descubrir productos</span>
              </span>
              <span className="btn__icon" aria-hidden="true">
                <ArrowDown size={16} strokeWidth={1.4} />
                <ArrowDown size={16} strokeWidth={1.4} />
              </span>
            </button>
          </div>
          <ol className="hero2__index" data-in aria-label="Productos">
            <li>
              <Link to={silk.route}>
                <span className="hero2__n">01</span> Funda de seda natural
              </Link>
            </li>
            <li>
              <Link to={smud.route}>
                <span className="hero2__n">02</span> Borrador de vello SMUD
              </Link>
            </li>
          </ol>
        </div>
        <Link to={silk.route} className="hero2__media" data-cursor="Ver fundas" aria-label="Ver la funda de seda natural">
          <span className="hero2__halo" aria-hidden="true" />
          <div className="hero2__stack">
            <Img image={silk.gallery[0]} priority sizes="(max-width: 767px) 86vw, 44vw" />
          </div>
        </Link>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 02 · Los dos productos                                              */
/* ------------------------------------------------------------------ */
function Products() {
  return (
    <section id="productos" className="prods" aria-labelledby="prods-title">
      <div className="wrap">
        <header className="prods__head">
          <h2 id="prods-title" className="prods__title serif">
            Nuestros productos
          </h2>
          <p className="prods__note">Una selección breve, a propósito. Elegí el color y consultanos por WhatsApp.</p>
        </header>
        <div className="prods__grid">
          <ProductCard product={silk} secondary={silk.gallery[1]} />
          <ProductCard product={smud} secondary={smud.gallery[1]} />
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 03 · Nuestra esencia (todo el relato de marca en un solo bloque)    */
/* ------------------------------------------------------------------ */
function Essence() {
  return (
    <section id="esencia" className="ess2" aria-labelledby="ess-title">
      <div className="wrap ess2__grid">
        <figure className="ess2__img">
          <Img image={silk.gallery[2]} sizes="(max-width: 767px) 100vw, 50vw" />
        </figure>
        <div className="ess2__text">
          <p className="ess2__jp" lang="ja" aria-hidden="true">
            無常
          </p>
          <h2 id="ess-title" className="ess2__title serif">
            Nuestra esencia
          </h2>
          <p className="ess2__body">
            <em>Mujō</em> es la palabra japonesa para lo que no permanece. De ahí viene nuestro nombre: una invitación a disfrutar los gestos de
            todos los días mientras suceden. Por eso elegimos pocos productos, bien hechos, para dos momentos simples: el descanso y el
            cuidado de la piel.
          </p>
          <p className="ess2__claim">{site.claim}</p>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 04 · Diferenciales                                                  */
/* ------------------------------------------------------------------ */
const values = [
  { t: 'Selección breve', d: 'Sólo lo que usaríamos todos los días. Nada para llenar una vidriera.' },
  { t: 'Materiales nobles', d: 'Seda natural y cristal texturado: superficies que se sienten distintas.' },
  { t: 'Para durar', d: 'Productos reutilizables, fáciles de cuidar, pensados para el uso diario.' },
  { t: 'Atención personal', d: 'Te asesoramos por WhatsApp sobre color, disponibilidad y envío.' },
]
function Values() {
  return (
    <section className="vals" aria-label="Por qué MUJO">
      <ul className="wrap vals__list">
        {values.map((v, i) => (
          <li key={v.t} className="vals__item">
            <span className="vals__n">0{i + 1}</span>
            <h3 className="vals__t">{v.t}</h3>
            <p className="vals__d">{v.d}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 05 · Contacto                                                       */
/* ------------------------------------------------------------------ */
function ContactBand() {
  return (
    <section id="contacto" className="cta2" aria-labelledby="cta-title">
      <div className="wrap cta2__grid">
        <Seal size={34} className="cta2__seal" />
        <h2 id="cta-title" className="cta2__title serif">
          ¿Tenés dudas? Escribinos.
        </h2>
        <p className="cta2__sub">Respondemos personalmente consultas sobre precio, colores y envíos.</p>
        <div className="cta2__actions">
          <WhatsAppCTA source="home">Consultar por WhatsApp</WhatsAppCTA>
          <a className="cta2__num" href={whatsappLink({ source: 'contacto' })} target="_blank" rel="noopener noreferrer">
            {site.whatsapp.display}
            <ArrowUpRight size={14} strokeWidth={1.4} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}

export function NotFoundPage() {
  useSeo('Página no encontrada')
  return (
    <section className="nf2 wrap">
      <p className="hero2__kicker">404</p>
      <h1 className="serif">Esta página no existe.</h1>
      <Link to="/" className="pc__go">
        <span>Volver al inicio</span>
        <ArrowUpRight size={15} strokeWidth={1.4} aria-hidden="true" />
      </Link>
    </section>
  )
}
