'use client';

import { useEffect } from 'react';

/* En Safari de iPhone, las franjas de arriba y abajo toman el color del fondo.
   Se iguala al de la sección que está pasando por el borde superior. */
const colores = [
  ['contacto', '#261858'],
  ['proceso', '#F8F9F0'],
  ['trabajos', '#F0ECFF'],
  ['ayuda', '#FFFFFF'],
  ['problema', '#F8F9F0'],
  ['portada', '#6D44FB'],
];

export default function useColorDeBarras() {
  useEffect(() => {
    // Enlaces de prueba para Safari de iPhone: ?p=1 sin cambio de color; ?p=2 título de Trabajos suelto; ?p=3 nada fijo en Trabajos.
    const prueba = new URLSearchParams(window.location.search).get('p');
    if (prueba === '2') document.documentElement.dataset.p2 = '';
    if (prueba === '3') document.documentElement.dataset.p3 = '';
    if (prueba === '6') document.documentElement.dataset.p6 = '';
    if (prueba === '5') Object.assign(document.documentElement.dataset, { p3: '', p5: '' });
    if (prueba === '1') return;
    let actual = '';
    const pintar = () => {
      const alFinal = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const [, color] = alFinal
        ? colores[0]
        : colores.find(([id]) => document.getElementById(id)?.getBoundingClientRect().top <= 1) ?? colores.at(-1);
      if (color === actual) return;
      actual = color;
      document.documentElement.style.backgroundColor = color;
      document.body.style.backgroundColor = color;
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color);
    };
    window.addEventListener('scroll', pintar, { passive: true });
    window.addEventListener('resize', pintar);
    pintar();
    return () => {
      window.removeEventListener('scroll', pintar);
      window.removeEventListener('resize', pintar);
      document.documentElement.style.backgroundColor = '';
      document.body.style.backgroundColor = '';
    };
  }, []);
}
