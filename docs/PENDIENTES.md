# Pendientes antes de publicar

## Datos comerciales a confirmar con MUJO

| Dato | Estado en el sitio | Dónde se edita |
|---|---|---|
| Seda: 100 % seda natural, 22 momme, 51 × 76 cm | Mostrado, tomado de las piezas comerciales | `src/data/products.ts` |
| Seda: colores Rosa Dior, Beige, Gris, Negro | Mostrado, tomado de las piezas comerciales | `src/data/products.ts` |
| Seda: tipo de cierre, composición del hilo, origen | «A confirmar» | `silk.specs` |
| Seda: instrucciones de lavado y cuidado | Sugerencia general marcada como pendiente | `silk.care` |
| **SMUD: ¿las unidades que vende MUJO son SMUD oficial?** | El empaque del video dice «Crystal Hair Removal» (marca «SAKURA.», Made in China) y no muestra la marca SMUD | Confirmar antes de usar la marca SMUD |
| SMUD: colores y nombres oficiales | Se muestran Lavanda, Negro y Rosa (lo que se ve en el video). La web oficial lista Original, Black, Pink y Teal | `smud.variants` |
| SMUD: autorización de uso de la marca y relación comercial | No se afirma ninguna relación. Texto neutro en FAQ | `src/data/content.ts` |
| SMUD: medidas y peso | «A confirmar» | `smud.specs` |
| SMUD: zonas de uso | Brazos y piernas, sin rostro ni axilas, según la FAQ oficial (la descripción oficial también menciona axilas: contradicción en la fuente) | `smud.faq` |
| Precios | No se muestran: «Consultar por WhatsApp» | `site.commerce.showPrices` |
| Envíos y cobertura | «Coordinamos por WhatsApp», marcado como pendiente | FAQ |
| Instagram | No se muestra (`null`) | `site.instagram` |
| Email | No se muestra (`null`) | `site.email` |
| Dominio | `mujo.com.ar` provisorio | `site.url`, `robots.txt`, `sitemap.xml` |
| Logotipo vectorial oficial | Reconstrucción tipográfica provisional | `components/Brand.tsx` |
| Información legal (razón social, CUIT, defensa del consumidor) | No incluida | Footer |

## Recursos a reemplazar

| Recurso | Origen | Problema | Reemplazo |
|---|---|---|---|
| `images/silk/stack-cuatro-colores.webp` | Flyer del cliente (recortado, se borraron los nombres de color) | 793 px de ancho, render tipo IA | Foto real de las 4 fundas apiladas |
| `images/silk/funda-{color}.webp` | Flyer de variantes (recortado y ampliado 2×) | Origen de ~380 px: se ve suave en pantallas retina | Packshot profesional por color |
| `images/silk/ambiente-beige.webp`, `detalle-pliegue.webp` | Flyer «Funda de almohada» | 853 px, incluye flores de cerezo del render | Foto de ambiente y macro textil |
| `images/smud/*.webp` | Fotogramas del video de WhatsApp del cliente | 848 × 480, fondo de goma espuma gris | Packshot sobre fondo mineral, fotos de uso |
| `videos/smud-*.mp4` | Recortes del video del cliente | 480p | Video de uso grabado en vertical y horizontal |
| `brand/og.jpg` | Composición propia con la foto del flyer | Hereda la calidad del flyer | Regenerar con foto definitiva |
| Superficie de seda animada | Generativa (código) | Es una ilustración, no una foto | Puede quedar como recurso de marca |

No se usaron imágenes ni videos de trysmud.com (ver `FUENTES.md`).

## Iteración 2
- Confirmar que la variante oficial «Original» de SMUD corresponde al color lavanda que vende MUJO, y si se suma Teal.
- Autorización de SMUD para usar sus imágenes oficiales (hoy se cargan desde su CDN y la ficha lo aclara al pie).
- Descargar esas imágenes al repo cuando haya autorización: el entorno de trabajo no tiene acceso a la CDN de Shopify, así que no pude revisarlas visualmente.
- Las fundas son reconstrucciones de flyers (mejoradas con IA). Lo ideal sigue siendo fotografía de producto real sobre fondo neutro.
