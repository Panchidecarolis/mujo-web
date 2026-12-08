import { useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from '@/lib/router'
import { gsap, useGsap } from '@/lib/motion'
import { Branch, Seal } from '@/components/Brand'
import { Img } from '@/components/ui'
import { silk, smud } from '@/data/products'
import { site } from '@/config/site'

/* ------------------------------------------------------------------ */
/* Sección 02 — Filosofía: una pausa visual                            */
/* ------------------------------------------------------------------ */
const manifesto =
  'Mujō es la palabra japonesa que nombra lo impermanente. Nada permanece igual: la luz de la mañana, la temperatura de las sábanas, la piel. Por eso elegimos habitar el presente, y convertir los gestos de todos los días en pequeños rituales.'

export function Philosophy() {
  const ref = useRef<HTMLElement>(null)
  useGsap(ref, ({ reduced }) => {
    if (reduced) return
    const root = ref.current!
    gsap.fromTo(
      root.querySelectorAll('.philo__word'),
      { opacity: 0.13 },
      {
        opacity: 1,
        stagger: 0.05,
        ease: 'none',
        scrollTrigger: { trigger: root.querySelector('.philo__text'), start: 'top 80%', end: 'bottom 45%', scrub: 0.8 },
      },
    )
    gsap.from(root.querySelectorAll('.philo__kanji span'), {
      yPercent: 40,
      autoAlpha: 0,
      duration: 1.8,
      ease: 'expo.out',
      stagger: 0.2,
      scrollTrigger: { trigger: root, start: 'top 70%', once: true },
    })
    const stems = root.querySelectorAll<SVGPathElement>('.branch__stem')
    stems.forEach((p) => {
      const len = p.getTotalLength()
      gsap.fromTo(
        p,
        { strokeDasharray: len, strokeDashoffset: len },
        { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: root, start: 'top 60%', end: 'center 40%', scrub: 1 } },
      )
    })
    gsap.from(root.querySelectorAll('.branch__flower, .branch__bud'), {
      scale: 0,
      transformOrigin: '50% 50%',
      duration: 1.2,
      ease: 'back.out(1.6)',
      stagger: 0.12,
      scrollTrigger: { trigger: root, start: 'top 30%', once: true },
    })
  })
  return (
    <section ref={ref} className="philo section" aria-labelledby="philo-title">
      <div className="wrap philo__grid">
        <div className="philo__kanji jp" aria-hidden="true">
          <span>無</span>
          <span>常</span>
        </div>
        <div className="philo__body">
          <h2 id="philo-title" className="philo__kicker">
            <span className="jp">無常</span> · Mujō, impermanencia
          </h2>
          <p className="philo__text serif" aria-label={manifesto}>
            {manifesto.split(' ').map((w, i) => (
              <span className="philo__word" aria-hidden="true" key={i}>
                {w}{' '}
              </span>
            ))}
          </p>
          <div className="philo__foot">
            <Seal size={26} />
            <p className="caps">{site.claim}</p>
            <Link to="/esencia" className="tlink">
              <span>Nuestra esencia</span>
              <ArrowUpRight size={15} strokeWidth={1.4} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <Branch className="philo__branch" />
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Sección 03 — Los dos rituales (interacción Two Rituals)             */
/* ------------------------------------------------------------------ */
export function TwoRituals() {
  const [active, setActive] = useState<'rest' | 'care' | null>(null)
  const ref = useRef<HTMLElement>(null)
  useGsap(ref, ({ reduced }) => {
    if (reduced) return
    gsap.from(ref.current!.querySelectorAll('.ritual'), {
      clipPath: 'inset(12% 0% 12% 0%)',
      duration: 1.6,
      ease: 'expo.inOut',
      stagger: 0.12,
      scrollTrigger: { trigger: ref.current, start: 'top 75%', once: true },
    })
  })
  return (
    <section ref={ref} className="rituals" aria-labelledby="rituals-title" data-active={active ?? 'none'}>
      <div className="wrap rituals__head">
        <h2 id="rituals-title" className="serif rituals__title">
          Dos rituales. <em>Una misma esencia.</em>
        </h2>
        <p className="rituals__intro muted">
          Una línea dedicada al descanso, otra al cuidado personal. Las dos comparten la misma búsqueda: suavidad, confort y tiempo para vos.
        </p>
      </div>
      <div className="rituals__panels" onPointerLeave={() => setActive(null)}>
        <Link
          to="/colecciones/descanso"
          className={`ritual ritual--rest ${active === 'rest' ? 'is-active' : ''}`}
          onPointerEnter={() => setActive('rest')}
          onFocus={() => setActive('rest')}
          data-cursor="Explorar"
        >
          <div className="ritual__media">
            <Img image={silk.variants[1].images[1]} className="ritual__img ritual__img--a" />
            <Img image={silk.gallery[0]} className="ritual__img ritual__img--b" />
          </div>
          <div className="ritual__veil" aria-hidden="true" />
          <div className="ritual__text">
            <span className="ritual__kicker">Ritual de descanso · MUJO Silk</span>
            <span className="ritual__name serif">Descanso</span>
            <span className="ritual__desc">
              Fundas de seda natural de 22 momme. La última sensación del día, la primera de la mañana.
            </span>
            <span className="ritual__cta">
              Explorar colección <ArrowUpRight size={16} strokeWidth={1.3} aria-hidden="true" />
            </span>
          </div>
        </Link>
        <Link
          to="/colecciones/cuidado"
          className={`ritual ritual--care ${active === 'care' ? 'is-active' : ''}`}
          onPointerEnter={() => setActive('care')}
          onFocus={() => setActive('care')}
          data-cursor="Explorar"
        >
          <div className="ritual__media">
            <Img image={smud.gallery[0]} className="ritual__img ritual__img--a" />
            <Img image={smud.variants[0].images[0]} className="ritual__img ritual__img--b" />
          </div>
          <div className="ritual__veil" aria-hidden="true" />
          <div className="ritual__text">
            <span className="ritual__kicker">Ritual de cuidado · SMUD</span>
            <span className="ritual__name serif">Cuidado</span>
            <span className="ritual__desc">
              SMUD, el borrador de vello de cristal. Sin cuchillas, sin baterías, en seco o en la ducha.
            </span>
            <span className="ritual__cta">
              Explorar colección <ArrowUpRight size={16} strokeWidth={1.3} aria-hidden="true" />
            </span>
          </div>
        </Link>
      </div>
    </section>
  )
}
