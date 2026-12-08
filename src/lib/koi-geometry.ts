/**
 * Geometría de las carpas koi de MUJO.
 *
 * Cada carpa se dibuja en un marco «recto» (x a lo largo de la columna, desde la nariz hacia la cola;
 * y hacia los costados) y después se curva sobre un arco de radio R. Así el cuerpo, las escamas,
 * las manchas y las aletas siguen la misma curvatura y la carpa nada con naturalidad sobre una
 * trayectoria circular. Todo se calcula una sola vez: el SVG resultante es estático y liviano.
 */

export type Pt = [number, number]

export const BODY = 172 // largo del cuerpo (sin la cola)
const HALF = 27 // medio ancho máximo
const NORM = 0.372

/** Medio ancho del cuerpo en t ∈ [0, 1]: cabeza redondeada, pedúnculo fino. */
export function halfWidth(t: number) {
  if (t <= 0) return 0
  if (t >= 1) return (HALF * 0.06) / NORM
  return (HALF * (Math.pow(t, 0.5) * Math.pow(1 - t, 1.1) + 0.06 * Math.pow(t, 5))) / NORM
}

/** Curva un punto del marco recto sobre un arco de radio R centrado en el origen. */
export function bender(R: number) {
  return ([x, y]: Pt): Pt => {
    const th = -x / R
    const r = R + y
    return [r * Math.cos(th), r * Math.sin(th)]
  }
}

const f = (n: number) => (Math.round(n * 10) / 10).toString()

/** Catmull-Rom → Bézier cúbica (cerrada o abierta). */
export function smooth(pts: Pt[], closed = true, tension = 1) {
  const n = pts.length
  if (n < 2) return ''
  const at = (i: number) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))])
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`
  const last = closed ? n : n - 1
  for (let i = 0; i < last; i++) {
    const p0 = at(i - 1)
    const p1 = at(i)
    const p2 = at(i + 1)
    const p3 = at(i + 2)
    const k = tension / 6
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) * k, p1[1] + (p2[1] - p0[1]) * k]
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) * k, p2[1] - (p3[1] - p1[1]) * k]
    d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`
  }
  return closed ? d + 'Z' : d
}

const quad = (m: (p: Pt) => Pt, a: Pt, c: Pt, b: Pt) => {
  const [A, C, Bp] = [m(a), m(c), m(b)]
  return `M${f(A[0])} ${f(A[1])}Q${f(C[0])} ${f(C[1])} ${f(Bp[0])} ${f(Bp[1])}`
}

export interface KoiGeometry {
  body: string
  spine: string
  highlight: string
  scales: string
  patches: string[]
  fins: string[]
  finRays: string
  tail: string
  tailRays: string
  dorsal: string
  gill: string
  barbels: string
  eyes: Pt[]
  /** Punto de inserción de la cola (centro de giro del aleteo). */
  tailRoot: Pt
  /** Inserciones de las aletas pectorales, para su movimiento. */
  finRoots: Pt[]
}

/** Manchas: centro (t, y normalizada al ancho), radios y semilla de irregularidad. */
export type Patch = { t: number; y: number; rt: number; ry: number; seed: number }

export function buildKoi(R: number, patches: Patch[]): KoiGeometry {
  const m = bender(R)
  const B = BODY

  // Cuerpo
  const N = 44
  const right: Pt[] = []
  const left: Pt[] = []
  for (let i = 0; i <= N; i++) {
    const t = i / N
    const x = t * B
    const w = halfWidth(t)
    right.push([x, w])
    left.push([x, -w])
  }
  const outline = [...right.slice(1), ...left.slice(1).reverse(), [0, 0] as Pt].map(m)
  const body = smooth(outline, true, 0.9)

  const spinePts: Pt[] = []
  for (let i = 0; i <= 20; i++) spinePts.push(m([(i / 20) * B, 0]))
  const spine = smooth(spinePts, false)

  // Brillo dorsal: banda fina a lo largo del lomo
  const hl: Pt[] = []
  for (let i = 2; i <= 18; i++) {
    const t = i / 20
    hl.push([t * B, halfWidth(t) * 0.28])
  }
  for (let i = 18; i >= 2; i--) {
    const t = i / 20
    hl.push([t * B, -halfWidth(t) * 0.12])
  }
  const highlight = smooth(hl.map(m), true)

  // Escamas: filas escalonadas que achican hacia la cola
  let scales = ''
  let row = 0
  for (let x = B * 0.27; x < B * 0.93; x += 8.2, row++) {
    const t = x / B
    const w = halfWidth(t)
    const s = Math.max(2.6, 4.6 * Math.pow(w / HALF, 0.45))
    const off = row % 2 ? s : 0
    for (let y = -w * 0.86 + off; y <= w * 0.86; y += s * 2) {
      scales += quad(m, [x, y - s], [x + s * 1.35, y], [x, y + s])
    }
  }

  // Manchas tipo kohaku, irregulares
  const patchPaths = patches.map((p) => {
    const pts: Pt[] = []
    const K = 18
    for (let i = 0; i < K; i++) {
      const a = (i / K) * Math.PI * 2
      const wob = 1 + 0.16 * Math.sin(a * 3 + p.seed) + 0.09 * Math.sin(a * 5 + p.seed * 2.3)
      const x = (p.t + Math.cos(a) * p.rt * wob) * B
      const t = Math.max(0.01, Math.min(0.99, x / B))
      const y = (p.y + Math.sin(a) * p.ry * wob) * halfWidth(t)
      pts.push([x, y])
    }
    return smooth(pts.map(m), true)
  })

  // Aletas pectorales y pélvicas (ambos lados)
  const fins: string[] = []
  let finRays = ''
  const finRoots: Pt[] = []
  const fin = (t0: number, scale: number, side: 1 | -1) => {
    const x0 = t0 * B
    const w0 = halfWidth(t0) - 1.5
    const S = scale
    const shape: Pt[] = [
      [x0 - 3 * S, w0],
      [x0 + 6 * S, w0 + 14 * S],
      [x0 + 17 * S, w0 + 30 * S],
      [x0 + 31 * S, w0 + 40 * S],
      [x0 + 39 * S, w0 + 33 * S],
      [x0 + 34 * S, w0 + 20 * S],
      [x0 + 24 * S, w0 + 7 * S],
      [x0 + 15 * S, w0 - 1],
    ].map(([x, y]) => [x, y * side] as Pt)
    fins.push(smooth(shape.map(m), true, 1))
    const root: Pt = [x0 + 5 * S, w0 * side]
    finRoots.push(m(root))
    const edge: Pt[] = [
      [x0 + 10 * S, w0 + 20 * S],
      [x0 + 17 * S, w0 + 29 * S],
      [x0 + 24 * S, w0 + 35 * S],
      [x0 + 31 * S, w0 + 38 * S],
      [x0 + 36 * S, w0 + 31 * S],
      [x0 + 33 * S, w0 + 22 * S],
    ]
    for (const [ex, ey] of edge) {
      const mid: Pt = [(root[0] + ex) / 2 + 2 * S, ((Math.abs(root[1]) + ey) / 2 - 2 * S) * side]
      finRays += quad(m, root, mid, [ex, ey * side])
    }
  }
  fin(0.27, 1.22, 1)
  fin(0.27, 1.22, -1)
  fin(0.6, 0.56, 1)
  fin(0.6, 0.56, -1)

  // Cola: dos lóbulos amplios y ondulados
  const tailShape: Pt[] = [
    [B - 9, 4.4],
    [B + 8, 10],
    [B + 30, 22],
    [B + 56, 38],
    [B + 78, 47],
    [B + 88, 40],
    [B + 76, 24],
    [B + 62, 10],
    [B + 54, 0],
    [B + 62, -10],
    [B + 76, -24],
    [B + 88, -40],
    [B + 78, -47],
    [B + 56, -38],
    [B + 30, -22],
    [B + 8, -10],
    [B - 9, -4.4],
  ]
  const tail = smooth(tailShape.map(m), true, 1)
  const tailRoot: Pt = [B - 4, 0]
  let tailRays = ''
  const trailing: Pt[] = [
    [B + 80, 44],
    [B + 82, 34],
    [B + 74, 22],
    [B + 64, 11],
    [B + 57, 3],
    [B + 57, -3],
    [B + 64, -11],
    [B + 74, -22],
    [B + 82, -34],
    [B + 80, -44],
  ]
  for (const [ex, ey] of trailing) {
    tailRays += quad(m, tailRoot, [(tailRoot[0] + ex) / 2, ey * 0.32], [ex - 3, ey * 0.94])
  }

  // Aleta dorsal: cresta fina sobre la columna
  const dorsalPts: Pt[] = []
  for (let i = 0; i <= 10; i++) dorsalPts.push([B * (0.36 + 0.34 * (i / 10)), 2.4 * Math.sin((i / 10) * Math.PI)])
  for (let i = 10; i >= 0; i--) dorsalPts.push([B * (0.36 + 0.34 * (i / 10)), -2.4 * Math.sin((i / 10) * Math.PI)])
  const dorsal = smooth(dorsalPts.map(m), true)

  // Cabeza: opérculo, barbillas y ojos
  const gx = B * 0.19
  const gw = halfWidth(0.19) * 0.94
  const gill = quad(m, [gx, -gw], [gx + 9, 0], [gx, gw])
  const barbels = quad(m, [5, 7], [-2, 11], [-5, 17]) + quad(m, [5, -7], [-2, -11], [-5, -17])
  const ew = halfWidth(0.09) * 0.7
  const eyes: Pt[] = [m([B * 0.09, ew]), m([B * 0.09, -ew])]

  return {
    body,
    spine,
    highlight,
    scales,
    patches: patchPaths,
    fins,
    finRays,
    tail,
    tailRays,
    dorsal,
    gill,
    barbels,
    eyes,
    tailRoot: m(tailRoot),
    finRoots,
  }
}

/** Pétalo de sakura con la muesca característica en la punta (base en el origen, apunta hacia arriba). */
export function sakuraPetal(len: number) {
  const s = (n: number) => f(n * len)
  return (
    `M0 0C${s(-0.36)} ${s(-0.14)} ${s(-0.54)} ${s(-0.6)} ${s(-0.38)} ${s(-0.92)}` +
    `Q${s(-0.22)} ${s(-1.05)} ${s(-0.07)} ${s(-0.96)}L0 ${s(-0.85)}L${s(0.07)} ${s(-0.96)}` +
    `Q${s(0.22)} ${s(-1.05)} ${s(0.38)} ${s(-0.92)}C${s(0.54)} ${s(-0.6)} ${s(0.36)} ${s(-0.14)} 0 0Z`
  )
}

/** Espiral de agua (rizo), del centro hacia afuera, que termina abriéndose en una curva suave. */
export function waveCurl(r: number, turns = 1.35, dir: 1 | -1 = 1) {
  const pts: Pt[] = []
  const steps = 44
  const total = turns * Math.PI * 2
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * total
    const rr = r * (0.1 + 0.9 * (i / steps))
    pts.push([Math.cos(a * dir) * rr, Math.sin(a * dir) * rr])
  }
  // la ola sigue un poco más, con el radio creciendo: se abre en lugar de cortarse en línea recta
  for (let i = 1; i <= 6; i++) {
    const a = total + i * 0.22
    const rr = r * (1 + i * 0.09)
    pts.push([Math.cos(a * dir) * rr, Math.sin(a * dir) * rr])
  }
  return smooth(pts, false)
}

/** Corriente: tramo de anillo ondulado que acompaña el nado de las carpas. */
export function current(r0: number, from: number, to: number, amp: number, k: number, phase = 0) {
  const pts: Pt[] = []
  const steps = 48
  for (let i = 0; i <= steps; i++) {
    const a = ((from + ((to - from) * i) / steps) * Math.PI) / 180
    const fade = Math.sin((Math.PI * i) / steps)
    const r = r0 + amp * fade * Math.sin(k * a + phase)
    pts.push([Math.cos(a) * r, Math.sin(a) * r])
  }
  return smooth(pts, false)
}
