# Decisiones y pendientes (tercera iteración, 08/12/2026)

## Definitivo (decidido por el cliente)

- Producto 2: **Sakura**, borrador de vello de cristal. Sin marca de terceros en la web.
- Paleta: rosa Dior #D6A9B0, rosa sakura #F2DFE2, marfil #F8F3EB (dominantes); verde agua #819C99 y terracota koi #B96C52 como acentos; grafito #302D2B.
- Sistema gráfico: carpas koi, sakura de cinco pétalos y ondas, como recurso secundario. El logotipo MUJO sigue siendo la identidad principal.
- Home en cuatro bloques: hero de marca con estanque animado · filosofía · productos · contacto.
- Navegación: Nuestra esencia / Productos / Contacto.
- Sin carrito, pagos ni login. Consultas por WhatsApp +54 9 2914 44-0014 con mensaje por producto y color.

## A validar con el cliente

| Tema | Hoy en la web | Dónde se cambia |
|---|---|---|
| Colores de Sakura | Lavanda, Negro, Rosa (los de las portadas) | `src/data/products.ts` → `sakura.variants` |
| Medidas, peso y materiales de Sakura | «A confirmar» en especificaciones | `sakura.specs` |
| Modo de uso y zonas recomendadas de Sakura | «Te lo compartimos por WhatsApp» | `sakura.usage` / `sakura.faq` |
| Vista del cristal de Sakura | Cuadro de video ampliado (calidad limitada) | `images/sakura/*-cristal.webp` |
| Datos de la funda (cierre, origen, cuidados) | «A confirmar» | `silk.specs`, `silk.care` |
| Copy de la filosofía | Versión condensada del texto guía | `src/pages/Home.tsx` → `Philosophy` |
| Logotipo | Reconstrucción tipográfica | `src/components/Brand.tsx` |
| Dominio | mujo.com.ar (supuesto) | `src/config/site.ts`, `public/sitemap.xml` |
| Envíos, Instagram, email | No se muestran | `src/config/site.ts` |

## Material que mejora la web

- Fotos de estudio de Sakura: cara de cristal y carcasa por color, y el empaque «Sakura».
- Logotipo MUJO en vector.
- Fotos reales de la funda por color (ver `FOTOGRAFIA.md`).
