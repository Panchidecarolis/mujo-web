import { useEffect, useId, useMemo, useRef } from 'react'
import type { CSSProperties } from 'react'
import { buildKoi, current, sakuraPetal, waveCurl } from '@/lib/koi-geometry'
import type { Patch, Pt } from '@/lib/koi-geometry'
import { gsap, prefersReducedMotion } from '@/lib/motion'

/* ==========================================================================
   Sistema gráfico MUJO: carpas koi, flor de sakura, ondas de agua.
   Ilustraciones originales en SVG, generadas a partir de geometría propia
   (ver lib/koi-geometry.ts). Inspiradas en la referencia del cliente, no copiadas.
   ========================================================================== */

const C = {
  dior: '#D6A9B0',
  blush: '#F2DFE2',
  ivory: '#F8F3EB',
  jade: '#819C99',
  koi: '#B96C52',
  koiLight: '#D08B70',
  koiDeep: '#9A5541',
  ink: '#302D2B',
}

type KoiKind = 'kohaku' | 'hi'

const PATCHES: Record<KoiKind, Patch[]> = {
  // marfil con manchas terracota
  kohaku: [
    { t: 0.1, y: 0, rt: 0.075, ry: 0.62, seed: 1.2 },
    { t: 0.4, y: 0.18, rt: 0.13, ry: 0.92, seed: 2.7 },
    { t: 0.7, y: -0.22, rt: 0.09, ry: 0.85, seed: 4.1 },
  ],
  // terracota con cabeza y una franja marfil
  hi: [
    { t: 0.08, y: 0, rt: 0.09, ry: 0.85, seed: 0.6 },
    { t: 0.56, y: 0.35, rt: 0.06, ry: 0.55, seed: 3.3 },
  ],
}

const R_ORBIT = 132

/** Una carpa koi completa, curvada sobre el arco de nado. */
export function KoiFish({ kind, animate, R = R_ORBIT }: { kind: KoiKind; animate: boolean; R?: number }) {
  const uid = useId().replace(/:/g, '')
  const g = useMemo(() => buildKoi(R, PATCHES[kind]), [R, kind])
  const bodyFill = kind === 'kohaku' ? C.ivory : `url(#kb${uid})`
  const patchFill = kind === 'kohaku' ? `url(#kp${uid})` : C.ivory
  const scaleStroke = kind === 'kohaku' ? C.koiDeep : '#FBEDE4'
  const [tx, ty] = g.tailRoot
  const sway = (deg: number, dur: string, [x, y]: Pt, begin = '0s') =>
    animate ? (
      <animateTransform
        attributeName="transform"
        type="rotate"
        values={`${-deg} ${x} ${y};${deg} ${x} ${y};${-deg} ${x} ${y}`}
        dur={dur}
        begin={begin}
        repeatCount="indefinite"
        calcMode="spline"
        keySplines=".45 0 .55 1;.45 0 .55 1"
      />
    ) : null

  return (
    <g className={`koi koi--${kind}`}>
      <defs>
        <linearGradient id={`kb${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={C.koiLight} />
          <stop offset="1" stopColor={C.koi} />
        </linearGradient>
        <linearGradient id={`kp${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={C.koiLight} />
          <stop offset="1" stopColor={C.koi} />
        </linearGradient>
        <clipPath id={`kc${uid}`}>
          <path d={g.body} />
        </clipPath>
      </defs>

      {/* cola */}
      <g>
        {sway(9, '2.6s', [tx, ty])}
        <path d={g.tail} fill={C.ivory} fillOpacity=".82" stroke={C.koiDeep} strokeOpacity=".5" strokeWidth=".8" />
        <path d={g.tailRays} fill="none" stroke={C.koi} strokeOpacity=".38" strokeWidth=".6" />
      </g>

      {/* aletas */}
      {g.fins.map((d, i) => (
        <g key={i}>
          {sway(i < 2 ? 7 : 5, i < 2 ? '3.4s' : '2.8s', g.finRoots[i], `${i * 0.35}s`)}
          <path d={d} fill={C.ivory} fillOpacity=".78" stroke={C.koiDeep} strokeOpacity=".45" strokeWidth=".7" />
        </g>
      ))}
      <path d={g.finRays} fill="none" stroke={C.koi} strokeOpacity=".32" strokeWidth=".5" />

      {/* cuerpo */}
      <path d={g.body} fill={bodyFill} />
      <g clipPath={`url(#kc${uid})`}>
        {g.patches.map((d, i) => (
          <path key={i} d={d} fill={patchFill} />
        ))}
        <path d={g.scales} fill="none" stroke={scaleStroke} strokeOpacity={kind === 'kohaku' ? 0.26 : 0.4} strokeWidth=".6" />
        <path d={g.highlight} fill="#fff" fillOpacity=".13" />
        <path d={g.gill} fill="none" stroke={C.koiDeep} strokeOpacity=".4" strokeWidth=".7" />
      </g>
      <path d={g.dorsal} fill={kind === 'kohaku' ? C.koi : C.ivory} fillOpacity=".55" />
      <path d={g.body} fill="none" stroke={C.koiDeep} strokeOpacity=".55" strokeWidth=".8" />
      <path d={g.barbels} fill="none" stroke={C.koiDeep} strokeOpacity=".6" strokeWidth=".7" strokeLinecap="round" />
      {g.eyes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="3" fill={C.ivory} />
          <circle cx={x} cy={y} r="1.9" fill={C.ink} />
          <circle cx={x - 0.6} cy={y - 0.6} r=".55" fill="#fff" />
        </g>
      ))}
    </g>
  )
}

/** Versión en línea de una carpa: para composiciones editoriales que se dibujan con el scroll. */
export function KoiLine({ R = 150, className = '' }: { R?: number; className?: string }) {
  const g = useMemo(() => buildKoi(R, []), [R])
  return (
    <g className={`koi-line ${className}`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={g.tail} pathLength={1} />
      {g.fins.map((d, i) => (
        <path key={i} d={d} pathLength={1} />
      ))}
      <path d={g.body} pathLength={1} />
      <path d={g.tailRays} className="koi-line__fine" />
      <path d={g.finRays} className="koi-line__fine" />
      <path d={g.scales} className="koi-line__fine koi-line__scales" />
      <path d={g.gill} pathLength={1} className="koi-line__fine" />
      <path d={g.barbels} className="koi-line__fine" />
      {g.eyes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.6" className="koi-line__eye" />
      ))}
    </g>
  )
}

/* ------------------------------------------------------------------ */
/* Flor de sakura de cinco pétalos                                     */
/* ------------------------------------------------------------------ */
export function Blossom({
  size = 40,
  x = 0,
  y = 0,
  rotate = 0,
  tone = 'light',
  className = '',
}: {
  size?: number
  x?: number
  y?: number
  rotate?: number
  tone?: 'light' | 'pink' | 'line'
  className?: string
}) {
  const uid = useId().replace(/:/g, '')
  const petal = sakuraPetal(size)
  const line = tone === 'line'
  return (
    <g className={`blossom ${className}`} transform={`translate(${x} ${y}) rotate(${rotate})`}>
      {!line && (
        <defs>
          <radialGradient id={`bp${uid}`} cx="0" cy="0" r={size} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={tone === 'pink' ? '#C98D97' : C.dior} />
            <stop offset=".5" stopColor={tone === 'pink' ? C.dior : '#EFD3D7'} />
            <stop offset="1" stopColor={tone === 'pink' ? '#EECBD0' : '#FCF5F3'} />
          </radialGradient>
        </defs>
      )}
      {[0, 72, 144, 216, 288].map((a) => (
        <path
          key={a}
          d={petal}
          transform={`rotate(${a})`}
          fill={line ? 'none' : `url(#bp${uid})`}
          stroke={line ? 'currentColor' : '#C4909A'}
          strokeOpacity={line ? 1 : 0.45}
          strokeWidth={line ? 1 : 0.6}
        />
      ))}
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2 + 0.2
        const r1 = size * 0.12
        const r2 = size * (0.36 + (i % 2) * 0.08)
        return (
          <g key={i}>
            <line
              x1={Math.cos(a) * r1}
              y1={Math.sin(a) * r1}
              x2={Math.cos(a) * r2}
              y2={Math.sin(a) * r2}
              stroke={line ? 'currentColor' : C.koi}
              strokeOpacity=".55"
              strokeWidth=".55"
            />
            <circle cx={Math.cos(a) * r2} cy={Math.sin(a) * r2} r={size * 0.03} fill={line ? 'currentColor' : C.koi} fillOpacity=".8" />
          </g>
        )
      })}
      <circle r={size * 0.08} fill={line ? 'currentColor' : C.koi} fillOpacity=".7" />
    </g>
  )
}

/** Ícono de flor de sakura, para botones, separadores y detalles. */
export function SakuraMark({ size = 18, className = '', style }: { size?: number; className?: string; style?: CSSProperties }) {
  return (
    <svg className={`sakura-mark ${className}`} style={style} width={size} height={size} viewBox="-12 -12 24 24" aria-hidden="true">
      {[0, 72, 144, 216, 288].map((a) => (
        <path key={a} d={sakuraPetal(11)} transform={`rotate(${a})`} fill="currentColor" />
      ))}
      <circle r="1.6" fill="var(--c-ivory, #F8F3EB)" />
    </svg>
  )
}

/** Pétalo suelto (un solo pétalo con su muesca). */
export function LoosePetal({ size = 18, className = '', style }: { size?: number; className?: string; style?: CSSProperties }) {
  return (
    <svg className={`loose-petal ${className}`} style={style} width={size} height={size} viewBox="-10 -11 20 22" aria-hidden="true">
      <path d={sakuraPetal(20)} transform="translate(0 10)" fill="currentColor" />
    </svg>
  )
}

/** Separador: una onda fina con una flor al centro. */
export function WaveDivider({ className = '' }: { className?: string }) {
  return (
    <svg className={`wave-divider ${className}`} viewBox="0 0 240 24" aria-hidden="true">
      <path
        d="M2 12c14 0 14-7 28-7s14 7 28 7 14-7 28-7 14 7 28 7M134 12c14 0 14-7 28-7s14 7 28 7 14-7 28-7 14 7 20 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <g transform="translate(120 12)">
        {[0, 72, 144, 216, 288].map((a) => (
          <path key={a} d={sakuraPetal(8)} transform={`rotate(${a})`} fill="currentColor" opacity=".9" />
        ))}
      </g>
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* Estanque: composición circular del hero                             */
/* ------------------------------------------------------------------ */

const CURLS: { x: number; y: number; r: number; rot: number; dir: 1 | -1 }[] = [
  { x: 0, y: 0, r: 40, rot: 20, dir: 1 },
  { x: 0, y: 0, r: 40, rot: 200, dir: 1 },
  { x: 168, y: -150, r: 26, rot: 40, dir: -1 },
  { x: -196, y: 92, r: 30, rot: 210, dir: 1 },
  { x: 120, y: 186, r: 22, rot: 120, dir: 1 },
  { x: -120, y: -196, r: 20, rot: 300, dir: -1 },
  { x: 214, y: 60, r: 18, rot: 80, dir: 1 },
  { x: -226, y: -60, r: 16, rot: 260, dir: -1 },
]

const CURRENTS = [
  { r: 82, from: 10, to: 150, amp: 8, k: 6, ph: 0, w: 0.9, o: 0.38 },
  { r: 82, from: 190, to: 330, amp: 8, k: 6, ph: 1, w: 0.9, o: 0.38 },
  { r: 196, from: -70, to: 40, amp: 9, k: 7, ph: 0.5, w: 1, o: 0.34 },
  { r: 188, from: 110, to: 220, amp: 9, k: 7, ph: 2, w: 1, o: 0.34 },
  { r: 206, from: 60, to: 100, amp: 5, k: 9, ph: 0, w: 0.8, o: 0.26 },
  { r: 206, from: 240, to: 290, amp: 5, k: 9, ph: 1.4, w: 0.8, o: 0.26 },
  { r: 228, from: -20, to: 70, amp: 4, k: 12, ph: 0, w: 0.7, o: 0.22 },
  { r: 228, from: 160, to: 250, amp: 4, k: 12, ph: 0.8, w: 0.7, o: 0.22 },
]

const DRIFT = [
  { path: 'M-220 -40 C-120 -160 60 -200 200 -120', dur: 26, size: 9, delay: 0 },
  { path: 'M180 160 C80 220 -100 200 -200 110', dur: 31, size: 7, delay: -9 },
  { path: 'M-60 220 C-160 120 -170 -40 -90 -170', dur: 34, size: 8, delay: -17 },
  { path: 'M210 -30 C190 80 120 150 30 200', dur: 28, size: 6.5, delay: -5 },
  { path: 'M40 -230 C140 -180 210 -80 220 20', dur: 37, size: 7.5, delay: -22 },
]

/**
 * Hero: dos carpas koi nadan en círculo dentro de un estanque ornamental,
 * con ondas, flores de sakura en el borde y pétalos a la deriva.
 * - Las carpas giran como una capa del compositor (CSS), sin repintar el SVG.
 * - El cursor inclina apenas el estanque y deja ondas en el agua.
 * - Con prefers-reduced-motion la composición queda quieta.
 * - Fuera de pantalla las animaciones se pausan.
 */
export function KoiPond({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const ripples = useRef<SVGGElement>(null)
  const animate = !prefersReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || !animate) return
    const svgs = Array.from(el.querySelectorAll('svg'))
    const io = new IntersectionObserver(([e]) => {
      el.classList.toggle('is-paused', !e.isIntersecting)
      svgs.forEach((s) => (e.isIntersecting ? s.unpauseAnimations() : s.pauseAnimations()))
    })
    io.observe(el)

    const tilt = el.querySelector<HTMLElement>('.pond__tilt')!
    const rx = gsap.quickTo(tilt, 'rotationX', { duration: 1.4, ease: 'power3.out' })
    const ry = gsap.quickTo(tilt, 'rotationY', { duration: 1.4, ease: 'power3.out' })
    const fish = el.querySelector<HTMLElement>('.pond__fish-shift')!
    const fx = gsap.quickTo(fish, 'x', { duration: 2.2, ease: 'power2.out' })
    const fy = gsap.quickTo(fish, 'y', { duration: 2.2, ease: 'power2.out' })
    const base = el.querySelector<SVGSVGElement>('.pond__ripples')!
    let last = 0

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = el.getBoundingClientRect()
      const nx = (e.clientX - (r.left + r.width / 2)) / r.width
      const ny = (e.clientY - (r.top + r.height / 2)) / r.height
      rx(-ny * 7)
      ry(nx * 7)
      fx(nx * 16)
      fy(ny * 16)
      // onda en el agua cuando el cursor pasa sobre el estanque
      const now = performance.now()
      const inside = Math.hypot(nx, ny) < 0.42
      if (inside && now - last > 140 && ripples.current) {
        last = now
        const ctm = base.getScreenCTM()
        if (!ctm) return
        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse())
        const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
        c.setAttribute('cx', p.x.toFixed(1))
        c.setAttribute('cy', p.y.toFixed(1))
        c.setAttribute('r', '26')
        c.setAttribute('class', 'pond__ripple')
        ripples.current.appendChild(c)
        window.setTimeout(() => c.remove(), 1700)
      }
    }
    const leave = () => {
      rx(0)
      ry(0)
      fx(0)
      fy(0)
    }
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    return () => {
      io.disconnect()
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
    }
  }, [animate])

  const VB = '-300 -300 600 600'
  const ring = (r: number) => `M${-r} 0a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`

  return (
    <div ref={ref} className={`pond ${className}`} aria-hidden="true">
      <div className="pond__tilt">
        {/* agua, ondas y borde ornamental */}
        <svg className="pond__base" viewBox={VB}>
          <defs>
            <radialGradient id="pond-water" cx="0" cy="0" r="262" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#FBF7F1" />
              <stop offset=".72" stopColor="#F6EEE7" />
              <stop offset="1" stopColor="#EFDCDC" />
            </radialGradient>
            <clipPath id="pond-clip">
              <circle r="256" />
            </clipPath>
          </defs>
          <circle r="276" fill="none" stroke={C.ink} strokeOpacity=".14" strokeWidth=".8" />
          <circle r="272" fill="#EBD3D7" fillOpacity=".55" />
          <circle r="268" fill="none" stroke="#C99AA2" strokeOpacity=".7" strokeWidth="4" strokeDasharray=".01 9" strokeLinecap="round" />
          <circle r="264" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1" />
          <circle r="261" fill="#EAD3D6" />
          <circle r="256" fill="url(#pond-water)" />
          {/* trabas del borde, reinterpretadas */}
          {[-90, 90].map((a) => (
            <rect
              key={a}
              x="-9"
              y="-276"
              width="18"
              height="10"
              rx="3"
              fill="#EAD3D6"
              stroke={C.ink}
              strokeOpacity=".25"
              strokeWidth=".8"
              transform={`rotate(${a + 90})`}
            />
          ))}
          <g clipPath="url(#pond-clip)" fill="none" stroke={C.jade} strokeLinecap="round">
            <g className="pond__waves">
              {CURLS.map((c, i) => (
                <g key={i} transform={`translate(${c.x} ${c.y}) rotate(${c.rot})`}>
                  <path d={waveCurl(c.r, 1.4, c.dir)} strokeWidth="1.1" strokeOpacity=".5" />
                  <path d={waveCurl(c.r * 0.62, 1.25, c.dir)} strokeWidth=".8" strokeOpacity=".3" />
                </g>
              ))}
              {CURRENTS.map((c, i) => (
                <path key={`c${i}`} d={current(c.r, c.from, c.to, c.amp, c.k, c.ph)} strokeWidth={c.w} strokeOpacity={c.o} />
              ))}
            </g>
            {[236, 214, 92].map((r, i) => (
              <path key={r} d={ring(r)} strokeWidth=".7" strokeOpacity={0.22 - i * 0.04} strokeDasharray={i === 2 ? '2 9' : undefined} />
            ))}
          </g>
        </svg>

        {/* ondas del cursor */}
        <svg className="pond__ripples" viewBox={VB}>
          <g ref={ripples} />
        </svg>

        {/* carpas: la capa entera gira (compositor) */}
        <div className="pond__fish-shift">
          <div className="pond__fish">
            <svg viewBox={VB}>
              <g transform="rotate(-20)">
                <KoiFish kind="kohaku" animate={animate} />
              </g>
              <g transform="rotate(160)">
                <KoiFish kind="hi" animate={animate} />
              </g>
            </svg>
          </div>
        </div>

        {/* pétalos a la deriva sobre el agua */}
        <svg className="pond__drift" viewBox={VB}>
          <g clipPath="url(#pond-clip)">
            {DRIFT.map((d, i) => (
              <path key={i} d={sakuraPetal(d.size * 2)} fill={i % 2 ? C.dior : '#EAC3C9'} fillOpacity=".95" transform={animate ? undefined : `translate(${-150 + i * 70} ${-80 + i * 40})`}>
                {animate && (
                  <>
                    <animateMotion path={d.path} dur={`${d.dur}s`} begin={`${d.delay}s`} repeatCount="indefinite" rotate="auto" />
                    <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.85;1" dur={`${d.dur}s`} begin={`${d.delay}s`} repeatCount="indefinite" />
                  </>
                )}
              </path>
            ))}
          </g>
        </svg>

        {/* sakura que desborda el círculo */}
        <svg className="pond__bloom" viewBox={VB}>
          <g className="pond__cluster pond__cluster--a">
            <path d="M300 -250 C250 -230 228 -200 196 -186 C172 -176 150 -178 128 -196" fill="none" stroke="#7d6a63" strokeOpacity=".55" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M232 -212 C236 -190 232 -170 222 -154" fill="none" stroke="#7d6a63" strokeOpacity=".5" strokeWidth="1.4" strokeLinecap="round" />
            <Leaf x={166} y={-178} rot={-150} />
            <Blossom size={34} x={196} y={-194} rotate={12} />
            <Blossom size={26} x={222} y={-148} rotate={-20} />
            <Blossom size={22} x={128} y={-200} rotate={40} tone="pink" />
            <Bud x={262} y={-232} rot={30} />
          </g>
          <g className="pond__cluster pond__cluster--b">
            <path d="M-300 236 C-262 220 -238 208 -214 186 C-196 170 -188 150 -190 132" fill="none" stroke="#7d6a63" strokeOpacity=".55" strokeWidth="2" strokeLinecap="round" />
            <Leaf x={-232} y={204} rot={20} />
            <Blossom size={32} x={-200} y={158} rotate={-8} />
            <Blossom size={22} x={-246} y={214} rotate={30} tone="pink" />
            <Bud x={-180} y={118} rot={-40} />
          </g>
          <Blossom size={16} x={248} y={124} rotate={18} tone="pink" />
        </svg>
      </div>
    </div>
  )
}

function Leaf({ x, y, rot }: { x: number; y: number; rot: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d="M0 0C8 -8 22 -9 34 0C22 9 8 8 0 0Z" fill={C.jade} fillOpacity=".55" />
      <path d="M2 0C12 -1 22 -1 32 0" fill="none" stroke={C.ivory} strokeOpacity=".6" strokeWidth=".6" />
    </g>
  )
}

function Bud({ x, y, rot }: { x: number; y: number; rot: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d="M0 0C-5 -6 -4 -14 0 -18C4 -14 5 -6 0 0Z" fill={C.dior} />
      <path d="M0 2C-3 -2 -4 -5 -3 -8M0 2C3 -2 4 -5 3 -8" fill="none" stroke={C.jade} strokeWidth="1" />
    </g>
  )
}
