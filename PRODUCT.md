# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (salida 100 % estática) + CSS propio con variables (sin Tailwind ni librerías de componentes) + GSAP (ScrollTrigger, SplitText) + Lenis para scroll suave. Repositorio en GitHub; publicación con GitHub Pages mediante GitHub Actions. Decisión del cliente: el sitio vive en un repositorio nuevo de GitHub.

## Users

Personas jóvenes y adultas (18 años o más) de la Zona Metropolitana de Guadalajara, sobre todo Zapopan, que atraviesan un duelo (la muerte de alguien, una separación, una pérdida), ansiedad, estrés, crisis personales, patrones familiares repetitivos o conflictos de pareja. Suelen llegar desde el celular, por Instagram, Facebook, TikTok o una búsqueda en Google, a menudo de noche y con la emoción a flor de piel. Su tarea: entender si este espacio es para ellas, cuánto cuesta y cómo agendar sin fricción. No se atiende a menores de edad.

## Product Purpose

Sitio *one-page* de **Mitzy Yaret Tanatología y Asesoría Emocional** (antes *Ivy Salud*). Objetivo principal: que la persona inicie una conversación de agenda por WhatsApp o envíe el formulario de cita (eso es un *lead*). Objetivos secundarios: generar confianza (quién es Mitzy, cómo trabaja, el consultorio), resolver dudas antes del contacto (precios, modalidad, primera sesión) y posicionarse en búsquedas locales («tanatólogo en Zapopan», «acompañamiento en duelo Guadalajara», «constelaciones familiares Zapopan»).

Éxito: 15 leads al mes al tercer mes y al menos 30 % de ellos convertidos en cita (detalle en `docs/ESPECIFICACION_SITIO_WEB.md`, sección 9).

## Positioning

Acompañamiento personal, cálido y sin juicios, con una sola profesional: Mitzy Yaret. Combina tanatología, asesoría emocional y constelaciones familiares en un consultorio propio en Zapopan o en línea. No es una clínica ni una app: es una persona real, con su consultorio real, que te recibe a tu ritmo.

## Operating Context

- Agenda solo con cita, por WhatsApp (33 2905 1985, `https://wa.me/523329051985`).
- Sesiones de 60 minutos, semanales o quincenales, presenciales o en línea.
- Consultorio: Alberto Román 871, Col. La Aurora, Zapopan, Jalisco.
- Sitio que forma parte del trabajo final de Marketing Digital (CUCEA, Universidad de Guadalajara) y que también se usará de verdad.

## Capabilities and Constraints

Servicios y precios (catálogo de WhatsApp Business, el más reciente). **No inventar otros servicios ni precios.**

| Servicio | Precio por sesión |
|---|---|
| Asesoría emocional | $550 MXN |
| Acompañamiento tanatológico | $550 MXN |
| Constelaciones familiares (individual, con figuras en escritorio) | $550 MXN |
| Terapia de pareja | $700 MXN |

Datos sin confirmar (marcar en el código con `<!-- PENDIENTE -->` y no inventarlos):
- Precio individual: Instagram dice $500 y WhatsApp $550. Usar $550 hasta que se confirme.
- Nombre completo, formación, certificaciones y cédula de Mitzy.
- Horario de atención, código postal (45184 o 45180), métodos de pago, anticipo y política de cancelación, año de inicio.
- Dominio y correo propios.

Restricción legal y ética: no usar las palabras «psicóloga», «psicología» ni «psicoterapia» mientras no se confirme la cédula profesional. Las constelaciones familiares se presentan como enfoque complementario que no sustituye la atención médica ni psicológica. Sin promesas de «curación» ni de resultados garantizados.

## Brand Commitments

- Nombre: **Mitzy Yaret** · Tanatología y Asesoría Emocional. Etiqueta de transición: «Antes Ivy Salud».
- Logo oficial: árbol con raíces sostenido por dos manos, rodeado por «Tanatología» y «Asesoría emocional», sobre un degradado turquesa → azul profundo (`assets/brand/`).
- Los colores del sitio salen del logo y de la presentación de Canva del proyecto (ver DESIGN.md). Esta decisión del cliente es obligatoria.
- Frase de marca (de su propio post del 19/11/2026): «Un espacio seguro para sanar, comprender tus emociones y transitar tus duelos.»
- Voz: profesional, cálida, en segunda persona y en español de México («te acompaño», «a tu ritmo»). Cero tecnicismos clínicos fríos y cero frases de IA genéricas («transforma tu vida», «potencia tu bienestar»).

## Evidence on Hand

- Fotos reales en `assets/fotos/`: Mitzy en su escritorio (horizontal y vertical, con diplomas al fondo), el consultorio con sillones color marfil y planta, dos escenas de sesión y un retrato con arte rosa y dorado para redes.
- Logo en `assets/brand/`: original, recorte cuadrado y versiones del símbolo en blanco y en azul con fondo transparente.
- Catálogo de servicios en `assets/referencias/contexto-negocio/`.
- Mockup previo y análisis del *above the fold* en `assets/referencias/mockup-previo/`: sirven de referencia de estructura y contenido, **no de estilo final**.
- **No hay testimonios ni reseñas reales todavía.** No inventarlos: dejar la sección preparada y oculta, o con un aviso de «Próximamente», hasta tener reseñas autorizadas.
- Las personas que aparecen como consultantes en las fotos de sesión deben haber autorizado su imagen. No describirlas como pacientes reales.

## Product Principles

1. **Primero la persona, luego el servicio.** Cada sección responde una duda o una emoción antes de pedir el contacto.
2. **Un solo camino a la acción.** WhatsApp con mensaje precargado es la conversión principal y siempre está a un toque.
3. **Honestidad radical.** Precios visibles, datos pendientes marcados, nada de testimonios ni credenciales inventadas.
4. **Calma, no espectáculo.** El movimiento acompaña y respira, nunca acelera ni distrae a alguien que llega con dolor.
5. **Local y humano.** Zapopan, el consultorio real y la cara de Mitzy pesan más que cualquier ilustración.

## Accessibility & Inclusion

WCAG 2.2 AA: contraste mínimo 4.5:1 en texto, áreas táctiles de al menos 44 px, navegación completa con teclado y foco visible. Respetar `prefers-reduced-motion`: sin parallax ni scroll suave, y transiciones solo de opacidad. El sitio debe funcionar con datos móviles lentos (imágenes AVIF/WebP y fuentes con `font-display: swap`). Incluir un aviso de apoyo en crisis con la Línea de la Vida (800 911 2000, 24 h) y verificar el número antes de publicar.
