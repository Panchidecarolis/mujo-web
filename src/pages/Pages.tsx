import { useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Hero } from '@/sections/home/Hero'
import { Philosophy, TwoRituals } from '@/sections/home/Intro'
import { SilkExperience } from '@/sections/home/SilkExperience'
import { SensoryScroll, SilkBenefits } from '@/sections/home/Silk'
import { SmudUniverse, UsageSequence } from '@/sections/home/SmudUniverse'
import { ContactBand, DailyRituals, EditorialCatalog } from '@/sections/home/Closing'
import { ProductCard } from '@/components/ProductCard'
import { Accordion, ButtonLink, ImageReveal, Img, RevealHeading, TextLink, WhatsAppCTA, useStaggerReveal } from '@/components/ui'
import { SilkCanvas } from '@/components/SilkCanvas'
import { Branch, Petal, Seal } from '@/components/Brand'
import { collections, products, silk, smud } from '@/data/products'
import { generalFaq } from '@/data/content'
import { useSeo } from '@/lib/seo'
import { Link } from '@/lib/router'
import { whatsappLink, GENERAL_MESSAGE } from '@/lib/whatsapp'
import { site } from '@/config/site'

/* ------------------------------------------------------------------ */
export function HomePage() {
  useSeo(null)
  return (
    <>
      <Hero />
      <Philosophy />
      <TwoRituals />
      <SilkExperience />
      <SensoryScroll />
      <SilkBenefits />
      <SmudUniverse />
      <EditorialCatalog />
      <DailyRituals />
      <ContactBand />
    </>
  )
}

/* ------------------------------------------------------------------ */
function PageHead({ kicker, title, intro, children }: { kicker: string; title: React.ReactNode[]; intro?: string; children?: React.ReactNode }) {
  return (
    <header className="phead wrap">
      <p className="phead__kicker">{kicker}</p>
      <RevealHeading as="h1" trigger={false} className="phead__title serif" lines={title} />
      {intro && <p className="lead phead__intro">{intro}</p>}
      {children}
    </header>
  )
}

/* ------------------------------------------------------------------ */
export function CatalogPage() {
  useSeo('Colecciones', 'Todos los productos MUJO: fundas de almohada de seda natural de 22 momme y SMUD, el borrador de vello de cristal.')
  const [filter, setFilter] = useState<'todos' | 'descanso' | 'cuidado'>('todos')
  const list = products.filter((p) => filter === 'todos' || p.collection === filter)
  const ref = useRef<HTMLElement>(null)
  useStaggerReveal(ref, '[data-reveal]', [filter])
  return (
    <div className="page page--catalog">
      <PageHead kicker="Colecciones" title={['Todos los', <em key="e">productos</em>]} intro="Una colección breve, pensada para dos momentos del día: el descanso y el cuidado personal.">
        <div className="filters" role="group" aria-label="Filtrar por ritual">
          {(
            [
              ['todos', 'Todos', products.length],
              ['descanso', 'Ritual de descanso', 1],
              ['cuidado', 'Ritual de cuidado', 1],
            ] as const
          ).map(([id, label, n]) => (
            <button key={id} type="button" className={`filter ${filter === id ? 'is-on' : ''}`} aria-pressed={filter === id} onClick={() => setFilter(id)}>
              {label} <sup>{n}</sup>
            </button>
          ))}
        </div>
      </PageHead>
      <section ref={ref} className="wrap catalog" aria-label="Productos">
        {list.map((p, i) => (
          <div key={p.id} className={`catalog__item catalog__item--${i % 2 ? 'b' : 'a'}`} data-reveal>
            <ProductCard product={p} size={i === 0 ? 'lg' : 'md'} />
          </div>
        ))}
        <aside className="catalog__soon" data-reveal>
          <Petal size={18} />
          <p className="serif">La colección crece despacio, con la misma intención.</p>
          <p className="muted">¿Buscás algo en particular? Escribinos y te contamos qué tenemos disponible.</p>
          <TextLink to="/contacto">Contacto</TextLink>
        </aside>
      </section>
      <section className="wrap catalog__cols">
        {collections.map((c) => (
          <Link key={c.id} to={c.route} className={`ccol ccol--${c.id}`} data-cursor="Explorar">
            <span className="ccol__kicker">{c.name}</span>
            <span className="ccol__name serif">{c.ritual}</span>
            <span className="ccol__intro muted">{c.intro}</span>
            <ArrowUpRight className="ccol__arrow" size={22} strokeWidth={1} aria-hidden="true" />
          </Link>
        ))}
      </section>
    </div>
  )
}

/* ------------------------------------------------------------------ */
export function RestCollectionPage() {
  useSeo('Ritual de descanso · MUJO Silk', collections[0].intro)
  const ref = useRef<HTMLElement>(null)
  useStaggerReveal(ref)
  return (
    <div className="page page--rest">
      <section className="coll-hero">
        <div className="coll-hero__canvas">
          <SilkCanvas base="#f1e4dd" shadow="#d6bdb3" light="#fffaf6" />
        </div>
        <div className="wrap coll-hero__grid">
          <div>
            <p className="phead__kicker">Ritual de descanso · MUJO Silk</p>
            <RevealHeading as="h1" trigger={false} className="phead__title serif" lines={['Descansá en seda.', <em key="e">Despertá diferente.</em>]} />
            <p className="lead">{collections[0].intro}</p>
            <div className="coll-hero__ctas">
              <ButtonLink to={silk.route}>Descubrir producto</ButtonLink>
              <WhatsAppCTA product={silk} source="coleccion" style="ghost">
                Consultar
              </WhatsAppCTA>
            </div>
          </div>
          <ImageReveal image={silk.gallery[0]} className="coll-hero__img" priority />
        </div>
      </section>

      <section ref={ref} className="wrap section variants-grid" aria-labelledby="vg-title">
        <div className="variants-grid__head">
          <h2 id="vg-title" className="serif">
            Cuatro colores, <em>una misma seda</em>
          </h2>
          <p className="muted">100 % seda natural · 22 momme · 51 × 76 cm</p>
        </div>
        <div className="variants-grid__list">
          {silk.variants.map((v, i) => (
            <Link
              key={v.id}
              to={silk.route}
              state={{ color: v.id }}
              className="vcard"
              style={{ '--amb': v.ambient, '--amb-ink': v.ambientInk } as CSSProperties}
              data-reveal
              data-delay={i * 0.08}
              data-cursor="Ver"
            >
              <div className="vcard__img">
                <Img image={v.images[0]} />
              </div>
              <span className="vcard__name serif">{v.name}</span>
              <span className="vcard__cta">
                Ver en detalle <ArrowUpRight size={14} strokeWidth={1.4} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <SensoryScroll />
      <SilkBenefits />
      <CollectionBridge to="cuidado" />
    </div>
  )
}

export function CareCollectionPage() {
  useSeo('Ritual de cuidado · SMUD', collections[1].intro)
  const ref = useRef<HTMLElement>(null)
  useStaggerReveal(ref)
  return (
    <div className="page page--care">
      <section className="coll-hero coll-hero--care">
        <div className="wrap coll-hero__grid">
          <div>
            <p className="phead__kicker">Ritual de cuidado · SMUD</p>
            <RevealHeading as="h1" trigger={false} className="phead__title serif" lines={['El cuidado', <em key="e">empieza en vos.</em>]} />
            <p className="lead">{collections[1].intro}</p>
            <div className="coll-hero__ctas">
              <ButtonLink to={smud.route}>Descubrir SMUD</ButtonLink>
              <WhatsAppCTA product={smud} source="coleccion" style="ghost">
                Me interesa
              </WhatsAppCTA>
            </div>
          </div>
          <ImageReveal image={smud.gallery[1]} className="coll-hero__img" priority />
        </div>
      </section>
      <section ref={ref} className="wrap section variants-grid variants-grid--care" aria-labelledby="vgc-title">
        <div className="variants-grid__head">
          <h2 id="vgc-title" className="serif">
            Tres colores, <em>un mismo gesto</em>
          </h2>
          <p className="muted">Colores observados en el material del cliente · a confirmar</p>
        </div>
        <div className="variants-grid__list variants-grid__list--3">
          {smud.variants.map((v, i) => (
            <Link
              key={v.id}
              to={smud.route}
              state={{ color: v.id }}
              className="vcard vcard--care"
              style={{ '--amb': v.ambient, '--amb-ink': v.ambientInk } as CSSProperties}
              data-reveal
              data-delay={i * 0.08}
              data-cursor="Ver"
            >
              <div className="vcard__img">
                <Img image={v.images[0]} className="vcard__a" />
                {v.hoverImage && <Img image={v.hoverImage} className="vcard__b" />}
              </div>
              <span className="vcard__name serif">{v.name}</span>
              <span className="vcard__cta">
                Ver en detalle <ArrowUpRight size={14} strokeWidth={1.4} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className="smu smu--page">
        <div className="wrap">
          <UsageSequence />
        </div>
      </section>
      <CollectionBridge to="descanso" />
    </div>
  )
}

function CollectionBridge({ to }: { to: 'descanso' | 'cuidado' }) {
  const c = collections.find((x) => x.id === to)!
  const p = to === 'descanso' ? silk : smud
  return (
    <section className={`bridge bridge--${to}`}>
      <Link to={c.route} className="wrap bridge__link" data-cursor="Explorar">
        <span className="bridge__kicker">El otro ritual</span>
        <span className="bridge__name serif">
          {c.ritual} <em>· {c.name}</em>
        </span>
        <span className="bridge__img">
          <Img image={p.variants[0].images[0]} />
        </span>
        <ArrowUpRight className="bridge__arrow" size={32} strokeWidth={0.8} aria-hidden="true" />
      </Link>
    </section>
  )
}

/* ------------------------------------------------------------------ */
export function EssencePage() {
  useSeo('Nuestra esencia', 'MUJO toma su nombre de Mujō (無常), la impermanencia. Una marca de rituales cotidianos de descanso y cuidado personal.')
  const ref = useRef<HTMLDivElement>(null)
  useStaggerReveal(ref)
  return (
    <div className="page page--essence">
      <div ref={ref}>
      <section className="ess-hero">
        <div className="wrap ess-hero__grid">
          <div className="ess-hero__kanji jp" aria-hidden="true">
            <span>無</span>
            <span>常</span>
          </div>
          <div>
            <p className="phead__kicker">Nuestra esencia</p>
            <RevealHeading as="h1" trigger={false} className="phead__title serif" lines={['La belleza de', <em key="e">habitar el presente.</em>]} />
            <p className="lead">
              Mujō (無常) es una palabra japonesa que nombra la impermanencia: la naturaleza cambiante de todas las cosas. De ahí viene nuestro nombre, y también nuestra manera de mirar lo cotidiano.
            </p>
          </div>
        </div>
      </section>

      <section className="wrap ess-chapters">
        {[
          {
            t: 'Lo que cambia',
            k: 'Impermanencia',
            p: 'Nada se repite exactamente igual. Ni la luz de la mañana ni el cansancio de la noche. Aceptarlo es una invitación a prestar atención y a disfrutar los pequeños momentos mientras suceden.',
          },
          {
            t: 'Lo que repetimos',
            k: 'Ritual',
            p: 'Un ritual es un gesto simple hecho con intención. Apoyar la cabeza sobre seda, cuidar la piel con calma: actos breves que, repetidos, ordenan el día.',
          },
          {
            t: 'Lo que elegimos',
            k: 'Esencia',
            p: 'Preferimos pocas cosas, bien elegidas. Materiales que se sienten, formas simples, colores que descansan la mirada.',
          },
        ].map((c, i) => (
          <article key={c.t} className={`ess-ch ess-ch--${i}`} data-reveal>
            <p className="ess-ch__k">{c.k}</p>
            <h2 className="serif">{c.t}</h2>
            <p className="muted">{c.p}</p>
          </article>
        ))}
        <Branch className="ess-branch" />
      </section>

      <section className="ess-split">
        <ImageReveal image={silk.variants[1].images[1]} className="ess-split__img" parallax={8} />
        <div className="ess-split__text wrap" data-reveal>
          <h2 className="serif">
            Dos rituales. <em>Una misma esencia.</em>
          </h2>
          <p className="muted">
            El ritual de descanso, con fundas de seda natural. El ritual de cuidado, con SMUD. Dos líneas distintas que comparten una búsqueda: suavidad, confort y tiempo para vos.
          </p>
          <p className="muted">
            Nos inspira la sensibilidad japonesa por el espacio vacío, los materiales y lo simple. Es una inspiración cultural, no un origen: MUJO no es una marca japonesa.
          </p>
          <div className="ess-claim">
            <Seal size={30} />
            <span className="caps">{site.claim}</span>
          </div>
        </div>
      </section>
      </div>
      <ContactBand />
    </div>
  )
}

/* ------------------------------------------------------------------ */
const topics = [
  { id: 'general', label: 'Consulta general', message: GENERAL_MESSAGE },
  {
    id: 'seda',
    label: 'Fundas de seda',
    message: 'Hola, MUJO. Me interesa la funda de almohada de seda natural de 22 momme. Quisiera consultar precio, colores y disponibilidad.',
  },
  {
    id: 'smud',
    label: 'SMUD',
    message: 'Hola, MUJO. Me interesa el borrador de vello SMUD. Quisiera conocer más sobre el producto, su precio y disponibilidad.',
  },
  {
    id: 'regalo',
    label: 'Para regalar',
    message: 'Hola, MUJO. Estoy buscando un regalo y me gustaría que me asesoren sobre sus productos.',
  },
]

export function ContactPage() {
  useSeo('Contacto', 'Escribinos por WhatsApp para consultar precio y disponibilidad de los productos MUJO.')
  const [topic, setTopic] = useState(topics[0])
  return (
    <div className="page page--contact">
      <section className="contact">
        <div className="contact__canvas">
          <SilkCanvas base="#efe6dc" shadow="#d4c3b4" light="#fffaf4" depth={0.8} />
        </div>
        <div className="wrap contact__grid">
          <div>
            <p className="phead__kicker">Contacto</p>
            <RevealHeading as="h1" trigger={false} className="phead__title serif" lines={['Encontrá tu', <em key="e">próximo ritual.</em>]} />
            <p className="lead">Atendemos cada consulta de manera personal por WhatsApp. Contanos qué buscás y te respondemos con precio, disponibilidad y formas de envío.</p>
          </div>
          <div className="contact__card">
            <p className="contact__h">¿Sobre qué querés consultar?</p>
            <div className="contact__topics" role="radiogroup" aria-label="Tema de la consulta">
              {topics.map((t) => (
                <button key={t.id} type="button" role="radio" aria-checked={topic.id === t.id} className={`filter ${topic.id === t.id ? 'is-on' : ''}`} onClick={() => setTopic(t)}>
                  {t.label}
                </button>
              ))}
            </div>
            <p className="contact__preview">
              <span>Mensaje</span>«{topic.message}»
            </p>
            <WhatsAppCTA source="contacto" message={topic.message}>
              Escribinos por WhatsApp
            </WhatsAppCTA>
            <dl className="contact__data">
              <div>
                <dt>WhatsApp</dt>
                <dd>
                  <a href={whatsappLink({ source: 'contacto' })} target="_blank" rel="noopener noreferrer" className="ulink">
                    {site.whatsapp.display}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Atención</dt>
                <dd>Personalizada, por mensaje.</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </div>
  )
}

/* ------------------------------------------------------------------ */
export function FaqPage() {
  useSeo('Preguntas frecuentes', 'Respuestas sobre las fundas de seda MUJO, SMUD, consultas y envíos.')
  const groups = [
    { title: 'Sobre MUJO', items: generalFaq },
    { title: 'Funda de seda', items: silk.faq },
    { title: 'SMUD', items: smud.faq },
  ]
  return (
    <div className="page page--faq">
      <PageHead kicker="Ayuda" title={['Preguntas', <em key="e">frecuentes</em>]} intro="Si no encontrás lo que buscás, escribinos: respondemos personalmente." />
      <div className="wrap faq">
        {groups.map((g) => (
          <section key={g.title} className="faq__group" aria-label={g.title}>
            <h2 className="faq__h serif">{g.title}</h2>
            <Accordion items={g.items.map((f) => ({ title: f.q, content: <p>{f.a}</p>, pending: f.pending }))} />
          </section>
        ))}
        <aside className="faq__cta">
          <p className="serif">¿Otra consulta?</p>
          <WhatsAppCTA source="faq">Escribinos</WhatsAppCTA>
        </aside>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
export function NotFoundPage() {
  useSeo('Página no encontrada')
  return (
    <div className="page page--404">
      <div className="wrap nf">
        <p className="jp nf__k" aria-hidden="true">無常</p>
        <h1 className="serif">Todo cambia. Esta página, también.</h1>
        <p className="muted">La dirección que buscás ya no existe o nunca existió.</p>
        <ButtonLink to="/">Volver al inicio</ButtonLink>
      </div>
    </div>
  )
}
