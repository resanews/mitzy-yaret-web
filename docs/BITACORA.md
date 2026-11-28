# Bitácora de skills

Registro de cuándo se usó cada skill y qué cambió gracias a ella (pedido en CLAUDE.md, sección 8).

| Skill | Cuándo | Qué cambió gracias a ella |
|---|---|---|
| `impeccable` · context | Paso 2, antes de proponer | Cargó PRODUCT.md y DESIGN.md como mapa; confirmó que no había código previo ni brief de superficie. |
| `impeccable` · shape + new-work | Paso 2 | Se presentaron dos direcciones (A «Ventana de media mañana», B «Bajo la copa»). Su calibración anti-genérico («marfil + serif grande» es la estética por defecto de la IA) fue el argumento para recomendar B. El usuario eligió B y el contrato de dirección quedó en `.impeccable/surfaces/src-pages-index-astro.md`. |
| `impeccable` · concept-seed | Paso 2 | Repartió tres estructuras; como CLAUDE.md fija dos direcciones, se respetó el brief y la dirección quedó registrada como `seed: none (pinned)`. |
| `impeccable` · craft-floor | Paso 3, antes de editar | Prohibió la etiqueta sobre los títulos: «Antes Ivy Salud» pasó al header junto al nombre, no encima del H1. Obligó a tematizar selección, foco y barra de desplazamiento con la paleta. |
| `frontend-design` | Paso 2 y 3 | Reforzó usar la itálica en una sola palabra del H1 («sanar») y nada más, evitar tarjetas iguales para servicios (se hicieron filas editoriales) y evitar «→» y separadores con punto medio en botones y datos. |
| `design-taste-frontend` | Paso 2 | Checklist del primer pantallazo: decir qué se ofrece, para quién y un dato duro (precio desde $550) sin hacer scroll. |
| `gsap-core` | Paso 3 | `gsap.matchMedia()` para separar movimiento normal y `prefers-reduced-motion`. |
| `gsap-timeline` | Paso 3 | Una sola línea de tiempo orquesta la entrada del hero (titular, hojas, ventana, raíces) en vez de efectos sueltos. |
| `gsap-scrolltrigger` | Paso 3 | La raíz de «Cómo funciona» se dibuja con `scrub` y Lenis se sincroniza con `ScrollTrigger.update`. |
| `gsap-plugins` | Paso 3 | SplitText con `mask: 'lines'` para el H1 y DrawSVGPlugin para raíces. Se corrigió la coma de «sanar,» que SplitText separaba de su palabra. |
| `gsap-utils` | Paso 3 | `gsap.utils.random` para que las hojas se posen con giros y retrasos distintos, sin verse mecánicas. |
| `gsap-performance` | Paso 3 y 4 | Solo se animan transform, opacity y clip-path; `clearProps` al terminar; la entrada salta a su estado final si la pestaña está oculta. |
| `impeccable` · shot / detect | Paso 3 y 4 | Capturas a 390 × 844 y 1440 × 900. Detectaron que el botón de WhatsApp quedaba fuera del primer pantallazo en celular (se acortaron etiquetas y se redujo el titular) y que el retrato tenía techo vacío (se reencuadró). El detector solo dejó avisos de valores fuera del sistema. |
| `impeccable` · revisión final | Paso 4 | Disposición «fix»: quitar la etiqueta «1. Semilla» sobre cada paso (ahora es el pie del icono), dejar 8 emociones en escritorio y 6 en celular, H1 en 4 líneas, marca de agua del árbol sin letras, una hoja en rubor en reposo y el retrato completo dentro del pantallazo. |
| `impeccable` · critique | Paso 4 | 29/40 en heurísticas. Llevó a reducir la carga de decisiones del hero, unificar las etiquetas de los botones y que las emociones no elegidas no parezcan deshabilitadas. |
| `impeccable` · audit + `web-design-guidelines` | Paso 4 | Ver la sección de correcciones de accesibilidad y rendimiento abajo. |
| Lighthouse (móvil) | Paso 4 | Antes: Performance 95, Accessibility 97, Best Practices 100, SEO 100. Llevó a corregir el contraste del texto de preguntas frecuentes, el nombre accesible del logo, la marca de agua como elemento LCP y el CSS que bloqueaba el render. |
| `webapp-testing` | Pendiente | Todavía no se usó: las pruebas de interacción (selector de emociones, teclado, movimiento reducido) se hicieron con el navegador integrado y Chrome sin interfaz. Queda para la verificación antes de publicar, con Playwright. |

## Correcciones del Paso 4

**Revisión final de impeccable (disposición «fix»)**
- La etiqueta «1. Semilla» sobre cada paso estaba prohibida por el piso de oficio: ahora la etapa es el pie del icono.
- Emociones: 8 en escritorio y 6 en celular, en dos filas (se quitaron «Culpa» y «Soledad» del hero).
- H1 en 4 líneas en escritorio; retrato completo dentro de los 900 px.
- La marca de agua del árbol ya no lleva el anillo de letras del logo (recorte solo del árbol con máscara radial).
- Una hoja en rubor junto a «¿Qué te trae hoy?», visible sin interacción.

**Crítica (29/40)**
- La instrucción del selector se ve también en celular, y su alto queda reservado para que el botón no salte.
- Las emociones no elegidas bajan solo a 80 % de opacidad para que no parezcan deshabilitadas.
- «Dar el primer paso» pasó a «Agenda por WhatsApp», para no tener tres verbos distintos para la misma acción.

**Auditoría técnica y `web-design-guidelines`**
- Bloqueante: si el JS fallaba, el hero quedaba invisible. Ahora hay un seguro en el `<head>` (3 s) y otro en `try/finally`.
- SplitText con `autoSplit`, margen para acentos y `revert()` al terminar; las hojas ya no pelean entre transiciones CSS y GSAP.
- Bordes de campos con contraste 3:1 o más, enlaces del footer y contacto de 44 px, menú móvil con scroll propio que se cierra al salir el foco o al pasar a escritorio.
- El botón flotante usa `aria-hidden="true"` real; el menú en «Aviso de privacidad» apunta a las secciones del inicio.
- Precarga de Nunito Sans 400, CSS en línea, retrato sin `fetchpriority` y con `sizes` correcto, logos a 2x.
- Si el navegador bloquea la ventana nueva del formulario, WhatsApp se abre en la misma pestaña.

**Lighthouse móvil, después:** Performance 95, Accessibility 100, Best Practices 100, SEO 100 (CLS 0.013, TBT 10 ms). El aviso de privacidad: Accessibility 100, SEO 100.

**Sin cambiar, a propósito**
- «atención médica o psicológica» se mantiene en el aviso de constelaciones porque PRODUCT.md lo exige así; no describe a Mitzy.
- Las emociones usan `aria-pressed` (botones alternables) en vez de radios; funciona con teclado y lector de pantalla.
- La terapia de pareja sigue en $700 (PRODUCT.md), marcada `PENDIENTE` por la mención de $350.
