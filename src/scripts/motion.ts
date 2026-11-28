import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import Lenis from 'lenis';

const root = document.documentElement;
const leaves = document.querySelector<HTMLElement>('.leaves');
// Muestra el hero y habilita las transiciones CSS de las hojas cuando GSAP ya no las controla.
const reveal = () => root.classList.remove('motion-pending');
const settle = () => leaves?.classList.add('is-ready');

let lenis: Lenis | null = null;

// Anclas: se enlazan una sola vez. Con Lenis activo se desplaza suave; sin él, el navegador hace lo suyo.
document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href')!;
    if (id.length < 2 || !lenis) return;
    const target = document.querySelector<HTMLElement>(id);
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: -72, duration: 1.4 });
    history.replaceState(null, '', id);
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
    target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
  });
});

function init() {
  // `?estatico` deja la página en su estado final, sin animar (para capturas y revisión).
  if (new URLSearchParams(location.search).has('estatico')) {
    reveal();
    settle();
    return;
  }

  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);
  const mm = gsap.matchMedia();

  // Movimiento reducido: sin Lenis, sin SplitText ni parallax. El contenido aparece tal cual.
  mm.add('(prefers-reduced-motion: reduce)', () => {
    reveal();
    settle();
  });

  // Scroll suave y entrada del hero: una sola vez, sin depender del ancho de pantalla.
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis!.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // 1. Entrada de la copa: el titular sube por líneas, las hojas se posan y la ventana se abre.
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, onStart: reveal, onComplete: settle });
    const title = document.querySelector<HTMLElement>('[data-hero-title]');
    if (title) {
      SplitText.create(title, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'hero-line',
        autoSplit: true,
        onSplit(self) {
          return gsap.from(self.lines, {
            yPercent: 110,
            duration: 1.3,
            stagger: 0.12,
            ease: 'expo.out',
            onStart: reveal,
            onComplete: () => self.revert(),
          });
        },
      });
    }
    tl.from('[data-hero-fade]', { opacity: 0, y: 18, duration: 1.1, stagger: 0.12 }, 0.45)
      .from('.crown-legend', { opacity: 0, y: 12, duration: 1 }, 0.5)
      .from(
        '.leaf',
        {
          opacity: 0,
          y: () => gsap.utils.random(14, 28),
          rotate: () => gsap.utils.random(-6, 6),
          duration: 1.4,
          stagger: { each: 0.06, from: 'random' },
          ease: 'power2.out',
          clearProps: 'opacity,transform',
        },
        0.6,
      )
      .from('[data-hero-photo] .arch', { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 28px 28px)', duration: 1.6 }, 0.35)
      .from('[data-hero-photo] img', { scale: 1.75, duration: 2.2, ease: 'power2.out', clearProps: 'scale' }, 0.35)
      .from('[data-hero-roots] path', { drawSVG: '0%', duration: 1.6, stagger: 0.1, ease: 'power2.out' }, 1.2);

    // Si la página carga en una pestaña oculta, el navegador pausa las animaciones:
    // en ese caso la entrada salta a su estado final para que nada se quede invisible.
    if (document.hidden) tl.progress(1);

    // La marca de agua del árbol se queda atrás al bajar, como una copa vista desde abajo.
    gsap.to('.tree-watermark', {
      yPercent: 18,
      ease: 'none',
      scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true },
    });

    return () => {
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
    };
  });

  // 2. Raíces que crecen: la línea se dibuja con el scroll y une Semilla → Brote → Florecer.
  mm.add(
    {
      desktop: '(min-width: 981px) and (prefers-reduced-motion: no-preference)',
      mobile: '(max-width: 980px) and (prefers-reduced-motion: no-preference)',
    },
    (ctx) => {
      const { desktop } = ctx.conditions as { desktop: boolean };
      const path = document.querySelector('[data-root-path]');
      if (!path) return;
      gsap.fromTo(
        path,
        { drawSVG: '0%' },
        {
          drawSVG: '100%',
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-root-section] .steps-wrap',
            start: desktop ? 'top 65%' : 'top 80%',
            end: 'bottom 55%',
            scrub: 0.8,
          },
        },
      );
      gsap.utils.toArray<HTMLElement>('[data-root-section] .node').forEach((node) => {
        gsap.from(node, {
          scale: 0.6,
          opacity: 0,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: { trigger: node, start: 'top 72%' },
        });
      });
    },
  );
}

try {
  init();
} catch (err) {
  console.error(err);
} finally {
  // Seguro: si algo falla, el contenido nunca se queda oculto.
  window.setTimeout(() => {
    reveal();
    settle();
  }, 2500);
}
