'use client';

import { useEffect } from 'react';

/* Imita "position: sticky" moviendo con transform: en Safari de iPhone, los elementos
   sticky dejaban trabado el color de la zona de la Dynamic Island. (Prueba ?p=4.) */
export default function useApilado(ref) {
  useEffect(() => {
    const mazo = ref.current;
    if (!mazo || new URLSearchParams(window.location.search).get('p') !== '4') return;
    const movil = window.matchMedia('(max-width: 760px)');
    mazo.dataset.apilado = '';
    const [titulo, pila] = mazo.children;
    const piezas = [[titulo, mazo, 76], ...[...pila.children].map((t, i) => [t, pila, 190 + i * 24])];
    // Con animaciones ligadas al scroll el navegador mueve las piezas solo, sin retraso.
    const nativo = CSS.supports('animation-timeline: scroll()');
    let raf = 0;

    const soltar = (el) => {
      el.style.transform = '';
      el.style.animation = '';
      el.style.animationTimeline = '';
      el.style.animationRange = '';
      el.getAnimations().filter((a) => a.id === 'apilado').forEach((a) => a.cancel());
    };

    // Posición en la página sin contar lo que ya se haya movido la pieza.
    const medir = (el, caja, tope) => {
      const r = el.getBoundingClientRect();
      const movido = new DOMMatrix(getComputedStyle(el).transform).m42;
      const arriba = r.top - movido;
      const margen = parseFloat(getComputedStyle(el).marginBottom);
      const libre = Math.max(0, caja.getBoundingClientRect().bottom - (arriba + r.height + margen));
      return { arriba, libre, desde: arriba + window.scrollY - tope };
    };

    const pintar = () => {
      raf = 0;
      for (const [el, caja, tope] of piezas) {
        if (!movil.matches) { soltar(el); continue; }
        const { arriba, libre, desde } = medir(el, caja, tope);
        if (nativo) {
          el.style.setProperty('--recorrido', `${libre}px`);
          el.style.animation = 'apilar linear both';
          el.style.animationTimeline = 'scroll(root)';
          el.style.animationRange = `${desde}px ${desde + libre}px`;
        } else {
          el.style.transform = `translateY(${Math.max(0, Math.min(tope - arriba, libre))}px)`;
        }
      }
    };
    const pedir = () => { if (!raf) raf = requestAnimationFrame(pintar); };

    // Si algo cambia de alto más arriba (el acordeón, las fuentes), hay que volver a medir.
    const observador = new ResizeObserver(pedir);
    observador.observe(document.body);
    window.addEventListener('resize', pedir);
    if (!nativo) window.addEventListener('scroll', pedir, { passive: true });
    pedir();
    return () => {
      cancelAnimationFrame(raf);
      observador.disconnect();
      window.removeEventListener('scroll', pedir);
      window.removeEventListener('resize', pedir);
      delete mazo.dataset.apilado;
      piezas.forEach(([el]) => soltar(el));
    };
  }, [ref]);
}
