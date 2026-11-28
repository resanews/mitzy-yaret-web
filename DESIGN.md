---
name: Mitzy Yaret · Tanatología y Asesoría Emocional
description: Un espacio seguro para sanar, comprender tus emociones y transitar tus duelos.
colors:
  ocean-deep: "#004C97"
  ocean: "#0269A4"
  lagoon: "#0185B6"
  teal-light: "#05C2D5"
  ink: "#0B2A4A"
  ink-soft: "#5B6B7C"
  ivory: "#F4F1EA"
  ivory-deep: "#E9E3D8"
  mist: "#F1F6FC"
  sky-soft: "#A9CBEC"
  slide-blue: "#396FBE"
  blush: "#E9CFC8"
  white: "#FFFFFF"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.01em"
  eyebrow:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontWeight: 500
    letterSpacing: "0.18em"
  body:
    fontFamily: "Nunito Sans, system-ui, sans-serif"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  pill: "999px"
  arch: "999px 999px 28px 28px"
  card: "28px"
components:
  button-primary:
    backgroundColor: "{colors.ocean}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "18px 32px"
  button-primary-hover:
    backgroundColor: "{colors.ocean-deep}"
  button-secondary:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.ocean-deep}"
    rounded: "{rounded.pill}"
---

# Design System: Mitzy Yaret

> Este archivo fija lo **innegociable de la marca**: colores, tipografía y símbolo. Layout, componentes y coreografía de movimiento quedan abiertos para que `/impeccable` (new-work) los desarrolle **respetando estos tokens**. Si una skill propone otra paleta o tipografía, gana este archivo.

## Overview

**Concepto: «Raíces y copa».** El logo es un árbol con raíces que dos manos sostienen. El sitio cuenta esa misma historia: arriba, la copa (la calma y la luz que buscas); abajo, las raíces (lo que se trabaja en sesión); y siempre, unas manos que acompañan. La atmósfera es la de **un consultorio luminoso a media mañana**: paredes marfil, sillones claros, una planta, y el azul del logo como el agua o el cielo que entra por la ventana. Es sereno y editorial, no clínico ni de «app de bienestar».

Mundos de referencia (de los que se toma el *sentido*, no la copia):
- **How We Feel**: el check-in emocional y la elegancia de los títulos en serif.
- **Quabble**: la calidez y el proceso como crecimiento (semilla → brote → florecer).
- **The Fabulous**: la personalización con un selector «¿Qué te trae hoy?».

Modo del sitio: **Persuade**, con la contención propia de un tema sensible. Ambición alta en el oficio y baja en el ruido.

## Colors

Las fuentes son el **logo** (degradado turquesa → azul océano sobre fondo marfil) y la **plantilla de Canva** de la presentación (azules `#396FBE` y `#A9CBEC`, y fondo `#F1F6FC`). Los neutros cálidos salen de las fotos del consultorio.

### Primary
- **Océano** `#0269A4`: botones primarios y enlaces. Con texto blanco da 5.9:1.
- **Océano profundo** `#004C97`: el tono final del degradado del logo. Sirve para el hover, las secciones de inmersión (check-in, CTA final, footer) y los títulos sobre marfil (7.5:1).
- **Degradado de firma**: `linear-gradient(115deg, #05C2D5 0%, #0185B6 45%, #004C97 100%)`, el mismo del logo. Se usa en **una o dos superficies grandes como máximo** (CTA final o bloque de inmersión) y en detalles finos (líneas de raíz, subrayados). Nunca en el fondo de todo el sitio ni en cada tarjeta.

### Secondary
- **Turquesa claro** `#05C2D5`: solo acentos, iconos y elementos decorativos. **Nunca** con texto blanco encima (2.2:1); si lleva texto, que sea tinta `#0B2A4A`.
- **Laguna** `#0185B6`: decorativo y texto grande (≥ 24 px). En texto chico sobre marfil no alcanza AA.
- Azules de la presentación (`#396FBE` y `#A9CBEC`) para dar continuidad con la exposición en clase: bordes, chips, ilustración de raíces y estados.

### Neutral
- **Marfil** `#F4F1EA`: el fondo dominante, cálido como el consultorio y el papel del logo. Variante más profunda `#E9E3D8` para alternar secciones.
- **Bruma** `#F1F6FC`: el fondo de la plantilla de Canva. Para secciones frías puntuales.
- **Tinta** `#0B2A4A`: texto principal (12.9:1 sobre marfil). **Tinta suave** `#5B6B7C`: texto secundario (4.85:1).
- **Rubor** `#E9CFC8`: el rosa de la blusa de Mitzy y del arte de redes. Úsalo como mucho en una o dos pinceladas (un subrayado, una hoja), para dar calidez humana.

### Named Rules
- **Regla del 70/20/10**: 70 % marfil y bruma, 20 % tinta y océano, 10 % degradado y turquesa.
- **Sin morados ni neones.** Sin el degradado azul-morado típico de la IA.

## Typography

- **Display: Cormorant Garamond** (500/600, con itálica). Es la serif clásica del logo («Mitzy Yaret», «TANATOLOGÍA»). Úsala en titulares grandes, con interlineado cerrado y tamaños generosos (`clamp(2.75rem, 7vw, 6.5rem)` en el H1). La itálica sirve para una palabra emocional por titular (por ejemplo «*sanar*»).
- **Eyebrow / etiquetas:** Cormorant Garamond en versalitas o mayúsculas con tracking amplio (0.18em), como las letras curvas del logo.
- **Cuerpo: Nunito Sans** (400/600/700): humanista, redonda y muy legible en celular. 17–18 px de base y un máximo de 65 caracteres por línea.
- Prohibido: Inter, Roboto, Arial, Space Grotesk, Poppins y Montserrat.
- Fuentes autoalojadas (`@fontsource`) con `font-display: swap` y precarga de la display.

## Layout

Por definir en new-work. Reglas fijas:
- *Mobile-first*: la mayoría de las visitas llegan desde redes en el celular.
- Que **no** sea la plantilla «hero centrado + 3 tarjetas iguales + testimonios + CTA». Usa composiciones asimétricas y editoriales, con la foto real como protagonista y un ritmo amplio de espacios.
- En celular, el *above the fold* debe mostrar titular, subtítulo y CTA de WhatsApp (el análisis previo está en `docs/ESPECIFICACION_SITIO_WEB.md`, sección 4).

## Shapes

- **Arco**: la forma de firma para las fotos de Mitzy y del consultorio (`border-radius: 999px 999px 28px 28px`), como una ventana o la silueta de la copa del árbol.
- Botones en forma de píldora; tarjetas de 28 px de radio, usadas con moderación.
- **Hojas** del logo como partícula y viñeta, y **raíces** como línea SVG que se dibuja con el scroll para conectar las secciones.

## Motion

- Biblioteca: **GSAP** (ScrollTrigger, SplitText, DrawSVG o similar si está disponible) y **Lenis** para el scroll suave.
- Carácter: lento, orgánico, que respire. Curvas `power2.out` o `expo.out` de 0.8–1.4 s. Nada de rebotes, sacudidas ni rotaciones gratuitas.
- Momentos de firma (máximo 2 o 3, bien hechos):
  1. **Entrada del hero**: el titular aparece por líneas (SplitText) mientras la foto en arco se revela de abajo hacia arriba.
  2. **Raíces que crecen**: una línea SVG en tono océano se dibuja con el scroll y une «Cómo funciona» (semilla → brote → florecer).
  3. **Check-in «¿Cómo te sientes hoy?»**: burbujas que flotan con suavidad; al tocar una emoción se muestra una frase de acompañamiento y el servicio sugerido.
- Microinteracciones discretas: el botón de WhatsApp «respira» (escala 1 → 1.03), con hover magnético solo en escritorio.
- `prefers-reduced-motion`: se desactivan Lenis, el parallax y SplitText, y todo queda en fundidos de opacidad.

## Do's and Don'ts

### Do:
- Usa las fotos reales de `assets/fotos/` como protagonistas, recortadas en arco y con tratamiento cálido.
- Usa el símbolo del árbol (`logo-mitzy-yaret-*-transparente.png`) como marca de agua sutil o elemento de transición.
- Escribe como Mitzy habla: segunda persona, frases cortas, calma.
- Deja respirar: secciones con mucho aire y una idea por pantalla.

### Don't:
- No uses fotos de stock, ilustraciones 3D genéricas, *blobs* flotantes ni glassmorphism.
- No uses emojis como iconos.
- No inventes testimonios, credenciales, cifras («+500 pacientes») ni servicios.
- No pongas texto blanco sobre turquesa claro.
- No hagas animaciones rápidas ni efectos «tech» (partículas neón, *glitch*, cursores exagerados): la persona puede estar en duelo.
