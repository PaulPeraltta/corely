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
    let actual = '';
    // Safari 26 toma el color de un elemento fijo pegado al borde superior.
    const franja = document.createElement('div');
    franja.setAttribute('aria-hidden', 'true');
    franja.className = 'franjaSuperior';
    document.body.appendChild(franja);
    const pintar = () => {
      const alFinal = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const [, color] = alFinal
        ? colores[0]
        : colores.find(([id]) => document.getElementById(id)?.getBoundingClientRect().top <= 1) ?? colores.at(-1);
      if (color === actual) return;
      actual = color;
      document.documentElement.style.backgroundColor = color;
      document.body.style.backgroundColor = color;
      franja.style.backgroundColor = color;
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color);
    };
    window.addEventListener('scroll', pintar, { passive: true });
    window.addEventListener('resize', pintar);
    pintar();
    return () => {
      window.removeEventListener('scroll', pintar);
      window.removeEventListener('resize', pintar);
      franja.remove();
      document.documentElement.style.backgroundColor = '';
      document.body.style.backgroundColor = '';
    };
  }, []);
}
