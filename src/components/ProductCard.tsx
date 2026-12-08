import { useState } from 'react'
import type { CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { Product } from '@/data/types'
import { getVariant } from '@/data/products'
import { Link } from '@/lib/router'
import { whatsappLink } from '@/lib/whatsapp'
import type { InquirySource } from '@/lib/whatsapp'
import { Img } from './ui'

/**
 * Tarjeta editorial de producto: imagen principal, imagen secundaria al hover (máscara),
 * muestras de color que cambian la imagen, especificación breve y dos CTA.
 */
export function ProductCard({
  product,
  size = 'lg',
  source = 'catalogo',
  className = '',
}: {
  product: Product
  size?: 'lg' | 'md'
  source?: InquirySource
  className?: string
}) {
  const [vid, setVid] = useState(product.defaultVariant)
  const v = getVariant(product, vid)
  const main = v.images[0]
  const secondary = product.brand === 'MUJO' ? product.gallery[0] : (v.hoverImage ?? product.gallery[0])
  return (
    <article className={`pcard pcard--${size} pcard--${product.collection} ${className}`}>
      <Link to={product.route} state={{ color: v.id }} className="pcard__media" data-cursor="Descubrir" aria-label={`${product.name}, ver ficha`}>
        <div className="pcard__img pcard__img--main" key={main.src}>
          <Img image={main} sizes="(max-width: 767px) 100vw, 50vw" />
        </div>
        <div className="pcard__img pcard__img--alt">
          <Img image={secondary} />
        </div>
        <span className="pcard__tag">{product.category}</span>
        <span className="prov">Imagen provisional</span>
      </Link>
      <div className="pcard__body">
        <div className="pcard__row">
          <h3 className="pcard__name serif">
            <Link to={product.route} state={{ color: v.id }}>
              {product.name}
            </Link>
          </h3>
          <ul className="pcard__sw" aria-label="Colores disponibles">
            {product.variants.map((x) => (
              <li key={x.id}>
                <button
                  type="button"
                  className={`pcard__dot ${x.id === vid ? 'is-active' : ''}`}
                  style={{ '--sw': x.swatch } as CSSProperties}
                  onClick={() => setVid(x.id)}
                  onPointerEnter={() => setVid(x.id)}
                  aria-label={`Ver color ${x.name}`}
                  aria-pressed={x.id === vid}
                />
              </li>
            ))}
          </ul>
        </div>
        <p className="pcard__desc">{product.description}</p>
        <p className="pcard__specs">
          {product.specs
            .filter((s) => !s.pending)
            .slice(0, 3)
            .map((s) => s.value)
            .join(' · ')}
        </p>
        <div className="pcard__ctas">
          <Link to={product.route} state={{ color: v.id }} className="tlink">
            <span>Descubrir producto</span>
            <ArrowUpRight size={15} strokeWidth={1.4} aria-hidden="true" />
          </Link>
          <a className="tlink tlink--muted" href={whatsappLink({ product, variant: v, source })} target="_blank" rel="noopener noreferrer">
            <span>Consultar · {v.name}</span>
            <ArrowUpRight size={15} strokeWidth={1.4} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  )
}
