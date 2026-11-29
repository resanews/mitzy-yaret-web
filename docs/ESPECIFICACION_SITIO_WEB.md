# Especificación del sitio web — Mitzy Yaret Tanatología y Asesoría Emocional

> Documento base para construir el sitio con Claude Code. Corresponde al punto 4 del trabajo final de Marketing Digital (CUCEA): desglose de la conformación de la página web, mockup y su relación con el *above the fold*.
> Los datos marcados con **[PENDIENTE]** deben confirmarse con la dueña antes de publicar.

---

## 1. Datos del negocio (fuente única de verdad)

| Campo | Valor |
|---|---|
| Nombre comercial | **Mitzy Yaret Tanatología y Asesoría Emocional** (antes *Ivy Salud*) |
| Responsable | Mitzy Yaret [PENDIENTE: nombre completo, formación, cédula o certificaciones] |
| Dirección | Alberto Román 871, Col. La Aurora, Zapopan, Jalisco (CP 45184 según la ficha de WhatsApp; Facebook dice 45180) [PENDIENTE: confirmar CP] |
| WhatsApp / teléfono | 33 1915 2755 · enlace directo: https://wa.me/523319152755 (cambiado el 29/11/2026: es el número de los flyers de servicios actuales) |
| Correo | [PENDIENTE] WhatsApp muestra info@ivysalud.com, pero el dominio ivysalud.com no carga (26/11/2026). Facebook muestra mitzyibarra94@gmail.com. Recomendación: correo con dominio nuevo. |
| Horario | Solo con cita [PENDIENTE: días y horas] |
| Modalidad | Presencial (consultorio) y en línea |
| Frecuencia | Sesiones semanales o quincenales; 60 minutos |
| Redes | Facebook: facebook.com/Mitzy.Ivianlly · Instagram: @imitzy · TikTok: @ivy.salud |
| Público atendido | Jóvenes y adultos (18+). No se atiende a menores de edad. |

### Servicios y precios (catálogo de WhatsApp Business, el más reciente)

| Servicio | Descripción corta | Precio por sesión |
|---|---|---|
| Asesoría emocional | Acompañamiento y herramientas para manejar el estrés, la ansiedad, la depresión y las crisis personales, y fortalecer el bienestar integral. | $550 MXN |
| Acompañamiento tanatológico | Apoyo empático para elaborar pérdidas, duelos y cambios profundos de vida. | $550 MXN |
| Constelaciones familiares | Sesión individual con figuras en escritorio para mirar patrones repetitivos y dinámicas del sistema familiar. Es un enfoque alternativo y complementario. | $550 MXN |
| Terapia de pareja | Sesión de 60 minutos para la pareja. | $700 MXN [PENDIENTE: el equipo mencionó $350; confirmar] |

> ✅ Precio individual confirmado por el equipo (27/11/2026): **$550**. Hay que actualizar el post de Instagram que dice $500.

> ⚠️ Nota legal y ética: el nombre nuevo usa "Asesoría emocional" en lugar de "Psicología". Usar los términos "psicóloga" o "psicoterapia" solo si se cuenta con cédula profesional. **[PENDIENTE]**

---

## 2. Objetivo del sitio

1. **Objetivo principal (conversión):** que el visitante inicie una conversación de agenda por WhatsApp o envíe el formulario de cita.
2. **Secundarios:** generar confianza (quién es Mitzy, enfoques, testimonios), resolver dudas antes del contacto (FAQ, precios, modalidad) y posicionarse en búsquedas locales ("tanatólogo en Zapopan", "acompañamiento en duelo Guadalajara", "constelaciones familiares Zapopan").
3. **KPI clave:** clics a WhatsApp + envíos de formulario = *leads*. Meta propuesta en la sección 9.

---

## 3. Arquitectura (mapa del sitio)

Sitio *one-page* (una sola página con anclas), más dos páginas legales. Es lo más realista para una microempresa: rápido, barato de mantener y enfocado en conversión.

```
/ (inicio, one-page)
├── #inicio        → Hero / above the fold
├── #servicios     → 4 servicios con precio
├── #como-funciona → 3 pasos para agendar
├── #sobre-mi      → Mitzy Yaret: historia, formación, enfoques
├── #testimonios   → reseñas reales con consentimiento
├── #preguntas     → FAQ (incluye anticipo y cancelación)
├── #contacto      → formulario + mapa + datos
/aviso-de-privacidad     (obligatorio por la LFPDPPP: el formulario recaba datos personales)
/politica-de-citas       (anticipo y cancelación) [PENDIENTE: definir el protocolo; es una debilidad del FODA]
```

**Navegación (header fijo):** Logo · Servicios · Cómo funciona · Sobre mí · Preguntas · **[Agenda tu sesión]** (botón destacado).
**Botón flotante de WhatsApp** visible en todo momento (abajo a la derecha), con el mensaje precargado.

---

## 3.1 Benchmark de referencias y concepto creativo

| Referencia | Qué hace bien | Qué tomamos (adaptado a la marca) |
|---|---|---|
| **The Fabulous** (thefabulous.co) | Hero centrado con fondos suaves; selector tipo quiz «Choose your answer» para personalizar; tarjetas blancas redondeadas; la sección «Your own human coach» humaniza; FAQ en acordeón que resuelve dudas de costo y cancelación. | Selector **«¿Qué te trae hoy?»** que recomienda un servicio; tarjetas redondeadas; FAQ con anticipo y cancelación; acento azul claro. |
| **Quabble** (quabble.app) | Fondo crema cálido, tipografía redondeada y amable, tono «joyful» y nada clínico; prueba social junto al CTA; retos como viaje por etapas (Leaf → Bud → Blossom); cuadrícula de actividades con tarjetas. | Fondo **marfil cálido** (#F4F1EA), tipografía sans redondeada (Nunito), tono cálido; el proceso **Semilla → Brote → Florecer**; servicios en tarjetas. |
| **How We Feel** (App Store / Google Play) | Check-in de emociones con burbujas de color agrupadas por energía y agrado; títulos en serif; sección oscura que hace destacar los colores; diseño premium y sereno. | Sección en azul profundo **«¿Cómo te sientes hoy?»** con burbujas de emociones por color; títulos en serif (Cormorant Garamond). |

**Concepto creativo: «Un espacio seguro para florecer».** Combina la calidez de Quabble, la personalización de Fabulous y la educación emocional de How We Feel, todo con el azul de la marca. La metáfora vegetal (semilla, brote, flor) conecta con el árbol del logotipo nuevo y con el proceso terapéutico.

**Mockup previo (solo referencia de estructura y contenido, no de estilo):** capturas en `assets/referencias/mockup-previo/`.

---

## 4. Above the fold (lo primero que se ve sin hacer scroll)

**Escritorio (1440 × 800 px), lectura en patrón Z:** logo → botón de agenda → titular → foto → CTA.

| # | Elemento | Función | Objeción que resuelve |
|---|---|---|---|
| 1 | Logo y nombre nuevo | Reconocimiento de la marca personal | «¿Quién es?» |
| 2 | Botón fijo «Agenda tu sesión» | CTA siempre visible (header sticky) | «¿Cómo agendo?» |
| 3 | Etiqueta «Antes Ivy Salud» | Conecta el rebranding con la clientela actual | «¿Es el mismo lugar?» |
| 4 | Titular H1 emocional | Propuesta de valor centrada en la persona | «¿Es para mí?» |
| 5 | Subtítulo | Qué ofrece, dónde (Zapopan) y cómo (en línea); SEO local | «¿Qué hacen y dónde?» |
| 6 | Selector «¿Qué te trae hoy?» | Personaliza y recomienda el servicio; micro-conversión | «¿Cuál servicio necesito?» |
| 7 | CTA principal «Agenda por WhatsApp» | Conversión con un clic y mensaje precargado | «¿Qué hago ahora?» |
| 8 | Señales de confianza | Desde $550 · 60 min · presencial y en línea · solo con cita | «¿Cuánto cuesta?» |
| 9 | Foto real de Mitzy | Toque humano, cercanía | «¿Puedo confiar?» |

**Móvil (390 × 844 px):** el orden pasa a ser vertical (etiqueta → H1 de 32 px → subtítulo → selector → botón océano de ancho completo). La foto baja debajo del fold para no empujar el CTA; el menú se vuelve hamburguesa y el botón flotante de WhatsApp queda siempre visible.

**Principios:** regla de los 5 segundos (qué es, si es para mí, qué hago ahora) · un solo objetivo de conversión · fricción baja (precio visible, un clic).
**KPIs del fold (GA4):** CTR del CTA principal, uso del selector (evento `quiz_select`), tasa de rebote y porcentaje de scroll al 25 %.

### Versión resumida (para referencia rápida)

Es la sección más importante, porque decide si el visitante se queda. En los ~600–700 px iniciales (escritorio) y la primera pantalla del celular (~375×667) deben aparecer:

| Elemento | Contenido propuesto | Función |
|---|---|---|
| Logo + nombre | Mitzy Yaret · Tanatología y Asesoría Emocional | Reconocimiento de marca |
| Titular (H1) | **"Un espacio seguro para sanar, comprender tus emociones y transitar tus duelos."** (frase propia de la marca, tomada de su post del 19/11/2026) | Propuesta de valor emocional |
| Subtítulo | "Acompañamiento tanatológico, asesoría emocional y constelaciones familiares. Sesiones presenciales en Zapopan o en línea desde cualquier lugar." | Qué hace, dónde y cómo |
| CTA primario | **Agenda tu sesión por WhatsApp** (botón océano #0269A4) | Conversión |
| CTA secundario | Ver servicios y precios (botón de contorno, ancla a #servicios) | Exploración |
| Indicadores de confianza | "Desde $550 por sesión · 60 min · Presencial y en línea · Atención solo con cita" | Reduce fricción y objeciones de precio |
| Imagen | Foto real de Mitzy en el consultorio (cálida, natural; no foto de banco) | Toque humano, la imagen que pide el brief |

**Relación con el mockup:** todo el sitio está diseñado para llevar al visitante del *above the fold* a la acción. Cada sección posterior responde una objeción ("¿qué ofrece?", "¿cuánto cuesta?", "¿quién es?", "¿funciona?", "¿cómo agendo?") y termina con el mismo CTA. Así el *above the fold* funciona como promesa y el resto de la página como prueba.

---

## 5. Desglose de secciones

1. **Header**: logo a la izquierda, menú a la derecha, botón "Agenda tu sesión". En el celular, menú hamburguesa y botón de WhatsApp siempre visible.
2. **Hero (#inicio)**: ver la sección 4.
2b. **Franja de confianza**: 6 años · 4 servicios · 60 min por sesión · Zapopan + en línea.
2c. **Check-in emocional (fondo océano profundo #004C97)**: «¿Cómo te sientes hoy?» con 12 burbujas de emociones por color (en tonos del degradado del logo, agrupadas por energía: ansiedad, estrés, enojo, esperanza, gratitud, tristeza, duelo, soledad, culpa, calma, alivio y confusión). CTA: «Hablemos de lo que sientes». Educa y conecta antes de vender.
3. **Servicios (#servicios)**: 4 tarjetas con ícono, nombre, 1–2 líneas, "60 min · presencial/en línea", precio y botón "Agendar este servicio" (WhatsApp con mensaje precargado: *"Hola Mitzy, me interesa agendar una sesión de [servicio]"*). Debajo, la nota: "Las constelaciones familiares son un enfoque complementario y no sustituyen la atención médica o psicológica."
4. **Cómo funciona (#como-funciona)**, sobre fondo azul claro: 3 pasos con la metáfora de crecimiento. 01 Semilla: «Escríbeme» → 02 Brote: «Elegimos tu horario» → 03 Florecer: «Tu primera sesión, a tu ritmo».
5. **Sobre mí (#sobre-mi)**: foto, historia breve, formación y certificaciones [PENDIENTE], enfoques de trabajo que ha comunicado en sus redes (Programación Neurolingüística, Logoterapia, enfoque Cognitivo-Conductual, Gestalt y Constelaciones familiares) y valores (empatía, confidencialidad, respeto a tus tiempos).
6. **Testimonios (#testimonios)**: 3 reseñas reales, con autorización y sin datos que identifiquen a la persona, y un enlace "Ver reseñas en Google". **No inventar testimonios.**
7. **Preguntas frecuentes (#preguntas)**, en acordeón: ¿Cómo es la primera sesión? · ¿Qué diferencia hay entre tanatología y asesoría emocional? · ¿Qué son las constelaciones familiares? · ¿Atienden en línea? · ¿Cuánto cuesta y cómo se paga? [PENDIENTE: métodos de pago] · ¿Piden anticipo? ¿Cuál es la política de cancelación? [PENDIENTE] · ¿Atienden a menores? (No) · ¿Es confidencial?
8. **Contacto (#contacto)**: formulario (nombre, WhatsApp, servicio, modalidad, horario preferido, casilla de aceptación del aviso de privacidad), Google Maps embebido, dirección, teléfono y horario.
9. **CTA final**: banda de color: "No tienes que atravesar los momentos difíciles en soledad." + botón de WhatsApp.
10. **Footer**: logo, enlaces a redes, aviso de privacidad, política de citas y **aviso de apoyo inmediato**: "Este servicio no sustituye la atención de urgencias. Si tú o alguien cercano está en crisis, llama a la Línea de la Vida: 800 911 2000 (24 h)" [PENDIENTE: verificar que el número siga vigente antes de publicar].

---

## 6. Identidad visual

**La fuente de verdad de la identidad visual es `DESIGN.md`, en la raíz del repositorio.** Ahí están los colores del logo nuevo (degradado turquesa → azul océano), los azules de la presentación de Canva, la tipografía Cormorant Garamond + Nunito Sans, el concepto «Raíces y copa» y las reglas de movimiento. Esta sección queda solo como resumen:

- Paleta: marfil `#F4F1EA`, tinta `#0B2A4A`, océano `#0269A4`, océano profundo `#004C97`, turquesa `#05C2D5`, azules de la plantilla `#396FBE` y `#A9CBEC`, y un toque de rubor `#E9CFC8`.
- Logo: árbol con raíces sostenido por manos (`assets/brand/`).
- Fotografía: fotos reales de Mitzy y del consultorio (`assets/fotos/`).
- Tono de voz: profesional, cálido y en segunda persona («te acompaño»). Sin promesas de «curación» ni de resultados garantizados.

---

## 7. Requisitos técnicos (para Claude Code)

- **Stack:** Astro (estático) + CSS propio + GSAP + Lenis. Sitio *one-page* responsivo y *mobile-first*.
- **Hosting gratuito:** GitHub Pages con GitHub Actions (repositorio nuevo en GitHub). Dominio propio sugerido: `mitzyyaret.com` o `mitzyyaret.com.mx` [PENDIENTE: comprar y verificar disponibilidad].
- **Formulario:** Netlify Forms o Formspree (gratis), o que el botón arme un mensaje de WhatsApp con los datos (`https://wa.me/523319152755?text=...`).
- **Agenda opcional:** Google Calendar *appointment schedules* o Calendly gratuito.
- **SEO local:**
  - `<title>`: "Tanatología y Asesoría Emocional en Zapopan | Mitzy Yaret"
  - Meta description de ~155 caracteres con servicio, ciudad y CTA.
  - Datos estructurados JSON-LD `ProfessionalService`/`LocalBusiness` (nombre, dirección, teléfono, horario, precios, `areaServed`: Zapopan, Guadalajara).
  - Un solo H1; H2 por sección; `alt` descriptivo en imágenes.
  - Enlazar el sitio desde el perfil de Google Business, Instagram y Facebook. Mantener nombre, dirección y teléfono (NAP) idénticos en todos los canales.
- **Medición:** Google Analytics 4 (eventos `click_whatsapp`, `form_submit`, `click_tel`), Meta Pixel (para la campaña del punto 11) y UTMs en los enlaces de redes.
- **Rendimiento y accesibilidad:** imágenes WebP comprimidas, Lighthouse ≥ 90, contraste AA, botones ≥ 44 px, navegación con teclado.
- **Legal:** aviso de privacidad y casilla de consentimiento en el formulario.

---

## 8. Wireframe del mockup (escritorio)

```
┌──────────────────────────────────────────────────────────────┐
│ [Logo] Mitzy Yaret     Servicios  Cómo funciona  Sobre mí  [Agenda tu sesión] │
├──────────────────────────────────────────────────────────────┤ ← ABOVE THE FOLD
│  Un espacio seguro para sanar,          ┌───────────────┐    │
│  comprender tus emociones y             │  FOTO REAL DE │    │
│  transitar tus duelos.                  │  MITZY EN EL  │    │
│  Tanatología · Asesoría emocional ·     │  CONSULTORIO  │    │
│  Constelaciones · Zapopan y en línea    └───────────────┘    │
│  [ Agenda por WhatsApp ]  ( Ver servicios )                  │
│  ✓ Desde $550  ✓ 60 min  ✓ Presencial y en línea             │
├──────────────────────────────────────────────────────────────┤
│  SERVICIOS: [Asesoría $550] [Tanatología $550] [Constelaciones $550] [Pareja $700] │
├──────────────────────────────────────────────────────────────┤
│  CÓMO FUNCIONA:  ① Escríbeme → ② Elegimos horario → ③ Tu sesión │
├──────────────────────────────────────────────────────────────┤
│  SOBRE MÍ: foto + historia + enfoques                        │
│  TESTIMONIOS (3) · PREGUNTAS FRECUENTES (acordeón)           │
│  CONTACTO: formulario | mapa                                 │
│  CTA FINAL · FOOTER (privacidad, Línea de la Vida)           │
└──────────────────────────────────────────────────────────────┘                    (💬 WhatsApp flotante)
```

---

## 9. Objetivos medibles del sitio (vinculados al punto 5)

| Objetivo | Meta propuesta | Plazo | Medición |
|---|---|---|---|
| Lanzar el sitio con dominio propio | Sitio publicado e indexado | Enero 2027 | Google Search Console |
| Generar leads | 15 contactos/mes (WhatsApp + formulario) | Mes 3 tras lanzamiento | Eventos GA4 |
| Convertir leads en citas | ≥ 30 % de los leads agenda | Mes 3 | Registro manual en una hoja de agenda |
| Reputación local | 20 reseñas en Google | 6 meses | Perfil de Google Business |
| Tráfico orgánico local | 300 visitas/mes | 6 meses | GA4 |

*Metas propuestas por el equipo como punto de partida. No hay datos históricos del sitio, así que se recalibran con el primer mes medido.*

---

## 10. Cómo se construye

El flujo de trabajo para Claude Code está en `CLAUDE.md`, en la raíz del repositorio.
