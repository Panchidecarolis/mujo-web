import { useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { Plus } from 'lucide-react'
import { smud } from '@/data/products'
import { ButtonLink, Img, LazyVideo, WhatsAppCTA, RevealHeading } from '@/components/ui'
import { gsap, useGsap } from '@/lib/motion'

const hotspots = [
  { x: 14, y: 52, title: 'Cristal texturado', text: 'Retira el vello por fricción, sin cortar.' },
  { x: 47, y: 14, title: 'Contorno ergonómico', text: 'Se acomoda a la palma para un gesto liviano.' },
  { x: 84, y: 64, title: 'Sin baterías', text: 'No necesita carga ni enchufe. Funciona en seco o en la ducha.' },
]

export function Hotspots({ className = '' }: { className?: string }) {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <div className={`hots ${className}`}>
      <Img image={smud.gallery[0]} />
      <span className="prov">Fotograma del video del cliente</span>
      {hotspots.map((h, i) => (
        <div
          key={h.title}
          className={`hot ${open === i ? 'is-open' : ''} ${h.x > 60 ? 'hot--left' : ''}`}
          style={{ left: `${h.x}%`, top: `${h.y}%` } as CSSProperties}
        >
          <button
            type="button"
            className="hot__btn"
            aria-expanded={open === i}
            onClick={() => setOpen(open === i ? null : i)}
            onPointerEnter={() => setOpen(i)}
          >
            <Plus size={14} strokeWidth={1.5} aria-hidden="true" />
            <span className="visually-hidden">{h.title}</span>
          </button>
          <div className="hot__card" role="note">
            <strong>{h.title}</strong>
            <span>{h.text}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

export function UsageSequence({ dark = false }: { dark?: boolean }) {
  const ref = useRef<HTMLOListElement>(null)
  useGsap(ref, ({ reduced }) => {
    if (reduced) return
    gsap.fromTo(
      ref.current!.querySelector('.usage__line i'),
      { scaleX: 0 },
      { scaleX: 1, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 80%', end: 'bottom 55%', scrub: 0.6 } },
    )
    gsap.from(ref.current!.querySelectorAll('.usage__step'), {
      y: 30,
      autoAlpha: 0,
      duration: 1,
      ease: 'power3.out',
      stagger: 0.12,
      scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true },
    })
  })
  return (
    <ol ref={ref} className={`usage ${dark ? 'usage--dark' : ''}`} aria-label="Modo de uso">
      <li className="usage__line" aria-hidden="true">
        <i />
      </li>
      {smud.usage!.map((s, i) => (
        <li key={s.title} className="usage__step">
          <span className="usage__n">Paso {i + 1}</span>
          <h3 className="usage__h">{s.title}</h3>
          <p className="usage__p">{s.text}</p>
        </li>
      ))}
    </ol>
  )
}

/** Sección 07 — Universo SMUD, con dirección de arte mineral y técnica. */
export function SmudUniverse() {
  const ref = useRef<HTMLElement>(null)
  useGsap(ref, ({ reduced, mobile }) => {
    if (reduced) return
    const root = ref.current!
    gsap.from(root.querySelectorAll('.smu__word span'), {
      yPercent: 100,
      duration: 1.3,
      ease: 'expo.out',
      stagger: 0.06,
      scrollTrigger: { trigger: root, start: 'top 70%', once: true },
    })
    if (!mobile) {
      gsap.fromTo(
        root.querySelector('.smu__video'),
        { yPercent: 10 },
        { yPercent: -10, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } },
      )
    }
  })
  return (
    <section ref={ref} className="smu" aria-labelledby="smu-title">
      <div className="wrap">
        <div className="smu__top">
          <p className="smu__kicker">Ritual de cuidado</p>
          <h2 id="smu-title" className="smu__word" aria-label="SMUD">
            {'SMUD'.split('').map((c, i) => (
              <span key={i} aria-hidden="true">
                {c}
              </span>
            ))}
          </h2>
          <div className="smu__intro">
            <RevealHeading as="p" className="smu__line serif" lines={['La piel, en su', <em key="e">forma más simple.</em>]} />
            <p className="smu__desc">{smud.description}</p>
          </div>
        </div>

        <div className="smu__grid">
          <div className="smu__video">
            <LazyVideo src={smud.videos[0].src} poster={smud.videos[0].poster} label={smud.videos[0].alt} />
            <span className="smu__cap">Material audiovisual del cliente · recorte en loop</span>
          </div>
          <div className="smu__hots">
            <Hotspots />
            <div className="smu__ctas">
              <ButtonLink to={smud.route}>Descubrir SMUD</ButtonLink>
              <WhatsAppCTA product={smud} source="universo-smud" style="ghost">
                Me interesa
              </WhatsAppCTA>
            </div>
          </div>
        </div>

        <UsageSequence />
      </div>
    </section>
  )
}
