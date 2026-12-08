import { useEffect } from 'react'
import { RouterProvider, useRouter } from '@/lib/router'
import { ScrollTrigger } from '@/lib/motion'
import { Cursor, FloatingContact, Footer, Header, PageTransition } from '@/components/Layout'
import { CareCollectionPage, CatalogPage, ContactPage, EssencePage, FaqPage, HomePage, NotFoundPage, RestCollectionPage } from '@/pages/Pages'
import { SilkProductPage, SmudProductPage } from '@/pages/ProductPage'

function Routes() {
  const { path } = useRouter()
  useEffect(() => {
    // recalcula posiciones de scroll cuando cargan fuentes e imágenes
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 400)
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return () => window.clearTimeout(id)
  }, [path])
  switch (path) {
    case '/':
      return <HomePage />
    case '/colecciones':
      return <CatalogPage />
    case '/colecciones/descanso':
      return <RestCollectionPage />
    case '/colecciones/cuidado':
      return <CareCollectionPage />
    case '/productos/funda-de-seda':
      return <SilkProductPage />
    case '/productos/smud-borrador-de-vello':
      return <SmudProductPage />
    case '/esencia':
      return <EssencePage />
    case '/contacto':
      return <ContactPage />
    case '/preguntas-frecuentes':
      return <FaqPage />
    default:
      return <NotFoundPage />
  }
}

export default function App() {
  return (
    <RouterProvider>
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }}>
        Ir al contenido
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <PageTransition>
          <Routes />
        </PageTransition>
      </main>
      <Footer />
      <FloatingContact />
      <Cursor />
    </RouterProvider>
  )
}
