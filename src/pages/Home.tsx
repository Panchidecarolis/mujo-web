import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { sakura, silk } from '@/data/products'
import { Link, useRouter, useSection } from '@/lib/router'
import { useSeo } from '@/lib/seo'
import { gsap, ScrollTrigger, prefersReducedMotion } from '@/lib/motion'
import { site } from '@/config/site'
import { whatsappLink } from '@/lib/whatsapp'
import { ProductCard } from '@/components/ProductCard'
import { WhatsAppCTA } from '@/components/ui'
import { Logo } from '@/components/Brand'
import { Blossom, KoiLine, KoiPond, LoosePetal, SakuraBranch, SakuraMark, WaveDivider } from '@/components/Koi'

/**
 * Home: hero de marca · filosofía · historia · productos · contacto.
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
      <Philosophy />
      <Story />
      <Products />
      <ContactBand />
    </>
  )
}

/* ------------------------------------------------------------------ */
/* 01 · Hero de marca                                                  */
/* ------------------------------------------------------------------ */
const PETALS = [
  { left: '8%', delay: -2, dur: 19, size: 13 },
  { left: '22%', delay: -11, dur: 23, size: 10 },
  { left: '41%', delay: -6, dur: 21, size: 12 },
  { left: '58%', delay: -15, dur: 26, size: 9 },
  { left: '76%', delay: -4, dur: 22, size: 14 },
  { left: '91%', delay: -9, dur: 25, size: 10 },
]

function FallingPetals({ className = '' }: { className?: string }) {
  return (
    <div className={`petals ${className}`} aria-hidden="true">
      {PETALS.map((p, i) => (
        <span key={i} className="petals__one" style={{ left: p.left, animationDelay: `${p.delay}s`, animationDuration: `${p.dur}s` }}>
          <LoosePetal size={p.size} />
        </span>
      ))}
    </div>
  )
}

function Hero() {
  const ref = useRef<HTMLElement>(null)
  const go = useSection()

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('[data-in]', { y: 22, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.07, delay: 0.05 })
      gsap.from('.hero3__pond', { opacity: 0, scale: 0.94, rotate: -8, duration: 1.8, ease: 'expo.out' })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="hero3" aria-labelledby="hero-title">
      <FallingPetals />
      <SakuraBranch className="hero3__branch" count={7} />
      <div className="wrap hero3__grid">
        <div className="hero3__text">
          <p className="hero3__kicker" data-in>
            <span lang="ja">無常</span>
            <span className="hero3__sep" aria-hidden="true" />
            Mujō
          </p>
          <h1 id="hero-title" className="hero3__brand" data-in>
            <Logo />
            <span className="visually-hidden"> · </span>
            <span className="hero3__title serif">La belleza de lo efímero.</span>
          </h1>
          <p className="hero3__claim" data-in>
            Esencia <SakuraMark size={9} /> Simple <SakuraMark size={9} /> Presente
          </p>
          <div className="hero3__ctas" data-in>
            <button type="button" className="btn btn--solid btn--sakura" onClick={() => go('productos')}>
              <span className="btn__label">
                <span className="btn__text">Descubrir nuestros productos</span>
              </span>
              <span className="btn__icon" aria-hidden="true">
                <ArrowDown size={16} strokeWidth={1.4} />
                <ArrowDown size={16} strokeWidth={1.4} />
              </span>
            </button>
          </div>
        </div>
        <KoiPond className="hero3__pond" />
      </div>
    </section>
  )
}

const PHIL_R = 230
// centro aproximado de la carpa sobre su arco, para centrarla en el círculo
const PHIL_MID = [PHIL_R * Math.cos(-125 / PHIL_R), PHIL_R * Math.sin(-125 / PHIL_R)]

/* ------------------------------------------------------------------ */
/* 02 · Filosofía MUJO y Sakura (una sola composición editorial)       */
/* ------------------------------------------------------------------ */
function Philosophy() {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const paths = el.querySelectorAll<SVGPathElement>('.koi-line path[pathLength]')
      gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 })
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 72%', once: true } })
      tl.to(paths, { strokeDashoffset: 0, duration: 2.4, ease: 'power2.inOut', stagger: 0.08 })
        .from('.phil__fine', { opacity: 0, duration: 1 }, '-=1.2')
        .from('.phil__flower', { scale: 0.4, opacity: 0, rotate: -40, transformOrigin: '50% 50%', duration: 1.2, ease: 'expo.out', stagger: 0.12 }, '-=1.4')
      gsap.from('[data-ph]', {
        y: 24,
        opacity: 0,
        duration: 1,
        ease: 'expo.out',
        stagger: 0.08,
        scrollTrigger: { trigger: el, start: 'top 75%', once: true },
      })
    }, el)
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 300)
    return () => {
      window.clearTimeout(id)
      ctx.revert()
    }
  }, [])

  return (
    <section ref={ref} id="esencia" className="phil" aria-labelledby="phil-title">
      <div className="wrap phil__grid">
        <figure className="phil__art" aria-hidden="true">
          <svg viewBox="-210 -210 420 420">
            <circle r="196" className="phil__ring" />
            <circle r="186" className="phil__ring phil__ring--dots" />
            <g transform={`rotate(-38) scale(1.3) translate(${-PHIL_MID[0]} ${-PHIL_MID[1]})`}>
              <KoiLine R={PHIL_R} />
            </g>
            <g className="phil__fine">
              <path d="M-150 120c20 0 20-10 40-10s20 10 40 10 20-10 40-10 20 10 40 10" />
              <path d="M-110 144c20 0 20-10 40-10s20 10 40 10 20-10 40-10 20 10 40 10" />
              <path d="M40 -150c14 0 14-7 28-7s14 7 28 7" />
            </g>
            <g className="phil__flower">
              <Blossom size={30} x={118} y={-126} rotate={14} tone="pink" />
            </g>
            <g className="phil__flower">
              <Blossom size={18} x={154} y={-84} rotate={-30} />
            </g>
          </svg>
        </figure>
        <div className="phil__text">
          <p className="phil__kicker" data-ph>
            <span lang="ja">桜</span> Nuestra esencia
          </p>
          <h2 id="phil-title" className="phil__title serif" data-ph>
            Nada permanece igual. <br />
            Por eso lo apreciamos.
          </h2>
          <p className="phil__body" data-ph>
            MUJO viene de <em>Mujō</em> (無常), la palabra japonesa para lo que no permanece. Como la flor de sakura, que florece durante un
            instante, elegimos detenernos en lo esencial: materiales nobles, objetos simples y los pequeños momentos de cada día.
          </p>
          <p className="phil__body phil__body--soft" data-ph>
            En nuestra identidad, la sakura es lo efímero, el agua es el movimiento y las carpas koi, el equilibrio entre ambos.
          </p>
          <p className="phil__claim" data-ph>
            {site.claim}
          </p>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 03 · Historia: un relato breve, con la rama que florece al bajar     */
/* ------------------------------------------------------------------ */
const BEATS = [
  {
    t: 'Mirar lo simple',
    d: 'En MUJO partimos de una idea: prestar atención a lo que está a mano. Un buen descanso, una piel cuidada, un rato para vos.',
  },
  {
    t: 'Elegir con calma',
    d: 'Por eso tenemos pocos productos y los elegimos sin apuro: materiales que se sienten distintos y objetos para usar todos los días.',
  },
  {
    t: 'Notar el momento',
    d: 'La noche sobre seda, la mañana sin prisa. Momentos breves que, como las flores, vale la pena mirar mientras están.',
  },
]

function Story() {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.branch-flower', {
        scale: 0,
        rotate: -60,
        opacity: 0,
        duration: 1.3,
        ease: 'back.out(1.6)',
        stagger: 0.09,
        scrollTrigger: { trigger: el, start: 'top 70%', once: true },
      })
      gsap.from('.sakura-branch__wood path', {
        strokeDasharray: 1400,
        strokeDashoffset: 1400,
        duration: 2,
        ease: 'power2.inOut',
        scrollTrigger: { trigger: el, start: 'top 75%', once: true },
      })
      gsap.from('[data-st]', {
        y: 26,
        opacity: 0,
        duration: 1,
        ease: 'expo.out',
        stagger: 0.1,
        scrollTrigger: { trigger: el, start: 'top 60%', once: true },
      })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="story" aria-labelledby="story-title">
      <FallingPetals className="story__petals" />
      <SakuraBranch className="story__branch" />
      <div className="wrap story__inner">
        <p className="story__kicker" data-st>
          <SakuraMark size={12} /> Nuestra historia
        </p>
        <h2 id="story-title" className="story__quote serif" data-st>
          Cada primavera, la sakura florece apenas unos días. <em>Y aun así, la esperamos todo el año.</em>
        </h2>
        <ol className="story__beats">
          {BEATS.map((b, i) => (
            <li key={b.t} className="story__beat" data-st>
              <span className="story__n">
                <SakuraMark size={14} /> 0{i + 1}
              </span>
              <h3 className="story__t serif">{b.t}</h3>
              <p className="story__d">{b.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 04 · Productos                                                      */
/* ------------------------------------------------------------------ */
function Products() {
  return (
    <section id="productos" className="prods" aria-labelledby="prods-title">
      <div className="wrap">
        <header className="prods__head">
          <WaveDivider className="prods__wave" />
          <h2 id="prods-title" className="prods__title serif">
            Lo esencial, todos los días.
          </h2>
        </header>
        <div className="prods__grid">
          <ProductCard product={silk} hover={silk.gallery[0]} />
          <ProductCard product={sakura} />
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 05 · Cierre y contacto                                              */
/* ------------------------------------------------------------------ */
function ContactBand() {
  return (
    <section id="contacto" className="cta3" aria-labelledby="cta-title">
      <SakuraBranch className="cta3__branch" count={6} />
      <svg className="cta3__seal" viewBox="-60 -60 120 120" aria-hidden="true">
        <circle r="56" />
        <circle r="50" className="cta3__seal-dots" />
        <Blossom size={30} tone="line" />
      </svg>
      <div className="wrap cta3__grid">
        <Logo className="cta3__logo" />
        <h2 id="cta-title" className="cta3__title serif">
          Escribinos cuando quieras.
        </h2>
        <p className="cta3__sub">Te respondemos personalmente sobre colores, precio y envíos.</p>
        <div className="cta3__actions">
          <WhatsAppCTA source="home">Consultar por WhatsApp</WhatsAppCTA>
          <a className="cta3__num" href={whatsappLink({ source: 'contacto' })} target="_blank" rel="noopener noreferrer">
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
      <p className="hero3__kicker">404</p>
      <h1 className="serif">Esta página no existe.</h1>
      <Link to="/" className="pc__go">
        <span>Volver al inicio</span>
        <ArrowUpRight size={15} strokeWidth={1.4} aria-hidden="true" />
      </Link>
    </section>
  )
}
