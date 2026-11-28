# Skills del proyecto: origen y licencias

Se seleccionaron a partir de rankings y foros de 2026 sobre las skills de Claude Code que evitan el diseño «genérico de IA», más las oficiales de animación. Se descargaron el 27/11/2026 en `skills-claude/`. Claude Code las copia a `.claude/skills/` en el Paso 0 de CLAUDE.md.

| Skill | Repositorio (commit) | Licencia | Incluida |
|---|---|---|---|
| impeccable (v4.11.1) | github.com/pbakaus/impeccable (`2fc5e14`) | Apache 2.0 | Sí |
| frontend-design | github.com/anthropics/skills (`e4bb5d9`) | Ver LICENSE.txt | Sí |
| webapp-testing | github.com/anthropics/skills (`e4bb5d9`) | Ver LICENSE.txt | Sí |
| gsap-core, gsap-timeline, gsap-scrolltrigger, gsap-plugins, gsap-utils, gsap-performance | github.com/greensock/gsap-skills (`aed9cfd`) | MIT | Sí |
| web-design-guidelines | github.com/vercel-labs/agent-skills (`5a37a63`) | Del repositorio | Sí |
| design-taste-frontend (taste-skill) | github.com/Leonxlnx/taste-skill | MIT | No (pesa 40 MB). Se instala en el paso 0 de CLAUDE.md |

Se descartaron a propósito las variantes para React o Next.js (gsap-react, gsap-frameworks, react-best-practices), porque el stack es Astro con JS ligero, y otras skills de diseño que se solapan (web-design-engineer, awwwards-landing-page) para evitar instrucciones contradictorias.

Para actualizarlas: `npx skills add <repo> --skill <nombre> --agent claude-code`.
