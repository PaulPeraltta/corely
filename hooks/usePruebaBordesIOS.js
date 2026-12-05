'use client';

import { useEffect } from 'react';

/* PRUEBA (opción B), solo iPhone: deja un tramo violeta por encima del inicio y abre
   la página ya desplazada, para ver si Safari dibuja el aro detrás de la barra de estado. */
const EXTRA = 90;

export default function usePruebaBordesIOS() {
  useEffect(() => {
    const iphone = CSS.supports('-webkit-touch-callout', 'none') && window.matchMedia('(max-width: 760px)').matches;
    if (!iphone || window.location.hash) return;
    const raiz = document.documentElement;
    raiz.dataset.pruebaBordes = '';
    const t = setTimeout(() => {
      if (window.scrollY < 5) window.scrollTo({ top: EXTRA, behavior: 'instant' });
    }, 300);
    return () => {
      clearTimeout(t);
      delete raiz.dataset.pruebaBordes;
    };
  }, []);
}
