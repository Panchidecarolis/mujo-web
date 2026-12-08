import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ArrowUpRight, MessageCircle, X } from 'lucide-react'
import { Link, useRouter, useSection } from '@/lib/router'
import { gsap, prefersReducedMotion, isTouch } from '@/lib/motion'
import { site } from '@/config/site'
import { whatsappLink } from '@/lib/whatsapp'
import { silk, smud } from '@/data/products'
import { Logo, Petal, Seal } from './Brand'
import { Img } from './ui'

/* ------------------------------------------------------------------ */
/* Header: transparente sobre el hero, se oculta al bajar               */
/* ------------------------------------------------------------------ */
export function Header() {
  const { path } = useRouter()
  const go = useSection()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [mega, setMega] = useState(false)
  const [menu, setMenu] = useState(false)
  const lastY = useRef(0)
  const closeTimer = useRef<number>(0)
  const hoverAt = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      setHidden(y > 320 && y > lastY.current + 4)
      if (y < lastY.current - 4 || y < 320) setHidden(false)
      lastY.current = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMega(false)
    setMenu(false)
  }, [path])

  useEffect(() => {
    if (!mega) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMega(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mega])

  const openMega = () => {
    window.clearTimeout(closeTimer.current)
    hoverAt.current = Date.now()
    setMega(true)
  }
  const closeMega = () => {
    closeTimer.current = window.setTimeout(() => setMega(false), 160)
  }

  const overHero = path === '/' && !scrolled
  return (
    <>
      <header
        className={`hdr ${scrolled ? 'is-scrolled' : ''} ${hidden && !mega ? 'is-hidden' : ''} ${overHero ? 'is-top' : 'is-solid'} ${mega ? 'is-mega' : ''}`}
      >
        <div className="hdr__bar">
          <Link to="/" className="hdr__logo" aria-label="MUJO, ir al inicio">
            <Logo />
          </Link>
          <nav className="hdr__nav" aria-label="Principal">
            <ul>
              <li onPointerEnter={openMega} onPointerLeave={closeMega}>
                <button
                  type="button"
                  className="nlink"
                  aria-expanded={mega}
                  aria-controls="mega"
                  onClick={() => setMega((m) => (Date.now() - hoverAt.current < 600 ? true : !m))}
                >
                  Productos
                </button>
              </li>
              <li>
                <button type="button" className="nlink" onClick={() => go('esencia')}>
                  Nuestra esencia
                </button>
              </li>
              <li>
                <button type="button" className="nlink" onClick={() => go('contacto')}>
                  Contacto
                </button>
              </li>
            </ul>
          </nav>
          <a
            className="hdr__wa"
            href={whatsappLink({ source: 'menu' })}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="hdr__wa-dot" aria-hidden="true" />
            Consultar
          </a>
          <button
            type="button"
            className="hdr__burger"
            aria-expanded={menu}
            aria-controls="mmenu"
            onClick={() => setMenu(true)}
          >
            <span className="visually-hidden">Abrir menú</span>
            <span className="hdr__burger-lines" aria-hidden="true" />
          </button>
        </div>
        <MegaMenu open={mega} onEnter={openMega} onLeave={closeMega} />
      </header>
      <MobileMenu open={menu} onClose={() => setMenu(false)} />
    </>
  )
}

function MegaMenu({ open, onEnter, onLeave }: { open: boolean; onEnter: () => void; onLeave: () => void }) {
  return (
    <div id="mega" className={`mega2 ${open ? 'is-open' : ''}`} onPointerEnter={onEnter} onPointerLeave={onLeave} inert={!open}>
      <div className="mega2__inner">
        {[silk, smud].map((p) => {
          const im = p.variants.find((v) => v.id === p.defaultVariant)!.images[0]
          return (
            <Link key={p.id} to={p.route} className={`mega2__card mega2__card--${p.collection}`}>
              <span className="mega2__img">
                <Img image={im} sizes="200px" className={im.blend ? 'is-blend' : ''} />
              </span>
              <span className="mega2__txt">
                <span className="mega2__line">{p.line}</span>
                <span className="mega2__name">{p.brand === 'MUJO' ? 'Funda de seda natural' : 'Borrador de vello'}</span>
                <span className="mega2__sum">{p.summary}</span>
              </span>
              <ArrowUpRight className="mega2__arrow" size={16} strokeWidth={1.3} aria-hidden="true" />
            </Link>
          )
        })}
      </div>
    </div>
  )
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const go = useSection()
  useEffect(() => {
    const el = ref.current
    if (!el) return
    document.documentElement.style.overflow = open ? 'hidden' : ''
    if (open) {
      el.querySelector<HTMLElement>('.mmenu__close')?.focus()
      if (!prefersReducedMotion()) {
        gsap.fromTo(
          el.querySelectorAll('[data-m]'),
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.9, ease: 'expo.out', stagger: 0.05, delay: 0.15 },
        )
      }
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
    }
  }, [open, onClose])

  return (
    <div
      ref={ref}
      id="mmenu"
      className={`mmenu ${open ? 'is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Menú"
      inert={!open}
    >
      <div className="mmenu__top">
        <Logo />
        <button type="button" className="mmenu__close" onClick={onClose}>
          <X size={22} strokeWidth={1.2} aria-hidden="true" />
          <span className="visually-hidden">Cerrar menú</span>
        </button>
      </div>
      <nav className="mmenu__nav" aria-label="Menú móvil">
        <p className="mmenu__k" data-m>
          Productos
        </p>
        <ul className="mmenu__prods">
          {[silk, smud].map((p) => {
            const im = p.variants.find((v) => v.id === p.defaultVariant)!.images[0]
            return (
              <li key={p.id} data-m>
                <Link to={p.route} onClick={onClose} className="mmenu__prod">
                  <span className="mmenu__thumb">
                    <Img image={im} sizes="96px" className={im.blend ? 'is-blend' : ''} />
                  </span>
                  <span>
                    <small>{p.line}</small>
                    {p.brand === 'MUJO' ? 'Funda de seda natural' : 'Borrador de vello'}
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
        <ul className="mmenu__links">
          <li data-m>
            <button type="button" onClick={() => { onClose(); go('esencia') }}>
              Nuestra esencia
            </button>
          </li>
          <li data-m>
            <button type="button" onClick={() => { onClose(); go('contacto') }}>
              Contacto
            </button>
          </li>
        </ul>
      </nav>
      <div className="mmenu__foot" data-m>
        <a className="btn btn--solid btn--wa" href={whatsappLink({ source: 'menu-mobile' })} target="_blank" rel="noopener noreferrer">
          <span className="btn__label">
            <span className="btn__text">Consultar por WhatsApp</span>
          </span>
          <span className="btn__icon" aria-hidden="true">
            <ArrowUpRight size={16} strokeWidth={1.4} />
            <ArrowUpRight size={16} strokeWidth={1.4} />
          </span>
        </a>
        <p className="mmenu__claim">
          <Seal size={18} /> {site.claim}
        </p>
      </div>
      <Petal className="mmenu__petal" size={40} />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Footer editorial                                                    */
/* ------------------------------------------------------------------ */
export function Footer() {
  const year = new Date().getFullYear()
  const go = useSection()
  return (
    <footer className="ftr2">
      <div className="wrap ftr2__grid">
        <div className="ftr2__brand">
          <Logo />
          <p className="ftr2__claim">{site.claim}</p>
        </div>
        <nav className="ftr2__col" aria-label="Productos">
          <p className="ftr2__h">Productos</p>
          <Link to={silk.route} className="ulink">Funda de seda natural</Link>
          <Link to={smud.route} className="ulink">SMUD · Borrador de vello</Link>
        </nav>
        <nav className="ftr2__col" aria-label="MUJO">
          <p className="ftr2__h">MUJO</p>
          <button type="button" className="ulink" onClick={() => go('esencia')}>Nuestra esencia</button>
          <button type="button" className="ulink" onClick={() => go('contacto')}>Contacto</button>
        </nav>
        <div className="ftr2__col">
          <p className="ftr2__h">WhatsApp</p>
          <a className="ulink" href={whatsappLink({ source: 'footer' })} target="_blank" rel="noopener noreferrer">
            {site.whatsapp.display}
          </a>
        </div>
      </div>
      <div className="wrap ftr2__legal">
        <p>© {year} MUJO</p>
        <p>Distribuidores oficiales de SMUD.</p>
        <p lang="ja">無常</p>
      </div>
    </footer>
  )
}

/* ------------------------------------------------------------------ */
/* Botón flotante de contacto                                          */
/* ------------------------------------------------------------------ */
export function FloatingContact() {
  const { path } = useRouter()
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.5)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [path])
  const onProduct = path.startsWith('/productos/')
  return (
    <a
      className={`fab ${show ? 'is-on' : ''} ${onProduct ? 'fab--product' : ''}`}
      href={whatsappLink({ source: 'flotante' })}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp (abre en una pestaña nueva)"
      tabIndex={show ? 0 : -1}
    >
      <svg className="fab__ring" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <path id="fabc" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
        </defs>
        <text>
          <textPath href="#fabc" textLength="236" lengthAdjust="spacing">Escribinos · WhatsApp · Escribinos · WhatsApp ·</textPath>
        </text>
      </svg>
      <span className="fab__core" aria-hidden="true">
        <MessageCircle size={20} strokeWidth={1.3} />
      </span>
      <span className="fab__label" aria-hidden="true">
        Escribinos
      </span>
    </a>
  )
}

/* ------------------------------------------------------------------ */
/* Cursor contextual (sólo puntero fino)                               */
/* ------------------------------------------------------------------ */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState('')
  useEffect(() => {
    const el = ref.current
    if (!el || isTouch() || prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches) return
    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' })
    const move = (e: PointerEvent) => {
      xTo(e.clientX)
      yTo(e.clientY)
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]')
      setLabel(t ? t.dataset.cursor ?? '' : '')
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])
  return (
    <div ref={ref} className={`cursor ${label ? 'is-on' : ''}`} aria-hidden="true">
      <span>{label}</span>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Transición entre páginas                                            */
/* ------------------------------------------------------------------ */
export function PageTransition({ children }: { children: ReactNode }) {
  const { leaving, path } = useRouter()
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (prefersReducedMotion() || !ref.current) return
    gsap.fromTo(ref.current, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', clearProps: 'transform' })
  }, [path])
  return (
    <>
      <div className={`curtain ${leaving ? 'is-in' : ''}`} aria-hidden="true">
        <Seal size={30} />
      </div>
      <div ref={ref} key={path}>
        {children}
      </div>
    </>
  )
}
