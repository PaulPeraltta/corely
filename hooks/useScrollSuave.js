'use client';

import { useEffect } from 'react';

/* Desplazamiento suave para todos los enlaces internos. El título de la sección queda bajo la barra. */
export default function useScrollSuave() {
  useEffect(() => {
    let raf = 0;
    const parar = () => { cancelAnimationFrame(raf); raf = 0; };
    const aire = () => {
      const barra = document.querySelector('[data-barra]');
      return (barra ? barra.getBoundingClientRect().bottom : 80) + (window.matchMedia('(max-width:760px)').matches ? 12 : 24);
    };
    const alTocar = (e) => {
      const a = e.target.closest?.('a[href^="#"]');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const id = a.getAttribute('href').slice(1);
      const destino = id === 'top' ? null : document.getElementById(id);
      if (id !== 'top' && !destino) return;
      e.preventDefault();
      parar();
      if (e.detail === 0) {
        const titulo = (destino ?? document.querySelector('main'))?.querySelector('h1, h2');
        if (titulo) {
          titulo.tabIndex = -1;
          titulo.focus({ preventScroll: true });
        }
      }
      const de = window.scrollY;
      const hasta = destino
        ? Math.min(
            document.documentElement.scrollHeight - window.innerHeight,
            destino.getBoundingClientRect().top + de + (parseFloat(getComputedStyle(destino).paddingTop) || 0) - aire(),
          )
        : 0;
      const ir = (y) => window.scrollTo({ top: y, behavior: 'instant' });
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { ir(hasta); return; }
      const dur = Math.min(1300, 550 + Math.abs(hasta - de) * 0.15);
      let t0 = null;
      const paso = (ahora) => {
        if (t0 === null) t0 = ahora;
        const k = Math.min(1, (ahora - t0) / dur);
        ir(de + (hasta - de) * (1 - Math.cos(Math.PI * k)) / 2);
        raf = k < 1 ? requestAnimationFrame(paso) : 0;
      };
      raf = requestAnimationFrame(paso);
    };
    const cortes = ['wheel', 'touchstart', 'keydown'];
    cortes.forEach((n) => window.addEventListener(n, parar, { passive: true }));
    document.addEventListener('click', alTocar);
    return () => {
      parar();
      cortes.forEach((n) => window.removeEventListener(n, parar));
      document.removeEventListener('click', alTocar);
    };
  }, []);
}
