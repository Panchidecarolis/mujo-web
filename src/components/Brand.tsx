import type { CSSProperties } from 'react'
import { useId } from 'react'

/**
 * Logotipo MUJO — reconstrucción tipográfica PROVISIONAL del wordmark original
 * (letras espaciadas, trazo delicado). Reemplazar por el vector oficial cuando esté disponible.
 */
export function Logo({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return (
    <span className={`logo ${className}`} style={style} aria-label="MUJO">
      <span aria-hidden="true">MUJO</span>
    </span>
  )
}

/**
 * Sello rojo con 無常 (mujō, «impermanencia»), escrito en vertical.
 * El significado de los caracteres está verificado: es el nombre de la marca.
 */
export function Seal({ size = 34, className = '', title }: { size?: number; className?: string; title?: string }) {
  return (
    <svg
      className={`seal ${className}`}
      width={size}
      height={size * 1.32}
      viewBox="0 0 50 66"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path
        d="M3.2 2.4 Q25 1 46.6 2.2 Q48.4 33 47.2 63.4 Q25 65.2 2.6 63.6 Q1.4 33 3.2 2.4Z"
        fill="var(--c-seal)"
      />
      <rect x="6.5" y="6" width="37" height="54" fill="none" stroke="var(--c-silk)" strokeWidth="1.1" opacity=".75" />
      <text x="25" y="30" textAnchor="middle" fontSize="19" fill="var(--c-silk)" style={{ fontFamily: 'var(--font-jp)' }}>
        無
      </text>
      <text x="25" y="52" textAnchor="middle" fontSize="19" fill="var(--c-silk)" style={{ fontFamily: 'var(--font-jp)' }}>
        常
      </text>
    </svg>
  )
}

/** Pétalo de sakura: recurso gráfico secundario. */
export function Petal({ size = 22, className = '', style }: { size?: number; className?: string; style?: CSSProperties }) {
  const id = useId()
  return (
    <svg className={`petal ${className}`} style={style} width={size} height={size * 1.25} viewBox="-30 -52 60 104" aria-hidden="true">
      <defs>
        <radialGradient id={id} cx="50%" cy="85%" r="85%">
          <stop offset="0" stopColor="#c98f8d" />
          <stop offset=".45" stopColor="#e5c0be" />
          <stop offset="1" stopColor="#f7e6e3" />
        </radialGradient>
      </defs>
      <path
        d="M0 -36 L7 -49 C22 -45 30 -18 25 8 C20 32 8 46 0 50 C-8 46 -20 32 -25 8 C-30 -18 -22 -45 -7 -49 Z"
        fill={`url(#${id})`}
      />
      <path d="M0 -30 C2 0 1 30 0 46" stroke="#c98f8d" strokeWidth="1" fill="none" opacity=".35" />
    </svg>
  )
}

/** Rama de sakura en línea fina, para dibujarse con el scroll. */
export function Branch({ className = '' }: { className?: string }) {
  const flower = (x: number, y: number, s: number, r: number) => (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} className="branch__flower">
      {[0, 72, 144, 216, 288].map((a) => (
        <path
          key={a}
          transform={`rotate(${a}) translate(0 -11)`}
          d="M0 -2 L2.4 -7.5 C7 -6.5 9 0 7.6 5 C6 9.5 2.4 11 0 11.5 C-2.4 11 -6 9.5 -7.6 5 C-9 0 -7 -6.5 -2.4 -7.5 Z"
        />
      ))}
      <circle r="2.4" className="branch__core" />
    </g>
  )
  return (
    <svg className={`branch ${className}`} viewBox="0 0 420 220" fill="none" aria-hidden="true">
      <path className="branch__stem" d="M6 206 C80 170 120 150 176 120 C230 92 268 60 330 44 C360 36 390 34 414 28" />
      <path className="branch__stem" d="M176 120 C190 96 196 74 214 52" />
      <path className="branch__stem" d="M268 66 C290 74 304 92 318 104" />
      {flower(214, 46, 1.25, 10)}
      {flower(330, 38, 1, -20)}
      {flower(322, 110, 0.9, 30)}
      {flower(120, 150, 1.1, 5)}
      <ellipse className="branch__bud" cx="392" cy="26" rx="4" ry="6" transform="rotate(60 392 26)" />
      <ellipse className="branch__bud" cx="242" cy="86" rx="3.4" ry="5" transform="rotate(-30 242 86)" />
    </svg>
  )
}
