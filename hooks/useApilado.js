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
    let raf = 0;

    const pintar = () => {
      raf = 0;
      for (const [el, caja, tope] of piezas) {
        if (!movil.matches) { el.style.transform = ''; continue; }
        const previo = Number(el.dataset.y || 0);
        const r = el.getBoundingClientRect();
        const arriba = r.top - previo;
        const margen = parseFloat(getComputedStyle(el).marginBottom);
        const libre = caja.getBoundingClientRect().bottom - (arriba + r.height + margen);
        const y = Math.max(0, Math.min(tope - arriba, libre));
        el.dataset.y = y;
        el.style.transform = `translateY(${y}px)`;
      }
    };
    const pedir = () => { if (!raf) raf = requestAnimationFrame(pintar); };

    window.addEventListener('scroll', pedir, { passive: true });
    window.addEventListener('resize', pedir);
    pedir();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', pedir);
      window.removeEventListener('resize', pedir);
      delete mazo.dataset.apilado;
      piezas.forEach(([el]) => { el.style.transform = ''; delete el.dataset.y; });
    };
  }, [ref]);
}
