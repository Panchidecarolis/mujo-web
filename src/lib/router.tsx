import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { AnchorHTMLAttributes, MouseEvent, ReactNode, Ref } from 'react'

/**
 * Router mínimo con dos modos:
 *  - history: URLs semánticas (/colecciones/descanso). Producción.
 *  - hash: #ritual-de-descanso. Preview portable en cualquier visor estático.
 * Si el proyecto migra a Next.js App Router, cada entrada de `routes` es una carpeta de `app/`.
 */
export const routes = [
  { path: '/', hash: 'inicio' },
  { path: '/colecciones', hash: 'colecciones' },
  { path: '/colecciones/descanso', hash: 'ritual-de-descanso' },
  { path: '/colecciones/cuidado', hash: 'ritual-de-cuidado' },
  { path: '/productos/funda-de-seda', hash: 'funda-de-seda' },
  { path: '/productos/smud-borrador-de-vello', hash: 'smud-borrador-de-vello' },
  { path: '/esencia', hash: 'esencia' },
  { path: '/contacto', hash: 'contacto' },
  { path: '/preguntas-frecuentes', hash: 'preguntas-frecuentes' },
] as const

export type RoutePath = (typeof routes)[number]['path']

const MODE = __ROUTER_MODE__

export function hrefFor(path: string) {
  if (MODE === 'history') return path
  const r = routes.find((x) => x.path === path)
  return `#${r ? r.hash : path.replace(/^\//, '').replace(/\//g, '-')}`
}

function readLocation(): string {
  if (MODE === 'history') return window.location.pathname.replace(/\/$/, '') || '/'
  const h = window.location.hash.replace(/^#\/?/, '').split('?')[0]
  if (!h) return '/'
  const r = routes.find((x) => x.hash === h)
  return r ? r.path : `/__404/${h}`
}

interface RouterState {
  path: string
  /** Estado efímero de navegación (p. ej. variante preseleccionada). */
  state: Record<string, string> | null
  navigate: (to: string, state?: Record<string, string>) => void
  /** true mientras corre la transición de salida. */
  leaving: boolean
}

const Ctx = createContext<RouterState | null>(null)

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(readLocation)
  const [state, setState] = useState<Record<string, string> | null>(null)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const onChange = () => {
      setPath(readLocation())
      window.scrollTo(0, 0)
    }
    window.addEventListener(MODE === 'history' ? 'popstate' : 'hashchange', onChange)
    return () => window.removeEventListener(MODE === 'history' ? 'popstate' : 'hashchange', onChange)
  }, [])

  const navigate = useCallback(
    (to: string, st?: Record<string, string>) => {
      if (to === path && !st) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      setLeaving(true)
      window.setTimeout(
        () => {
          setState(st ?? null)
          if (MODE === 'history') window.history.pushState({}, '', to)
          else {
            const h = hrefFor(to)
            // Cambiamos el hash sin disparar el listener dos veces.
            window.history.pushState({}, '', h)
          }
          setPath(to)
          window.scrollTo(0, 0)
          setLeaving(false)
        },
        reduce ? 0 : 420,
      )
    },
    [path],
  )

  const value = useMemo(() => ({ path, state, navigate, leaving }), [path, state, navigate, leaving])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

/** Lleva a una sección de la home (productos, esencia, contacto) desde cualquier página. */
export function useSection() {
  const { path, navigate } = useRouter()
  return useCallback(
    (id: string) => {
      if (path === '/') {
        const el = document.getElementById(id)
        if (el) {
          const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
          window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 64, behavior: reduce ? 'auto' : 'smooth' })
        }
        return
      }
      navigate('/', { section: id })
    },
    [path, navigate],
  )
}

export function useRouter() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useRouter fuera de RouterProvider')
  return c
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  to: string
  state?: Record<string, string>
  ref?: Ref<HTMLAnchorElement>
}

export function Link({ to, state, onClick, children, ...rest }: LinkProps) {
  const { navigate, path } = useRouter()
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    navigate(to, state)
  }
  return (
    <a href={hrefFor(to)} onClick={handle} aria-current={path === to ? 'page' : undefined} {...rest}>
      {children}
    </a>
  )
}
