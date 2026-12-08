# MUJO — e-commerce visual (v0.1, validación con el cliente)

Sitio de MUJO: catálogo premium sin carrito ni pagos, con consultas por WhatsApp.
Dos productos: la **funda de almohada de seda natural** (22 momme) y **Sakura** (borrador de vello de cristal).
Identidad: rosa Dior y marfil, con un sistema gráfico propio de carpas koi, sakura y ondas en SVG.

## Ejecutar

```bash
npm install
npm run dev            # desarrollo en http://localhost:5173
npm run build          # producción: rutas limpias (/colecciones, /productos/…) → dist/
npm run build:preview  # preview portable: rutas por hash y assets relativos → dist-preview/
npm run lint && npm run typecheck
```

Requiere Node 20 o superior.

## Desplegar

- **Vercel**: importar el repo. `vercel.json` ya redirige todas las rutas a `index.html`.
- **Netlify**: build `npm run build`, carpeta `dist`. `public/_redirects` ya está incluido.
- **Cualquier hosting estático sin reescrituras** (o para mandar un link rápido): usar `dist-preview/`.

Antes de publicar: dominio definitivo en `src/config/site.ts`, `public/robots.txt` y `public/sitemap.xml`.

## Stack y decisiones

- **React 19 + TypeScript + Vite**. Se eligió Vite en lugar de Next.js para que la misma base se pueda presentar como preview estática en cualquier visor (el prototipo para el cliente) y desplegar sin servidor. La arquitectura está preparada para migrar a Next.js App Router: cada entrada de `routes` en `src/lib/router.tsx` corresponde a una carpeta de `app/`, y los componentes no dependen del router salvo por `<Link>`.
- **GSAP + ScrollTrigger** para revelados, parallax, secciones sticky y scroll narrativo. Sin Lenis: el scroll es nativo (mejor accesibilidad y rendimiento en mobile).
- **CSS propio con design tokens** (`src/styles/tokens.css`): colores, tipografías, escalas fluidas con `clamp()`, espaciados, bordes, duraciones, curvas y anchos máximos.
- **Sin WebGL**: la superficie de seda animada (`SilkCanvas`) es un canvas 2D de baja resolución, liviano, que se pausa fuera de pantalla y respeta `prefers-reduced-motion`.
- **Tipografía**: Cormorant Garamond (títulos), Manrope (interfaz y textos), Noto Serif JP sólo para los glifos 無常 (subconjunto de 2 caracteres).
- **Iconos**: Lucide para lo funcional; iconos de beneficios y la rama de sakura son SVG propios.

## Estructura

```
src/
  config/site.ts         WhatsApp, dominio, Instagram/email (null hasta confirmar), flags de comercio
  data/types.ts          Modelo de producto preparado para e-commerce (variantes, SKU, precio opcional, estado, SEO…)
  data/products.ts       Productos y colecciones (datos locales, con notas de pendientes)
  data/content.ts        Preguntas frecuentes generales
  lib/whatsapp.ts        whatsappLink({ product, variant, source }) — único generador de enlaces
  lib/router.tsx         Router mínimo (history / hash)
  lib/motion.ts          GSAP, useGsap (limpieza automática), reduced motion
  components/            Header + MegaMenu + MobileMenu, Footer, FloatingContact, ProductCard,
                         ProductGallery (+ Lightbox con zoom y swipe), ColorSelector, WhatsAppCTA,
                         Accordion, Brand (logo), Koi (estanque del hero, carpas, sakura, ondas)
  lib/koi-geometry.ts    Geometría de las carpas koi y la flor de sakura (SVG generado)
  pages/                 Home (hero · filosofía · productos · contacto), fichas, 404
public/
  images/silk, images/sakura, brand
scripts/
  shot.mjs, fullpage.mjs QA visual con Chrome (playwright-core)
docs/                    Pendientes, fuentes, fotografía y e-commerce futuro
```

## WhatsApp

Todos los CTA usan `whatsappLink()` (`src/lib/whatsapp.ts`) con `encodeURIComponent`, hacia `https://wa.me/5492914440014`.
El mensaje se arma según el producto y la variante seleccionada, y agrega al final la sección de origen
(`(Consulta desde la web · Ficha de producto)`). Para quitar esa línea: `site.whatsapp.includeSource = false`.

## Etiquetas «Imagen provisional»

Cada recurso provisional muestra una etiqueta discreta. Para capturas limpias, agregar `?limpio` a la URL
(en la preview por hash: `index.html?limpio#inicio`).

## Documentación

- [`docs/PENDIENTES.md`](docs/PENDIENTES.md): recursos a reemplazar y datos comerciales a confirmar.
- [`docs/FUENTES.md`](docs/FUENTES.md): registro de fuentes de cada recurso.
- [`docs/FOTOGRAFIA.md`](docs/FOTOGRAFIA.md): producción fotográfica recomendada.
- [`docs/ECOMMERCE-FUTURO.md`](docs/ECOMMERCE-FUTURO.md): cómo sumar carrito, stock y pagos sin rehacer las fichas.
- [`docs/QA.md`](docs/QA.md): qué se probó y cómo.
