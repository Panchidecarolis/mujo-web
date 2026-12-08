# MUJO · Segunda iteración (boutique product-first)

## Longitud medida (Playwright, altura total del documento)

| Página | Antes | Después | Reducción |
|---|---|---|---|
| Home desktop (1440 px) | 14.411 px · 16 pantallas | ~3.350 px · 3,7 pantallas | −77 % |
| Home mobile (390 px) | 15.106 px · 17,9 pantallas | ~3.570 px · 4,2 pantallas | −76 % |
| Ficha seda desktop | 4.804 px | 1.494 px | −69 % |
| Ficha seda mobile | 5.493 px | 1.786 px | −67 % |

## Home: de 10 secciones a 5 bloques
1. **Hero**: titular, una línea que dice qué se vende, CTA «Descubrir productos» y la pila de fundas recortada.
2. **Nuestros productos**: las dos tarjetas juntas. El color cambia la foto con un crossfade sobre el mismo lienzo. El hover revela la foto de uso con una máscara circular que sigue al cursor.
3. **Nuestra esencia**: una foto y unas 50 palabras con la referencia a Mujō.
4. **Diferenciales**: cuatro, en una franja.
5. **Contacto** y footer compacto.

**Eliminadas:**
- Filosofía.
- Dos rituales.
- Experiencia de color de seda, que pasó a las tarjetas y a la ficha.
- Sensory scroll sticky.
- Beneficios de la seda, que ya están en la ficha.
- Universo SMUD, con hotspots y secuencia de uso.
- «Pocas cosas, bien elegidas».
- Rituales diarios con marquesina.
- Banda de contacto duplicada.

## Navegación
- El menú queda en Productos, Nuestra esencia y Contacto.
- **Productos** abre un menú chico con las dos fichas.
- **Nuestra esencia** y **Contacto** llevan a su bloque de la home.
- Se eliminaron catálogo, colecciones, esencia, contacto y FAQ como páginas. Sus URLs viejas abren la home en el bloque que corresponde.
- Las preguntas frecuentes pasaron a un acordeón dentro de cada ficha.

## Fichas
- Base siempre neutra: se eliminaron el modo oscuro y la columna de color.
- Galería con escenario fijo. Las variantes se apilan y cambian por crossfade, así que no hay saltos de escala.
- Miniaturas en desktop y swipe con puntos en mobile.
- Un solo CTA, «Consultar por WhatsApp». Se eliminó la vista previa del mensaje y el botón duplicado.
- Acordeones: Descripción, Especificaciones, Cuidados o Modo de uso, y Preguntas frecuentes.
- Abajo, un único enlace al otro producto.

## Recursos
- **Fundas:** se subió la resolución 4× con Real-ESRGAN y se quitó el fondo con rembg (isnet), con canal alfa real (PNG). Las cuatro variantes comparten el mismo lienzo (1503 × 908) con el producto centrado. La pila también es PNG transparente (1445 × 1289).
- **Ambiente y detalle de seda:** se subió la resolución 2×.
- **SMUD:** se usan las imágenes oficiales por color de trysmud.com (CDN de Shopify):
  - Negro: 77, 84, 83 y 80.
  - Rosa: 70, 76, 75 y 72.
  - Lavanda: se usa la variante oficial «Original» (1_ed42, 3_1 y 8).
- Se eliminaron los fotogramas y los videos del cliente.
