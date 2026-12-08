import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { silk } from '@/data/products'
import { Img, RevealHeading, useStaggerReveal } from '@/components/ui'
import { SilkCanvas } from '@/components/SilkCanvas'
import { gsap, ScrollTrigger, useGsap, isTouch, prefersReducedMotion } from '@/lib/motion'

/* ------------------------------------------------------------------ */
/* Sección 05 — Sensory Scroll                                         */
/* ------------------------------------------------------------------ */
const steps = [
  {
    word: 'Tacto',
    text: 'Una superficie lisa y continua, que se entibia con vos. La seda no raspa ni se engancha: acompaña.',
  },
  {
    word: 'Luz',
    text: 'El brillo cambia con la hora del día. A la mañana es nácar; a la noche, apenas un reflejo.',
  },
  {
    word: 'Peso',
    text: '22 momme: una densidad que se percibe en la mano, en la caída y en cómo la tela vuelve a su forma.',
  },
]

export function SensoryScroll() {
  const ref = useRef<HTMLElement>(null)
  const [step, setStep] = useState(0)

  useGsap(ref, ({ mobile }) => {
    const root = ref.current!
    if (mobile) return
    root.querySelectorAll<HTMLElement>('.sense__step').forEach((el, i) => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 55%',
        end: 'bottom 55%',
        onToggle: (self) => self.isActive && setStep(i),
      })
    })
  })

  const layers: ReactNode[] = [
    <SilkCanvas key="a" base="#ecdcd5" shadow="#c9aaa2" light="#fff8f3" depth={1.15} speed={0.8} />,
    <Img key="b" image={silk.gallery[0]} />,
    <Img key="c" image={silk.variants[1].images[1]} />,
  ]

  return (
    <section ref={ref} className="sense" aria-labelledby="sense-title">
      <div className="wrap sense__grid">
        <div className="sense__sticky">
          <div className="sense__media" data-step={step}>
            {layers.map((l, i) => (
              <div key={i} className={`sense__layer ${i === step ? 'is-active' : ''} ${i < step ? 'is-past' : ''}`}>
                {l}
              </div>
            ))}
            <span className="prov">{step === 0 ? 'Textura generativa' : 'Imagen provisional'}</span>
            <div className="sense__dots" aria-hidden="true">
              {steps.map((s, i) => (
                <i key={s.word} className={i === step ? 'is-on' : ''} />
              ))}
            </div>
          </div>
        </div>
        <div className="sense__steps">
          <h2 id="sense-title" className="sense__title serif">
            La seda se entiende <em>con el cuerpo</em>.
          </h2>
          {steps.map((s, i) => (
            <article key={s.word} className={`sense__step ${i === step ? 'is-active' : ''}`}>
              <div className="sense__mobile-media">{layers[i]}</div>
              <h3 className="sense__word serif">{s.word}</h3>
              <p className="sense__text">{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Sección 06 — Beneficios de la seda                                   */
/* ------------------------------------------------------------------ */
const icons: ReactNode[] = [
  // suavidad: onda de tela
  <svg key="0" viewBox="0 0 40 40" aria-hidden="true"><path d="M4 16c6-6 10 6 16 0s10 6 16 0M4 24c6-6 10 6 16 0s10 6 16 0" /></svg>,
  // cabello: hebras que se deslizan
  <svg key="1" viewBox="0 0 40 40" aria-hidden="true"><path d="M8 34C14 22 14 12 22 4M14 35c5-10 6-17 13-27M20 36c4-8 6-13 12-21" /></svg>,
  // piel: pétalo
  <svg key="2" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 6l3-3c7 2 10 11 8 19-1 7-6 12-11 14-5-2-10-7-11-14-2-8 1-17 8-19z" /></svg>,
  // confort: luna
  <svg key="3" viewBox="0 0 40 40" aria-hidden="true"><path d="M27 6a14 14 0 1 0 7 22A12 12 0 0 1 27 6z" /></svg>,
]

export function SilkBenefits() {
  const ref = useRef<HTMLElement>(null)
  const follower = useRef<HTMLDivElement>(null)
  const [hover, setHover] = useState<number | null>(null)
  const imgs = [silk.variants[0].images[0], silk.gallery[1], silk.variants[2].images[0], silk.variants[3].images[0]]
  useStaggerReveal(ref)

  useEffect(() => {
    const el = follower.current
    const list = ref.current?.querySelector<HTMLElement>('.bnf__list')
    if (!el || !list || isTouch() || prefersReducedMotion()) return
    const xTo = gsap.quickTo(el, 'x', { duration: 0.7, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.7, ease: 'power3.out' })
    const move = (e: PointerEvent) => {
      const r = list.getBoundingClientRect()
      xTo(e.clientX - r.left)
      yTo(e.clientY - r.top)
    }
    list.addEventListener('pointermove', move)
    return () => list.removeEventListener('pointermove', move)
  }, [])

  return (
    <section ref={ref} className="bnf section" aria-labelledby="bnf-title">
      <div className="wrap bnf__grid">
        <div className="bnf__head">
          <RevealHeading
            className="bnf__title serif"
            lines={[
              <span id="bnf-title" key="a">
                Lo que la seda
              </span>,
              <span key="b">
                cambia en tu <em>descanso</em>
              </span>,
            ]}
          />
          <p className="bnf__note">
            Beneficios descriptos a partir de las propiedades de la seda natural. No constituyen indicaciones médicas ni promesas de resultados.
          </p>
        </div>
        <div className="bnf__list" onPointerLeave={() => setHover(null)}>
        <ol>
          {silk.benefits.map((b, i) => (
            <li
              key={b.title}
              className={`bnf__row ${hover === i ? 'is-hover' : ''}`}
              onPointerEnter={() => setHover(i)}
              data-reveal
              data-delay={i * 0.06}
            >
              <span className="bnf__icon">{icons[i]}</span>
              <h3 className="bnf__h serif">{b.title}</h3>
              <p className="bnf__p">{b.text}</p>
            </li>
          ))}
        </ol>
          <div ref={follower} className={`bnf__follower ${hover !== null ? 'is-on' : ''}`} aria-hidden="true">
            {imgs.map((im, i) => (
              <div key={i} className={`bnf__fimg ${hover === i ? 'is-active' : ''}`}>
                <Img image={im} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
