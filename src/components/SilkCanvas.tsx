import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '@/lib/motion'

/**
 * Superficie de seda generativa (canvas 2D, sin WebGL).
 * Calcula un campo de pliegues a baja resolución y lo sombrea como un satén;
 * el navegador lo escala con suavizado, lo que produce brillos continuos y livianos.
 * Reacciona al puntero con una ondulación suave y se pausa fuera de pantalla.
 */
type RGB = [number, number, number]

const hex = (h: string): RGB => {
  const n = parseInt(h.replace('#', ''), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

export interface SilkCanvasProps {
  base?: string
  shadow?: string
  light?: string
  className?: string
  /** 0..1 — intensidad de los pliegues */
  depth?: number
  speed?: number
  interactive?: boolean
}

export function SilkCanvas({
  base = '#efe3dc',
  shadow = '#cdb3aa',
  light = '#fffaf6',
  className = '',
  depth = 1,
  speed = 1,
  interactive = true,
}: SilkCanvasProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  const colors = useRef({ base: hex(base), shadow: hex(shadow), light: hex(light) })
  const target = useRef({ base: hex(base), shadow: hex(shadow), light: hex(light) })

  useEffect(() => {
    target.current = { base: hex(base), shadow: hex(shadow), light: hex(light) }
  }, [base, shadow, light])

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return
    const W = 168
    const H = 112
    canvas.width = W
    canvas.height = H
    const img = ctx.createImageData(W, H)
    const field = new Float32Array((W + 1) * (H + 1))
    const reduced = prefersReducedMotion()
    const mouse = { x: 0.62, y: 0.4, tx: 0.62, ty: 0.4, energy: 0 }
    let t = Math.random() * 20
    let raf = 0
    let visible = true
    let last = performance.now()

    const lerp = (a: number, b: number, k: number) => a + (b - a) * k

    const draw = () => {
      // transición de color suave entre variantes
      const c = colors.current
      const tg = target.current
      for (const key of ['base', 'shadow', 'light'] as const) {
        for (let i = 0; i < 3; i++) c[key][i] = lerp(c[key][i], tg[key][i], 0.06)
      }
      mouse.x = lerp(mouse.x, mouse.tx, 0.05)
      mouse.y = lerp(mouse.y, mouse.ty, 0.05)
      mouse.energy *= 0.965

      let k = 0
      for (let y = 0; y <= H; y++) {
        const v = y / H
        for (let x = 0; x <= W; x++) {
          const u = x / W
          const warp = Math.sin(v * 2.3 + t * 0.21) * 0.9 + Math.sin(u * 1.6 - t * 0.13) * 0.6
          let h =
            Math.sin(u * 6.2 + v * 2.2 + warp * 1.9) * 0.62 +
            Math.sin(u * 11.5 - v * 4.1 + warp * 1.3 + t * 0.17) * 0.2 +
            Math.sin(v * 3.1 - u * 1.2 + t * 0.09) * 0.35
          const dx = u - mouse.x
          const dy = (v - mouse.y) * 0.66
          const d2 = dx * dx + dy * dy
          h += Math.exp(-d2 * 18) * Math.sin(Math.sqrt(d2) * 26 - t * 2.2) * 0.32 * mouse.energy
          field[k++] = h * depth
        }
      }
      const data = img.data
      const { base: b, shadow: s, light: l } = c
      let p = 0
      for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
          const i = y * (W + 1) + x
          const gx = field[i + 1] - field[i]
          const gy = field[i + W + 1] - field[i]
          const n = (gx * 14 - gy * 6) // luz rasante desde arriba a la izquierda
          let shade = 0.5 + 0.5 * Math.tanh(n * 1.6)
          const spec = Math.pow(Math.max(0, shade - 0.55) / 0.45, 3)
          shade = Math.min(1, shade)
          // sombra → base → luz
          let r: number, g: number, bl: number
          if (shade < 0.5) {
            const q = shade * 2
            r = s[0] + (b[0] - s[0]) * q
            g = s[1] + (b[1] - s[1]) * q
            bl = s[2] + (b[2] - s[2]) * q
          } else {
            r = b[0]
            g = b[1]
            bl = b[2]
          }
          r += (l[0] - r) * spec
          g += (l[1] - g) * spec
          bl += (l[2] - bl) * spec
          data[p++] = r
          data[p++] = g
          data[p++] = bl
          data[p++] = 255
        }
      }
      ctx.putImageData(img, 0, 0)
    }

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      t += dt * 0.55 * speed
      draw()
      if (visible) raf = requestAnimationFrame(loop)
    }

    if (reduced) {
      // un único cuadro estático
      colors.current = { ...target.current }
      draw()
      return
    }

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting
        if (visible) {
          last = performance.now()
          cancelAnimationFrame(raf)
          raf = requestAnimationFrame(loop)
        }
      },
      { threshold: 0 },
    )
    io.observe(canvas)

    const onMove = (e: PointerEvent) => {
      if (!interactive || e.pointerType === 'touch') return
      const r = canvas.getBoundingClientRect()
      const nx = (e.clientX - r.left) / r.width
      const ny = (e.clientY - r.top) / r.height
      if (nx < -0.1 || nx > 1.1 || ny < -0.1 || ny > 1.1) return
      const moved = Math.hypot(nx - mouse.tx, ny - mouse.ty)
      mouse.tx = nx
      mouse.ty = ny
      mouse.energy = Math.min(1, mouse.energy + moved * 6)
    }
    const onVis = () => {
      visible = !document.hidden
      if (visible) {
        last = performance.now()
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(loop)
      }
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('visibilitychange', onVis)
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [depth, speed, interactive])

  return <canvas ref={ref} className={`silk-canvas ${className}`} aria-hidden="true" />
}
