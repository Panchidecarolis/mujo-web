import { useRef } from 'react'
import { SilkCanvas } from '@/components/SilkCanvas'
import { Petal, Seal } from '@/components/Brand'
import { ButtonLink, Img, WhatsAppCTA } from '@/components/ui'
import { gsap, useGsap } from '@/lib/motion'
import { silk } from '@/data/products'

/**
 * Sección 01 — Hero.
 * Composición asimétrica: tipografía editorial a gran escala sobre una superficie de seda viva,
 * con el producto revelado por una máscara que imita el desplazamiento de una tela.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null)

  useGsap(ref, ({ reduced, mobile }) => {
    const root = ref.current!
    if (reduced) return
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.1 })
    tl.from(root.querySelectorAll('.hero__title .line-mask > span'), { yPercent: 112, duration: 1.5, stagger: 0.11 })
      .fromTo(
        root.querySelector('.hero__frame'),
        { clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)' },
        {
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          duration: 1.7,
          ease: 'expo.inOut',
        },
        0.15,
      )
      .from(root.querySelector('.hero__frame img'), { scale: 1.3, duration: 2.2 }, 0.3)
      .from(root.querySelectorAll('[data-hero-fade]'), { y: 24, autoAlpha: 0, duration: 1.2, stagger: 0.08 }, 0.8)
      .from(root.querySelector('.hero__canvas'), { autoAlpha: 0, duration: 2, ease: 'power2.out' }, 0)

    // Un único pétalo que cruza la composición al terminar la entrada.
    const petal = root.querySelector('.hero__petal')
    if (petal && !mobile) {
      tl.fromTo(
        petal,
        { x: 0, y: 0, rotate: -20, autoAlpha: 0 },
        {
          keyframes: [
            { autoAlpha: 1, duration: 0.4 },
            { x: -260, y: 220, rotate: 70, duration: 3.6, ease: 'sine.inOut' },
            { x: -340, y: 380, rotate: 120, autoAlpha: 0, duration: 1.6, ease: 'sine.in' },
          ],
        },
        1.4,
      )
    }

    if (!mobile) {
      gsap.to(root.querySelector('.hero__frame-inner'), {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to(root.querySelector('.hero__title'), {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
      })
    }
  })

  return (
    <section ref={ref} className="hero" aria-labelledby="hero-title">
      <div className="hero__canvas">
        <SilkCanvas base="#f3e9e2" shadow="#dcc6bd" light="#fffbf7" depth={0.9} />
      </div>
      <div className="hero__grid wrap">
        <h1 id="hero-title" className="hero__title serif">
          <span className="line-mask">
            <span>La suavidad</span>
          </span>
          <span className="line-mask">
            <span className="hero__indent">
              de lo <em>cotidiano</em>.
            </span>
          </span>
        </h1>

        <div className="hero__frame" data-cursor="Descubrir">
          <div className="hero__frame-inner">
            <Img image={silk.gallery[0]} priority sizes="(max-width: 767px) 100vw, 46vw" />
          </div>
          <span className="prov">Imagen provisional</span>
        </div>

        <div className="hero__aside" data-hero-fade>
          <p className="hero__lead">
            Rituales de bienestar para transformar lo cotidiano. Seda natural para el descanso, cuidado consciente para la piel.
          </p>
          <div className="hero__ctas">
            <ButtonLink to="/colecciones">Descubrí MUJO</ButtonLink>
            <WhatsAppCTA source="hero" style="ghost">
              Escribinos
            </WhatsAppCTA>
          </div>
        </div>

        <div className="hero__vertical" data-hero-fade aria-hidden="true">
          <span className="jp">無常</span>
          <Seal size={22} />
        </div>

        <div className="hero__meta" data-hero-fade>
          <span>Dos rituales.</span>
          <span>Una misma esencia.</span>
        </div>

        <div className="hero__scroll" data-hero-fade aria-hidden="true">
          <span>Deslizá</span>
          <i />
        </div>
      </div>
      <Petal className="hero__petal" size={26} />
    </section>
  )
}
