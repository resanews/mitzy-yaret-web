# Cómo retomar el proyecto

Guía para continuar desde cero, con este repositorio como **única copia** del proyecto (la copia local de la laptop se borró el 15/12/2026).

## 1. Estado actual (15/12/2026)

- **Sitio publicado:** https://resanews.github.io/mitzy-yaret-web/ (GitHub Pages, se publica solo con cada push a `main`).
- **Rama principal:** `main`. Las ramas `feat/inicio-bajo-la-copa` (PR #1) y `feat/flyers-servicios` (PR #2) ya están fusionadas, así que se pueden borrar.
- **Dirección de diseño elegida:** «Bajo la copa» (ver `.impeccable/surfaces/src-pages-index-astro.md`).
- **Verificación hecha:** Lighthouse móvil 95 / 100 / 100 / 100, auditoría y crítica de impeccable. El detalle está en `docs/BITACORA.md`.
- **Compila sin errores:** `npm ci && npm run build` funciona con Node 22 (probado el 15/12/2026).

## 2. Volver a tenerlo en una computadora

```bash
git clone https://github.com/resanews/mitzy-yaret-web.git
cd mitzy-yaret-web
npm ci            # instala dependencias (Node 20 o superior)
npm run dev       # http://localhost:4321/mitzy-yaret-web
npm run build     # genera dist/
```

Para seguir con Claude Code: abre la carpeta, ejecuta `claude` y escribe **«Lee CLAUDE.md y RETOMAR.md y continúa con los pendientes.»**

**Skills.** Las de `.claude/skills/` ya vienen en el repo y se cargan solas. Solo falta reinstalar una (no se sube porque pesa 39 MB):

```bash
npx -y skills add Leonxlnx/taste-skill --skill design-taste-frontend --agent claude-code
```

La carpeta de respaldo `skills-claude/` que menciona CLAUDE.md (Paso 0) ya no existe ni hace falta: su contenido es `.claude/skills/`.

**Google Analytics.** El ID de GA4 se toma de la variable del repositorio `PUBLIC_GA_ID` (Settings → Secrets and variables → Actions → Variables). Para probarlo en local, crea un `.env` con `PUBLIC_GA_ID=G-XXXX` (no se sube a GitHub).

## 3. Mapa del repositorio

| Ruta | Qué es |
|---|---|
| `CLAUDE.md` | Instrucciones y flujo de trabajo para Claude Code |
| `PRODUCT.md` | Datos del negocio, servicios, precios y restricciones (manda sobre todo lo demás) |
| `DESIGN.md` | Identidad visual: colores del logo, tipografías, movimiento |
| `src/data/negocio.ts` | **Fuente única** de servicios, precios, teléfono, dirección y pendientes del sitio |
| `src/components/` | Secciones de la página (Hero, Servicios, Cómo funciona, Sobre mí, FAQ, Contacto…) |
| `src/scripts/motion.ts` | Animación con GSAP + Lenis (respeta `prefers-reduced-motion`) |
| `src/styles/tokens.css` | Tokens de color y tipografía |
| `docs/ESPECIFICACION_SITIO_WEB.md` | Arquitectura, *above the fold*, SEO, medición y objetivos |
| `docs/BITACORA.md` | Qué skill se usó, cuándo y qué cambió |
| `docs/capturas/` | Capturas del sitio en celular (390 × 844) y escritorio (1440 × 900) para la presentación |
| `docs/empresa/` | Material de la empresa y de la materia (brief y avance del trabajo final) |
| `assets/` | Logo, fotos reales de Mitzy y referencias (catálogo de WhatsApp, mockup previo) |
| `.github/workflows/deploy.yml` | Publicación automática en GitHub Pages |

## 4. Contexto académico

- Materia: Marketing Digital, CUCEA (UdeG), **Equipo 2**. Empresa: Ivy Salud, renombrada **Mitzy Yaret Tanatología y Asesoría Emocional**.
- A Raúl le tocan los puntos **1** (introducción e historia), **2** (FODA digital), **4** (desglose de la página web, mockup y *above the fold*) y **5** (objetivos y segmento de mercado), además de construir el sitio.
- Presentación en Canva con la plantilla «Blue Modern Simple Thesis Defense Presentation». El sitio y la presentación comparten paleta (logo + plantilla).
- Mockup previo de alta fidelidad (artifact de Claude): https://claude.ai/artifact/6YL1CYMtUCB5WUz8v176jD
- Material de referencia en `docs/empresa/`: `Brief_Ivy_Salud_Grupo2.pdf` y `Avance_trabajo_final_Equipo2.pdf`. También están en el Project de Claude «Proyecto Final Mkt Digital - Ivy Salud».

## 5. Pendientes

**Datos del negocio por confirmar con Mitzy** (marcados `pendiente: true` en `src/data/negocio.ts` y `<!-- PENDIENTE -->` en los componentes; no se inventan):

- Nombre completo, formación, certificaciones y cédula.
- Código postal: 45184 (WhatsApp) o 45180 (Facebook).
- Días y horas de atención (hoy dice «Solo con cita»).
- Métodos de pago, anticipo y política de cancelación.
- Correo oficial y dominio propio (`mitzyyaret.com` o `.com.mx`).
- Vigencia de la Línea de la Vida (800 911 2000).
- Precio de terapia de pareja: $700 según PRODUCT.md; hubo una mención de $350.
- Testimonios reales con autorización (el componente está listo y oculto).

**Teléfono:** el sitio usa **33 1915 2755** (el de los flyers, PR #2). La especificación antigua del Project dice 33 2905 1985; el bueno es el del sitio.

**Técnicos:**
- Pruebas de interacción con la skill `webapp-testing` (Playwright): pendiente según la bitácora.
- Cuando haya dominio: cambiar `site` y `base` en `astro.config.mjs` y configurar el dominio en GitHub Pages.
- Agregar `PUBLIC_GA_ID` cuando exista la propiedad de GA4.

**Respaldo:** revisar la PC de escritorio y subir aquí cualquier archivo del proyecto o de la empresa que no esté en el repo (fotos nuevas, versiones del logo, la presentación exportada, documentos del equipo). Material pesado o privado (por ejemplo, datos personales de clientes) **no** se sube: el repositorio es público.
