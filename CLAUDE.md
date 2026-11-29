# CLAUDE.md — Sitio web de Mitzy Yaret

Vas a diseñar y construir el sitio real de **Mitzy Yaret · Tanatología y Asesoría Emocional** (Zapopan, Jalisco). Trabaja como un director de diseño premiado que también escribe código de producción. La meta es que el sitio se sienta **hecho a mano para esta marca**, nunca como una plantilla generada por IA.

Idioma: todo el contenido visible va en **español de México**. El código, los nombres de archivo y los commits pueden ir en inglés.

## 1. Lee esto primero (en este orden)

1. `PRODUCT.md`: quién es Mitzy, a quién atiende, servicios, precios, restricciones legales y lo que **no** se debe inventar.
2. `DESIGN.md`: colores del logo y de la presentación, tipografía, concepto «Raíces y copa» y movimiento. **Es obligatorio.**
3. `docs/ESPECIFICACION_SITIO_WEB.md`: mapa del sitio, *above the fold*, desglose de secciones, SEO local, medición y objetivos.
4. `docs/ASSETS.md`: inventario de logo y fotos, y para qué sirve cada uno.

**Jerarquía cuando algo choque:** PRODUCT.md (datos del negocio) > DESIGN.md (marca) > ESPECIFICACION > cualquier skill. Las skills elevan el oficio; no cambian la paleta, la tipografía ni los datos.

## 2. Paso 0: preparar el entorno (antes de escribir código)

1. Verifica las herramientas: `node -v` (≥ 20), `git --version` y `gh auth status`. Si `gh` no tiene sesión iniciada, pídele al usuario que ejecute `gh auth login`.
2. **Instala las skills incluidas.** Están en `skills-claude/` porque no se pudieron colocar directamente en `.claude/`. Cópialas al proyecto y luego reinicia la sesión de Claude Code para que se carguen:
   ```bash
   mkdir -p .claude/skills && cp -r skills-claude/* .claude/skills/
   ```
   En PowerShell: `New-Item -ItemType Directory -Force .claude\skills; Copy-Item -Recurse -Force skills-claude\* .claude\skills\`
   Después confirma con `/skills` que aparecen impeccable, frontend-design, las 6 de GSAP, web-design-guidelines y webapp-testing. La carpeta `skills-claude/` se queda como respaldo; puedes agregarla a `.gitignore`.
3. Instala la skill que no viene incluida (son más de 1 600 archivos):
   ```bash
   npx -y skills add Leonxlnx/taste-skill --skill design-taste-frontend --agent claude-code
   ```
   Si el comando falla, sigue sin ella; impeccable y frontend-design cubren lo esencial.
4. Opcional, para tener la versión más reciente de las skills oficiales de GSAP:
   `/plugin marketplace add greensock/gsap-skills` y luego `/plugin install`.
5. La primera vez que se ejecuta, impeccable descarga su motor (`.claude/skills/impeccable/scripts/impeccable context`; en Windows sin `sh`, usa `impeccable.cmd`). Si falla, sigue sus instrucciones de modo degradado.

## 3. Paso 1: repositorio en GitHub

- Inicializa git en esta carpeta y crea un **repositorio nuevo**: `gh repo create mitzy-yaret-web --public --source=. --remote=origin`. GitHub Pages gratuito requiere un repositorio público. **Pide confirmación al usuario antes de crearlo y antes de cada `push`.**
- Commits pequeños y descriptivos. No subas `.env`, credenciales ni `node_modules`.

## 4. Paso 2: dirección de diseño (antes de construir)

1. Ejecuta `/impeccable shape` para la página de inicio. El brief ya está en PRODUCT.md y DESIGN.md: no repitas preguntas que esos archivos ya responden.
2. Propón **dos direcciones visuales** dentro de la marca (por ejemplo, «editorial sereno» frente a «inmersivo orgánico»), cada una con: composición del hero en celular y escritorio, los 2 o 3 momentos de movimiento y cómo se usan las fotos. Que el usuario elija antes de construir.
3. Revisa también `frontend-design` y, si se instaló, `design-taste-frontend`. Toma de ellas las reglas anti-genérico, no sus paletas.

## 5. Paso 3: construcción

**Stack fijo:** Astro (salida estática) + CSS propio con *custom properties* tomadas de los tokens de DESIGN.md + GSAP (ScrollTrigger, SplitText) + Lenis. Sin Tailwind ni kits de componentes. Fuentes con `@fontsource` (Cormorant Garamond y Nunito Sans). Imágenes con `astro:assets` (AVIF/WebP, `srcset`, `loading="lazy"` excepto en el hero).

Estructura sugerida:
```
src/
  layouts/Base.astro        ← <head>: SEO, JSON-LD, fuentes, GA4 (ID por variable de entorno)
  pages/index.astro         ← one-page
  pages/aviso-de-privacidad.astro
  components/               ← Header, Hero, CheckIn, Servicios, ComoFunciona, SobreMi,
                              Consultorio, Testimonios (oculto hasta tener reseñas), FAQ,
                              Contacto, CtaFinal, Footer, WhatsAppFlotante
  scripts/motion.ts         ← GSAP + Lenis, con prefers-reduced-motion
  styles/tokens.css         ← tokens de DESIGN.md
  data/negocio.ts           ← fuente única: servicios, precios, teléfono, dirección y pendientes
public/                     ← favicon y og-image generados a partir del logo
```

Reglas de contenido:
- Toma servicios, precios, dirección y teléfono **solo** de `src/data/negocio.ts`, que se llena con PRODUCT.md.
- Cada botón de WhatsApp lleva un mensaje precargado por servicio: `https://wa.me/523319152755?text=Hola%20Mitzy%2C%20me%20interesa%20agendar%20una%20sesi%C3%B3n%20de%20<servicio>`.
- Marca con `<!-- PENDIENTE: ... -->` y en `negocio.ts` (`pendiente: true`) los datos sin confirmar. No los inventes.
- Testimonios: no inventes ninguno. Deja el componente listo y oculto, o un bloque «Pronto compartiremos experiencias reales».
- Incluye el aviso de crisis en el footer: «Este servicio no sustituye la atención de urgencias. Si tú o alguien cercano está en crisis, llama a la Línea de la Vida: 800 911 2000 (24 h).»
- No uses «psicóloga», «psicología» ni «psicoterapia».

## 6. Paso 4: verificación (obligatoria antes de cada entrega)

1. **Míralo renderizado** a 390 × 844 y a 1440 × 900. Usa `impeccable shot` o la skill `webapp-testing` (Playwright) y guarda las capturas en `docs/capturas/`.
2. Ejecuta `/impeccable audit` y `/impeccable critique`, y corrige lo que encuentren.
3. Revisa con la skill `web-design-guidelines` (accesibilidad y UX).
4. Lighthouse ≥ 90 en Performance, Accessibility, Best Practices y SEO, en móvil.
5. Prueba con `prefers-reduced-motion: reduce` y con teclado.
6. Comprueba que ningún color de texto rompa el contraste AA (DESIGN.md trae los valores verificados).

## 7. Paso 5: publicación

- Workflow `.github/workflows/deploy.yml` con la acción oficial de Astro para GitHub Pages (`withastro/action` + `actions/deploy-pages`).
- En `astro.config.mjs`, ajusta `site` y `base` (`/mitzy-yaret-web`) hasta tener un dominio propio.
- Cuando esté publicado, comparte la URL y las capturas finales con el usuario para la presentación en Canva.

## 8. Skills disponibles y cuándo usarlas

**Instrucción del cliente: usa TODAS estas skills durante el proyecto y apunta al mejor resultado posible.** Cada una tiene su momento en el flujo (dirección, construcción, animación, auditoría y pruebas). No te saltes ninguna; al final, reporta en `docs/BITACORA.md` cuándo se usó cada una y qué cambió gracias a ella.

| Skill | Para qué |
|---|---|
| `impeccable` | Flujo principal: shape → new-work → audit, critique, polish, animate, typeset. Lee PRODUCT.md y DESIGN.md. |
| `frontend-design` (Anthropic) | Criterios base anti «AI slop»: tipografía con carácter y dirección estética clara. |
| `design-taste-frontend` (taste-skill, se instala en el paso 0) | Lista anti-genérico, momentos de firma y *finish gate* en navegador. |
| `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-utils`, `gsap-performance` | Animación con GSAP oficial: timelines, scroll, SplitText y rendimiento a 60 fps. |
| `web-design-guidelines` (Vercel) | Auditoría de accesibilidad y UX con más de 100 reglas. |
| `webapp-testing` (Anthropic) | Playwright: capturas, pruebas de interacción y consola. |

Créditos y licencias: `docs/SKILLS.md`.

## 9. Contexto académico

Este sitio también es el punto 4 del trabajo final de Marketing Digital (CUCEA, UdeG, Equipo 2). Al terminar, el usuario necesitará capturas limpias del *above the fold* en escritorio y celular, y una explicación breve de las decisiones de diseño para la exposición.
