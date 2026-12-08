import { useEffect, useId, useRef, useState } from 'react'
import type { AnchorHTMLAttributes, CSSProperties, ReactNode } from 'react'
import { ArrowUpRight, Plus } from 'lucide-react'
import { Link } from '@/lib/router'
import { gsap, prefersReducedMotion, useGsap, isTouch } from '@/lib/motion'
import { asset } from '@/lib/asset'
import { whatsappLink } from '@/lib/whatsapp'
import type { InquirySource } from '@/lib/whatsapp'
import type { Product, ProductImage, ProductVariant } from '@/data/types'

/* ------------------------------------------------------------------ */
/* Magnetic: desplazamiento magnético sutil en desktop                 */
/* ------------------------------------------------------------------ */
export function useMagnetic<T extends HTMLElement>(strength = 0.28) {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || isTouch() || prefersReducedMotion()) return
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' })
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      xTo((e.clientX - (r.left + r.width / 2)) * strength)
      yTo((e.clientY - (r.top + r.height / 2)) * strength)
    }
    const leave = () => {
      xTo(0)
      yTo(0)
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [strength])
  return ref
}

/* ------------------------------------------------------------------ */
/* Botones                                                             */
/* ------------------------------------------------------------------ */
type Variant = 'solid' | 'line' | 'ghost' | 'light'

function ButtonInner({ children, icon = true }: { children: ReactNode; icon?: boolean }) {
  return (
    <>
      <span className="btn__label">
        <span className="btn__text" data-text={typeof children === 'string' ? children : undefined}>
          {children}
        </span>
      </span>
      {icon && (
        <span className="btn__icon" aria-hidden="true">
          <ArrowUpRight size={16} strokeWidth={1.4} />
          <ArrowUpRight size={16} strokeWidth={1.4} />
        </span>
      )}
    </>
  )
}

export function ButtonLink({
  to,
  children,
  variant = 'solid',
  className = '',
  state,
  icon,
}: {
  to: string
  children: ReactNode
  variant?: Variant
  className?: string
  state?: Record<string, string>
  icon?: boolean
}) {
  const ref = useMagnetic<HTMLSpanElement>(0.22)
  return (
    <span ref={ref} className="magnetic">
      <Link to={to} state={state} className={`btn btn--${variant} ${className}`}>
        <ButtonInner icon={icon}>{children}</ButtonInner>
      </Link>
    </span>
  )
}

/** CTA de WhatsApp: siempre al número de MUJO, con mensaje dinámico. */
export function WhatsAppCTA({
  product,
  variant: v,
  source,
  children = 'Consultar por WhatsApp',
  style = 'solid',
  className = '',
  message,
  ...rest
}: {
  product?: Product
  variant?: ProductVariant
  source: InquirySource
  children?: ReactNode
  style?: Variant
  className?: string
  message?: string
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'style'>) {
  const ref = useMagnetic<HTMLSpanElement>(0.22)
  return (
    <span ref={ref} className="magnetic">
      <a
        className={`btn btn--${style} btn--wa ${className}`}
        href={whatsappLink({ product, variant: v, source, message })}
        target="_blank"
        rel="noopener noreferrer"
        {...rest}
      >
        <ButtonInner>{children}</ButtonInner>
        <span className="visually-hidden"> (abre WhatsApp en una pestaña nueva)</span>
      </a>
    </span>
  )
}

export function TextLink({ to, children, className = '' }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Link to={to} className={`tlink ${className}`}>
      <span>{children}</span>
      <ArrowUpRight size={15} strokeWidth={1.4} aria-hidden="true" />
    </Link>
  )
}

/* ------------------------------------------------------------------ */
/* Títulos con revelado por máscara                                    */
/* ------------------------------------------------------------------ */
export function RevealHeading({
  lines,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  trigger = true,
  style,
}: {
  lines: ReactNode[]
  as?: 'h1' | 'h2' | 'h3' | 'p'
  className?: string
  delay?: number
  /** true: al entrar en pantalla. false: al montar. */
  trigger?: boolean
  style?: CSSProperties
}) {
  const ref = useRef<HTMLHeadingElement>(null)
  useGsap(
    ref,
    ({ reduced }) => {
      if (reduced) return
      gsap.from(ref.current!.querySelectorAll('.line-mask > span'), {
        yPercent: 108,
        rotate: 1.5,
        duration: 1.25,
        ease: 'expo.out',
        stagger: 0.09,
        delay,
        scrollTrigger: trigger ? { trigger: ref.current, start: 'top 88%', once: true } : undefined,
      })
    },
    [],
  )
  return (
    <Tag ref={ref} className={className} style={style}>
      {lines.map((l, i) => (
        <span className="line-mask" key={i}>
          <span>{l}</span>
        </span>
      ))}
    </Tag>
  )
}

/** Aparición escalonada de los hijos marcados con [data-reveal]. */
export function useStaggerReveal(scope: React.RefObject<HTMLElement | null>, selector = '[data-reveal]', deps: unknown[] = []) {
  useGsap(
    scope,
    ({ reduced }) => {
      if (reduced) return
      const items = gsap.utils.toArray<HTMLElement>(selector)
      items.forEach((el) => {
        gsap.from(el, {
          y: 28,
          autoAlpha: 0,
          duration: 1.1,
          ease: 'power3.out',
          delay: Number(el.dataset.delay ?? 0),
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        })
      })
    },
    deps,
  )
}

/* ------------------------------------------------------------------ */
/* Imagen con dimensiones explícitas, lazy y etiqueta provisional      */
/* ------------------------------------------------------------------ */
export function Img({
  image,
  className = '',
  priority = false,
  sizes,
  showProv = false,
  style,
}: {
  image: ProductImage
  className?: string
  priority?: boolean
  sizes?: string
  showProv?: boolean
  style?: CSSProperties
}) {
  return (
    <>
      <img
        src={asset(image.src)}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
        sizes={sizes}
        className={[className, image.cutout && 'is-cutout', image.anchor === 'bottom' && 'is-anchored'].filter(Boolean).join(' ')}
        style={style}
        draggable={false}
      />
      {showProv && image.provisional && <span className="prov">Imagen provisional</span>}
    </>
  )
}

/** Imagen que entra con clip-path y escala interna; parallax opcional. */
export function ImageReveal({
  image,
  className = '',
  parallax = 0,
  priority,
  from = 'bottom',
  showProv = true,
  children,
}: {
  image: ProductImage
  className?: string
  parallax?: number
  priority?: boolean
  from?: 'bottom' | 'left' | 'right'
  showProv?: boolean
  children?: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  useGsap(ref, ({ reduced, mobile }) => {
    if (reduced) return
    const el = ref.current!
    const img = el.querySelector('img')
    const start = { bottom: 'inset(100% 0% 0% 0%)', left: 'inset(0% 100% 0% 0%)', right: 'inset(0% 0% 0% 100%)' }[from]
    gsap.fromTo(
      el,
      { clipPath: start },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut', scrollTrigger: { trigger: el, start: 'top 86%', once: true } },
    )
    gsap.fromTo(img, { scale: 1.22 }, { scale: 1, duration: 1.9, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 86%', once: true } })
    if (parallax && !mobile) {
      gsap.fromTo(
        el.querySelector('.reveal__inner'),
        { yPercent: -parallax },
        { yPercent: parallax, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } },
      )
    }
  })
  return (
    <div ref={ref} className={`reveal ${className}`}>
      <div className="reveal__inner">
        <Img image={image} priority={priority} />
      </div>
      {showProv && image.provisional && <span className="prov">Imagen provisional</span>}
      {children}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Video: carga diferida, sin sonido, se pausa fuera de pantalla       */
/* ------------------------------------------------------------------ */
export function LazyVideo({ src, poster, label, className = '' }: { src: string; poster: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [load, setLoad] = useState(false)
  const [playing, setPlaying] = useState(false)
  const reduced = prefersReducedMotion()
  useEffect(() => {
    const v = ref.current
    if (!v) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true)
          if (!reduced) v.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
        } else {
          v.pause()
          setPlaying(false)
        }
      },
      { rootMargin: '120px 0px', threshold: 0.15 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [load, reduced])
  const toggle = () => {
    const v = ref.current
    if (!v) return
    if (v.paused) {
      setLoad(true)
      v.play().then(() => setPlaying(true)).catch(() => undefined)
    } else {
      v.pause()
      setPlaying(false)
    }
  }
  return (
    <div className={`lvideo ${className}`}>
      <video
        ref={ref}
        src={load ? asset(src) : undefined}
        poster={asset(poster)}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
      />
      <button type="button" className="lvideo__toggle" onClick={toggle} aria-label={playing ? 'Pausar video' : 'Reproducir video'}>
        <span aria-hidden="true">{playing ? 'Pausa' : 'Play'}</span>
      </button>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Acordeón accesible con altura fluida                                */
/* ------------------------------------------------------------------ */
export function Accordion({
  items,
  className = '',
  defaultOpen = -1,
}: {
  items: { title: ReactNode; content: ReactNode; pending?: boolean }[]
  className?: string
  defaultOpen?: number
}) {
  const [open, setOpen] = useState(defaultOpen)
  const id = useId()
  return (
    <div className={`acc ${className}`}>
      {items.map((it, i) => {
        const isOpen = open === i
        return (
          <div className={`acc__item ${isOpen ? 'is-open' : ''}`} key={i}>
            <h3 className="acc__h">
              <button
                type="button"
                className="acc__btn"
                aria-expanded={isOpen}
                aria-controls={`${id}-p${i}`}
                id={`${id}-b${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span>{it.title}</span>
                <Plus className="acc__icon" size={18} strokeWidth={1.2} aria-hidden="true" />
              </button>
            </h3>
            <div className="acc__panel" id={`${id}-p${i}`} role="region" aria-labelledby={`${id}-b${i}`}>
              <div className="acc__inner">
                <div className="acc__content">
                  {it.content}
                  {it.pending && <p className="pending-note">Dato a confirmar por MUJO antes de publicar.</p>}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Selector de color                                                   */
/* ------------------------------------------------------------------ */
export function ColorSelector({
  variants,
  value,
  onChange,
  label = 'Color',
  dark = false,
}: {
  variants: ProductVariant[]
  value: string
  onChange: (id: string) => void
  label?: string
  dark?: boolean
}) {
  const id = useId()
  const current = variants.find((v) => v.id === value)
  const onKey = (e: React.KeyboardEvent, i: number) => {
    let n = -1
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % variants.length
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + variants.length) % variants.length
    if (n >= 0) {
      e.preventDefault()
      onChange(variants[n].id)
      const el = document.getElementById(`${id}-${variants[n].id}`)
      el?.focus()
    }
  }
  return (
    <div className={`swatches ${dark ? 'swatches--dark' : ''}`}>
      <div className="swatches__head">
        <span className="swatches__label" id={`${id}-l`}>
          {label}
        </span>
        <span className="swatches__current" aria-live="polite">
          {current?.name}
        </span>
      </div>
      <div className="swatches__list" role="radiogroup" aria-labelledby={`${id}-l`}>
        {variants.map((v, i) => (
          <button
            key={v.id}
            id={`${id}-${v.id}`}
            type="button"
            role="radio"
            aria-checked={v.id === value}
            tabIndex={v.id === value ? 0 : -1}
            className={`swatch ${v.id === value ? 'is-active' : ''}`}
            style={{ '--sw': v.swatch } as CSSProperties}
            onClick={() => onChange(v.id)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <span className="swatch__dot" aria-hidden="true" />
            <span className="swatch__name">{v.name}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Marquesina vinculada al scroll (sin animación permanente)           */
/* ------------------------------------------------------------------ */
export function ScrollMarquee({ text, className = '' }: { text: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useGsap(ref, ({ reduced }) => {
    if (reduced) return
    gsap.fromTo(
      ref.current!.querySelector('.marquee__track'),
      { xPercent: 0 },
      { xPercent: -28, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 0.6 } },
    )
  })
  return (
    <div ref={ref} className={`marquee ${className}`} aria-hidden="true">
      <div className="marquee__track">
        {Array.from({ length: 4 }).map((_, i) => (
          <span key={i} className="marquee__item">
            {text}
          </span>
        ))}
      </div>
    </div>
  )
}
