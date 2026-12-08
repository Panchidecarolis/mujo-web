import { useCallback, useEffect, useRef, useState } from 'react'
import type { MouseEvent as RMouseEvent } from 'react'
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react'
import type { ProductImage, ProductVariant } from '@/data/types'
import { Img } from './ui'
import { asset } from '@/lib/asset'

/**
 * Galería de ficha.
 * - Escenario fijo (mismo lienzo para todas las fotos): las variantes se apilan y cambian
 *   con crossfade, sin saltos de escala ni de layout.
 * - Miniaturas debajo; en mobile, swipe sobre el escenario.
 * - Click en el escenario: lightbox con zoom.
 */
export function ProductGallery({
  variants,
  active,
  extras,
  label,
}: {
  variants: ProductVariant[]
  active: string
  extras: ProductImage[]
  label: string
}) {
  const [view, setView] = useState(0)
  const [lb, setLb] = useState<number | null>(null)
  const current = variants.find((v) => v.id === active) ?? variants[0]
  const all = [current.images[0], ...extras]

  useEffect(() => setView(0), [active])

  const touch = useRef<number | null>(null)
  const step = (d: number) => setView((x) => (x + d + all.length) % all.length)

  return (
    <div className="pg2" role="region" aria-label={`Galería: ${label}`}>
      <div
        className="pg2__stage"
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touch.current === null) return
          const dx = e.changedTouches[0].clientX - touch.current
          if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1)
          touch.current = null
        }}
      >
        <button type="button" className="pg2__open" onClick={() => setLb(view)} data-cursor="Ampliar" aria-label={`Ampliar: ${all[view].alt}`}>
          {variants.map((v) => (
            <span key={v.id} className={`pg2__layer ${v.id === active && view === 0 ? 'is-on' : ''}`} aria-hidden={!(v.id === active && view === 0)}>
              <Img image={v.images[0]} priority={v.id === active} sizes="(max-width: 767px) 100vw, 56vw" className={v.images[0].blend ? 'is-blend' : ''} />
            </span>
          ))}
          {extras.map((im, i) => (
            <span key={im.src + i} className={`pg2__layer ${view === i + 1 ? 'is-on' : ''} ${im.cutout || im.blend ? '' : 'pg2__layer--photo'}`} aria-hidden={view !== i + 1}>
              <Img image={im} sizes="(max-width: 767px) 100vw, 56vw" className={im.blend ? 'is-blend' : ''} />
            </span>
          ))}
        </button>
        {all.length > 1 && (
          <div className="pg2__dots" aria-hidden="true">
            {all.map((_, i) => (
              <span key={i} className={i === view ? 'is-on' : ''} />
            ))}
          </div>
        )}
      </div>
      {all.length > 1 && (
        <div className="pg2__thumbs" role="tablist" aria-label="Fotos">
          {all.map((im, i) => (
            <button
              key={im.src + i}
              type="button"
              role="tab"
              aria-selected={i === view}
              className={`pg2__thumb ${i === view ? 'is-on' : ''}`}
              onClick={() => setView(i)}
              aria-label={`Ver foto ${i + 1}: ${im.alt}`}
            >
              <Img image={im} sizes="96px" className={im.blend ? 'is-blend' : ''} />
            </button>
          ))}
        </div>
      )}
      {lb !== null && <Lightbox images={all} start={lb} onClose={() => setLb(null)} />}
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
          src={asset(im.src)}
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
