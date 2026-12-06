'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './Proceso.module.css';

const etapas = [
  ['Nos conocemos', 'Nos contás de tu negocio, tus clientes y qué necesitás.'],
  ['Analizamos y proponemos', 'Miramos dónde estás hoy y te mandamos una propuesta por escrito.'],
  ['Planificamos', 'Definimos objetivos, tareas y fechas.'],
  ['Creamos y desarrollamos', 'Producimos el contenido y armamos la web.'],
  ['Revisamos y ajustamos', 'Lo ves antes de que salga y corregimos lo que haga falta.'],
  ['Publicamos y acompañamos', 'Sale al aire y seguimos cerca para lo que venga.'],
];

function Linea() {
  const lista = useRef(null);
  const filas = useRef([]);
  const [medidas, setMedidas] = useState({ alto: 0, visibles: 0 });

  useEffect(() => {
    const elemento = lista.current;
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)');
    // La línea la llena CSS ligado al scroll; esto es solo para navegadores que no pueden.
    const llenaCss = CSS.supports('animation-timeline: view()');
    let frame = 0;
    let activo = true;

    function medir() {
      frame = 0;
      if (!elemento.offsetHeight) return;
      const centros = filas.current.map(fila => fila.offsetTop + 22);
      const alto = centros.at(-1) - 22;
      const y = window.innerHeight * .62 - elemento.getBoundingClientRect().top;
      const avance = reducido.matches ? alto : Math.max(0, Math.min(alto, y - 22));
      const visibles = reducido.matches ? etapas.length : centros.filter(
        (centro, i) => i === 0 ? y > 0 : avance >= centro - 23
      ).length;
      if (!llenaCss) elemento.style.setProperty('--p', alto ? avance / alto : 0);
      // React solo vuelve a dibujar cuando cambia un número encendido o el largo.
      setMedidas(anterior => anterior.alto === alto && anterior.visibles === visibles
        ? anterior
        : { alto, visibles });
    }

    function actualizar() {
      if (activo && !frame) frame = requestAnimationFrame(medir);
    }

    const observador = new ResizeObserver(actualizar);
    observador.observe(elemento);
    document.addEventListener('scroll', actualizar, { capture: true, passive: true });
    window.addEventListener('resize', actualizar);
    reducido.addEventListener('change', actualizar);
    document.fonts.ready.then(actualizar);
    actualizar();

    return () => {
      activo = false;
      cancelAnimationFrame(frame);
      observador.disconnect();
      document.removeEventListener('scroll', actualizar, true);
      window.removeEventListener('resize', actualizar);
      reducido.removeEventListener('change', actualizar);
    };
  }, []);

  return (
    <div className={styles.linea} ref={lista} style={{ '--via': medidas.alto + 'px' }}>
      <span className={styles.via} aria-hidden="true" />
      <span className={styles.avance} aria-hidden="true" />
      <ol role="list">
        {etapas.map(([titulo, detalle], i) => (
          <li key={titulo} className={styles.etapa} data-visible={i < medidas.visibles} ref={nodo => { filas.current[i] = nodo; }}>
            <span className={styles.numero} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <div><h3>{titulo}</h3><p>{detalle}</p></div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Proceso() {
  const [activa, setActiva] = useState(0);

  useEffect(() => {
    const animar = window.matchMedia('(min-width: 761px) and (prefers-reduced-motion: no-preference)');
    let timer;

    function actualizar() {
      clearInterval(timer);
      if (animar.matches) {
        timer = setInterval(() => setActiva(i => (i + 1) % etapas.length), 5000);
      }
    }

    actualizar();
    animar.addEventListener('change', actualizar);
    return () => {
      clearInterval(timer);
      animar.removeEventListener('change', actualizar);
    };
  }, []);

  return (
    <section id="proceso" className={`sec ${styles.seccion}`}>
      <div className="w">
        <h2 className={`h2 ${styles.titulo}`}>Cómo <em>trabajamos</em></h2>
        <p className={styles.intro}>Desde la primera charla hasta después de publicar, sabés en qué etapa estamos y qué viene.</p>
        <Linea />
        <div className={styles.pasos}>
          {etapas.map(([titulo, detalle], i) => (
            <button
              type="button"
              key={titulo}
              className={styles.paso}
              aria-pressed={i === activa}
              aria-label={`${i + 1}. ${titulo}`}
              aria-describedby={i === activa ? `proceso-detalle-${i}` : undefined}
              onClick={() => setActiva(i)}
            >
              <span className={styles.num} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <span className={styles.nombre}>{titulo}</span>
              {i === activa && (
                <>
                  <span className={styles.detalle} id={`proceso-detalle-${i}`}>{detalle}</span>
                  <span className={styles.barra} aria-hidden="true"><span /></span>
                </>
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
