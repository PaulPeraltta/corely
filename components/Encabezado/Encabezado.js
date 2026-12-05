'use client';

import { useEffect, useRef, useState } from 'react';
import Logo from '@/components/Logo/Logo';
import useScrollSuave from '@/hooks/useScrollSuave';
import useColorDeBarras from '@/hooks/useColorDeBarras';
import usePruebaBordesIOS from '@/hooks/usePruebaBordesIOS';
import s from './Encabezado.module.css';

const enlaces = [
  ['#problema', 'Tu situación'],
  ['#ayuda', 'Cómo ayudamos'],
  ['#trabajos', 'Trabajos'],
  ['#proceso', 'Proceso'],
];

export default function Encabezado() {
  const [menu, setMenu] = useState(false);
  const [oscura, setOscura] = useState(false);
  const botonMenu = useRef(null);
  useScrollSuave();
  useColorDeBarras();
  usePruebaBordesIOS();

  /* Violeta sobre las secciones claras; blanca sobre el inicio y el cierre. */
  useEffect(() => {
    const pintar = () => {
      const portada = document.getElementById('portada');
      const cierre = document.getElementById('contacto');
      if (portada && cierre) {
        setOscura(portada.getBoundingClientRect().bottom <= 48 && cierre.getBoundingClientRect().top > 48);
      }
    };
    const o = { capture: true, passive: true };
    document.addEventListener('scroll', pintar, o);
    window.addEventListener('resize', pintar);
    pintar();
    return () => {
      document.removeEventListener('scroll', pintar, o);
      window.removeEventListener('resize', pintar);
    };
  }, []);

  useEffect(() => {
    if (!menu) return;
    const salir = (e) => {
      if (e.key !== 'Escape') return;
      botonMenu.current?.focus();
      setMenu(false);
    };
    document.addEventListener('keydown', salir);
    return () => document.removeEventListener('keydown', salir);
  }, [menu]);

  const cerrar = () => setMenu(false);

  return (
    <div
      className={`${s.fija} ${menu ? s.abierto : ''}`}
      onBlur={evento => {
        if (evento.relatedTarget && !evento.currentTarget.contains(evento.relatedTarget)) cerrar();
      }}
    >
      <a href="#contenido" className={s.salto}>Saltá al contenido</a>
      <div className={s.marco}>
        <div className={s.velo} aria-hidden="true" onClick={cerrar} />
        <header data-barra className={`w ${s.barra} ${oscura ? s.oscura : ''}`}>
          <a href="#top" aria-label="Corely, ir al inicio" className={s.logo}>
            <Logo alt="" className={s.violeta} />
            <Logo alt="" color="blanco" className={s.blanco} />
          </a>
          <nav className={s.enlaces} aria-label="Secciones">
            {enlaces.map(([href, texto]) => <a key={href} href={href}>{texto}</a>)}
          </nav>
          <a className={`pill ${s.cta}`} data-btn="indigo" href="#contacto">Hablemos de tu proyecto</a>
          <button ref={botonMenu} type="button" className={s.burger} aria-label="Menú" aria-expanded={menu} aria-controls="menu-movil" onClick={() => setMenu(!menu)}>
            <i /><i />
          </button>
        </header>
        <nav id="menu-movil" className={s.panel} aria-label="Menú" inert={!menu} onClick={cerrar}>
          {enlaces.map(([href, texto]) => <a key={href} href={href}>{texto}</a>)}
          <a className={`pill ${s.ctaPanel}`} data-btn="indigo" href="#contacto">Hablemos de tu proyecto</a>
        </nav>
      </div>
    </div>
  );
}
