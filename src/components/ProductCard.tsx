import { useRef, useState } from 'react'
import type { CSSProperties, PointerEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { Product } from '@/data/types'
import { getVariant } from '@/data/products'
import { Link } from '@/lib/router'
import { Img } from './ui'

/**
 * Tarjeta de producto de la home.
 * - Las fotos de todas las variantes viven apiladas sobre el mismo lienzo: cambiar de color
 *   es un crossfade, sin saltos de layout ni de escala.
 * - Al pasar el cursor, una máscara circular que sigue al puntero revela la foto de uso.
 */
export function ProductCard({ product, secondary, className = '' }: { product: Product; secondary: Product['gallery'][number]; className?: string }) {
  const [vid, setVid] = useState(product.defaultVariant)
  const v = getVariant(product, vid)
  const stage = useRef<HTMLAnchorElement>(null)

  const onMove = (e: PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== 'mouse' || !stage.current) return
    const r = stage.current.getBoundingClientRect()
    stage.current.style.setProperty('--x', `${((e.clientX - r.left) / r.width) * 100}%`)
    stage.current.style.setProperty('--y', `${((e.clientY - r.top) / r.height) * 100}%`)
  }

  return (
    <article className={`pc pc--${product.collection} ${className}`}>
      <Link
        ref={stage}
        to={product.route}
        state={{ color: v.id }}
        className="pc__stage"
        onPointerMove={onMove}
        data-cursor="Ver producto"
        aria-label={`${product.name}, color ${v.name}. Ver producto`}
      >
        {product.variants.map((x) => (
          <span key={x.id} className={`pc__shot ${x.id === vid ? 'is-on' : ''}`} aria-hidden={x.id !== vid}>
            <Img image={x.images[0]} sizes="(max-width: 767px) 92vw, 46vw" className={x.images[0].blend ? 'is-blend' : ''} />
          </span>
        ))}
        <span className="pc__reveal" aria-hidden="true">
          <Img image={secondary} sizes="46vw" />
        </span>
      </Link>

      <div className="pc__body">
        <div className="pc__text">
          <p className="pc__line">{product.line}</p>
          <h3 className="pc__name">
            <Link to={product.route} state={{ color: v.id }}>
              {product.shortName === 'SMUD' ? 'Borrador de vello' : 'Funda de seda natural'}
            </Link>
          </h3>
          <p className="pc__sum">{product.summary}</p>
        </div>
        <div className="pc__pick">
          <ul className="pc__sw" aria-label={`Colores de ${product.shortName}`}>
            {product.variants.map((x) => (
              <li key={x.id}>
                <button
                  type="button"
                  className={`pc__dot ${x.id === vid ? 'is-on' : ''}`}
                  style={{ '--sw': x.swatch } as CSSProperties}
                  onClick={() => setVid(x.id)}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setVid(x.id)}
                  aria-label={`Ver color ${x.name}`}
                  aria-pressed={x.id === vid}
                />
              </li>
            ))}
          </ul>
          <span className="pc__vname" aria-live="polite">
            {v.name}
          </span>
        </div>
        <Link to={product.route} state={{ color: v.id }} className="pc__go">
          <span>Ver producto</span>
          <ArrowUpRight size={15} strokeWidth={1.4} aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
