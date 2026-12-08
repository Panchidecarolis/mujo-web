# E-commerce: próximos pasos

La v0.1 es un catálogo con consultas por WhatsApp. Para sumar compra online sin rehacer las fichas:

1. **Datos**: el modelo de `src/data/types.ts` ya tiene `sku`, `price`, `availability` y `status` por producto y por variante. Llevar `products.ts` a un CMS o plataforma (Tiendanube, Shopify Storefront API, Sanity) y mapearlo al mismo contrato.
2. **Precios**: activar `site.commerce.showPrices` y mostrar `variant.price` en `ProductLayout` (bloque «Precio», hoy «Consultar por WhatsApp»).
3. **Carrito**: un `CartProvider` con estado en `localStorage` y un drawer lateral. El botón «Agregar» va junto al CTA de WhatsApp, que conviene mantener como alternativa.
4. **Checkout**: para Argentina, Mercado Pago (Checkout Pro) o el checkout nativo de Tiendanube/Shopify. Mejor delegar el pago a la plataforma que procesarlo en el sitio.
5. **Stock**: `availability` por variante ya existe. Conectarlo a la plataforma y mostrar «Sin stock» desactivando la variante en `ColorSelector`.
6. **SEO**: para indexar cada ficha con su HTML, migrar a Next.js App Router (cada ruta de `routes` es una carpeta de `app/`) o agregar prerender estático. Sumar datos estructurados `Product` cuando haya precio real.
7. **Medición**: eventos para clic en WhatsApp (con producto, variante y `source`), cambio de color y apertura de galería. Esos datos ayudan a decidir qué colores producir.
