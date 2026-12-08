# QA de la v0.1

Probado el 08/12/2026 con Chrome (headless, `playwright-core`) sobre el build de preview y el de producción.

## Automático

- `npm run lint` y `npm run typecheck`: sin errores ni advertencias.
- `npm run build` y `npm run build:preview`: OK.
- 9 rutas × 6 anchos (375, 390, 768, 1024, 1440, 1920): sin errores de consola, sin requests fallidos,
  sin imágenes rotas y sin desborde horizontal (`scripts/qa.mjs`).
- Build de producción con rutas limpias: acceso directo a `/colecciones/descanso`, `/productos/smud-borrador-de-vello`,
  404 propio, navegación y botón «atrás» del navegador.

## Interacciones verificadas (`scripts/interact.mjs`)

- Mega menú (hover y clic, cierre con Escape), menú mobile animado y navegación desde él.
- Panel «Dos rituales» que se expande con hover y cambia de imagen.
- Selector de color de la home: cambia foto, nombre, color ambiental (Negro pasa a fondo oscuro) y mensaje de WhatsApp.
- Tarjeta de catálogo: el color elegido se mantiene al abrir la ficha.
- Ficha: selector de variantes, mensaje dinámico, galería, lightbox con flechas de teclado y zoom, barra fija de consulta en mobile.
- Reduced motion: el contenido queda visible sin animaciones.

Mensajes generados (ejemplos reales del test):

```
Hola, MUJO. Me interesa la funda de almohada de seda natural de 22 momme, en color Negro. Quisiera consultar precio y disponibilidad.
Hola, MUJO. Me interesa el borrador de vello SMUD, en color Rosa. Quisiera conocer más sobre el producto, su precio y disponibilidad.
```

## No probado

- Safari e iOS reales, Firefox y Android físicos (sólo emulación de Chrome mobile).
- Apertura real de WhatsApp (se verificó la URL generada, no el envío).
- Lighthouse / Core Web Vitals.
