import { useCallback, useEffect, useRef, useState } from 'react'
import type { MouseEvent as RMouseEvent } from 'react'
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react'
import type { ProductImage } from '@/data/types'
import { Img } from './ui'
import { gsap, prefersReducedMotion } from '@/lib/motion'

/**
 * Galería de ficha: composición editorial en desktop, carrusel táctil con swipe en mobile,
 * lightbox con navegación por teclado y zoom.
 */
export function ProductGallery({ images, label }: { images: ProductImage[]; label: string }) {
  const [lb, setLb] = useState<number | null>(null)
  const [idx, setIdx] = useState(0)
  const track = useRef<HTMLDivElement>(null)
  const root = useRef<HTMLDivElement>(null)
  const key = images.map((i) => i.src).join('|')

  // Reinicia y anima la entrada cuando cambia la variante.
  useEffect(() => {
    setIdx(0)
    track.current?.scrollTo({ left: 0 })
    if (!root.current || prefersReducedMotion()) return
    gsap.fromTo(
      root.current.querySelectorAll('.pg__item'),
      { clipPath: 'inset(0% 0% 100% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'expo.inOut', stagger: 0.07 },
    )
  }, [key])

  const onScroll = () => {
    const t = track.current
    if (!t) return
    setIdx(Math.round(t.scrollLeft / t.clientWidth))
  }
  const go = (i: number) => {
    const t = track.current
    if (!t) return
    t.scrollTo({ left: i * t.clientWidth, behavior: 'smooth' })
  }

  return (
    <div className="pg" ref={root} aria-label={`Galería: ${label}`} role="region">
      <div className="pg__track" ref={track} onScroll={onScroll}>
        {images.map((im, i) => (
          <figure key={im.src + i} className={`pg__item ${i === 0 ? 'pg__item--hero' : ''}`}>
            <button type="button" className="pg__open" onClick={() => setLb(i)} data-cursor="Ampliar" aria-label={`Ampliar imagen ${i + 1} de ${images.length}: ${im.alt}`}>
              <Img image={im} priority={i === 0} sizes="(max-width: 767px) 100vw, 55vw" />
            </button>
            {im.caption && <figcaption>{im.caption}</figcaption>}
            {im.provisional && <span className="prov">{im.source === 'generativo' ? 'Textura generativa' : 'Imagen provisional'}</span>}
          </figure>
        ))}
      </div>
      {images.length > 1 && (
        <div className="pg__dots">
          <span className="pg__count">
            {idx + 1} / {images.length}
          </span>
          {images.map((_, i) => (
            <button key={i} type="button" className={i === idx ? 'is-on' : ''} onClick={() => go(i)} aria-label={`Ir a la imagen ${i + 1}`} />
          ))}
        </div>
      )}
      {lb !== null && <Lightbox images={images} start={lb} onClose={() => setLb(null)} />}
    </div>
  )
}

function Lightbox({ images, start, onClose }: { images: ProductImage[]; start: number; onClose: () => void }) {
  const [i, setI] = useState(start)
  const [zoom, setZoom] = useState(false)
  const [origin, setOrigin] = useState('50% 50%')
  const dlg = useRef<HTMLDivElement>(null)
  const prevFocus = useRef<Element | null>(null)

  const prev = useCallback(() => {
    setZoom(false)
    setI((x) => (x - 1 + images.length) % images.length)
  }, [images.length])
  const next = useCallback(() => {
    setZoom(false)
    setI((x) => (x + 1) % images.length)
  }, [images.length])

  useEffect(() => {
    prevFocus.current = document.activeElement
    document.documentElement.style.overflow = 'hidden'
    dlg.current?.querySelector<HTMLElement>('.lb__close')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'Tab' && dlg.current) {
        const f = dlg.current.querySelectorAll<HTMLElement>('button')
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
      ;(prevFocus.current as HTMLElement | null)?.focus?.()
    }
  }, [onClose, next, prev])

  // swipe táctil
  const touch = useRef<number | null>(null)
  const onPointerMove = (e: RMouseEvent<HTMLDivElement>) => {
    if (!zoom) return
    const r = e.currentTarget.getBoundingClientRect()
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`)
  }
  const im = images[i]
  return (
    <div className="lb" ref={dlg} role="dialog" aria-modal="true" aria-label="Galería ampliada">
      <div className="lb__bar">
        <span className="lb__count">
          {i + 1} / {images.length}
        </span>
        <span className="lb__cap">{im.caption ?? im.alt}</span>
        <button type="button" className="lb__btn" onClick={() => setZoom((z) => !z)} aria-pressed={zoom}>
          {zoom ? <ZoomOut size={18} strokeWidth={1.3} /> : <ZoomIn size={18} strokeWidth={1.3} />}
          <span className="visually-hidden">{zoom ? 'Alejar' : 'Acercar'}</span>
        </button>
        <button type="button" className="lb__btn lb__close" onClick={onClose}>
          <X size={20} strokeWidth={1.3} />
          <span className="visually-hidden">Cerrar galería</span>
        </button>
      </div>
      <div
        className={`lb__stage ${zoom ? 'is-zoom' : ''}`}
        onMouseMove={onPointerMove}
        onClick={(e) => {
          onPointerMove(e)
          setZoom((z) => !z)
        }}
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touch.current === null || zoom) return
          const dx = e.changedTouches[0].clientX - touch.current
          if (Math.abs(dx) > 40) (dx < 0 ? next : prev)()
          touch.current = null
        }}
      >
        <img
          key={im.src}
          src={`${import.meta.env.BASE_URL}${im.src}`}
          alt={im.alt}
          width={im.width}
          height={im.height}
          style={{ transformOrigin: origin }}
          draggable={false}
        />
      </div>
      {images.length > 1 && (
        <>
          <button type="button" className="lb__nav lb__nav--prev" onClick={prev}>
            <ChevronLeft size={26} strokeWidth={1} />
            <span className="visually-hidden">Imagen anterior</span>
          </button>
          <button type="button" className="lb__nav lb__nav--next" onClick={next}>
            <ChevronRight size={26} strokeWidth={1} />
            <span className="visually-hidden">Imagen siguiente</span>
          </button>
        </>
      )}
    </div>
  )
}
