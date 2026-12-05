'use client';

import { useEffect, useRef, useState } from 'react';
import s from './Trabajos.module.css';
import useApilado from '@/hooks/useApilado';

export default function Trabajos() {
  const [n, setN] = useState(3400);
  const countRef = useRef(null);
  const mazoRef = useRef(null);
  useApilado(mazoRef);

  useEffect(() => {
    const el = countRef.current;
    if (!el || !window.IntersectionObserver) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    const io = new IntersectionObserver(
      (es) => {
        if (!es.some((e) => e.isIntersecting)) return;
        io.disconnect();
        let t0 = null;
        const step = (t) => {
          if (t0 === null) t0 = t;
          const k = Math.min(1, (t - t0) / 2000);
          setN(Math.round(3400 * (1 - Math.pow(1 - k, 3))));
          if (k < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const count = '~' + String(n).replace(/\B(?=(\d{3})+$)/, '.');

  return (
    <section id="trabajos" className={`sec ${s.seccion}`}>
      <div className="w">
        <div className={s.mazo} ref={mazoRef}>
          <div className={s.cab}>
            <h2 className="h2">
              Lo que ya <em>hicimos</em>
            </h2>
            <p>Algunos de los proyectos en los que trabajamos.</p>
          </div>
          <div className={`flex ${s.pila}`}>
            <article className={`card ${s.tarjeta}`}>
              <div className={`${s.marco} ${s.marcoVioleta}`}>
                <div aria-hidden="true" className={`ring ${s.aro}`} />
                Captura del sitio
              </div>
              <div className={s.cuerpo}>
                <h3>LeGué Estudio Jurídico</h3>
                <p>
                  Sitio institucional para un estudio jurídico: presenta a su fundadora, ordena sus áreas de trabajo, de empresas y comercio electrónico a lo civil, y facilita la consulta.
                </p>
              </div>
            </article>
            <article className={`card ${s.tarjeta}`}>
              <div ref={countRef} className={`${s.marco} ${s.marcoOscuro}`}>
                <span className={s.numero}>{count}</span>
                <span>seguidores en unos 3 meses</span>
              </div>
              <div className={s.cuerpo}>
                <h3>Carnes Argentinas RR</h3>
                <p>
                  No tenían Instagram. Creamos su contenido desde cero y la cuenta llegó a ~3.400 seguidores en cerca de 3 meses.
                </p>
              </div>
            </article>
            <article className={`card ${s.tarjeta}`}>
              <div className={`${s.marco} ${s.marcoBorde}`}>Captura del sitio</div>
              <div className={s.cuerpo}>
                <h3>Taller Axel</h3>
                <p>
                  Sitio para un taller integral de chapa, pintura, motores y electrónica, con un asistente de pre-diagnóstico online que deja la consulta lista para enviar por WhatsApp.
                </p>
              </div>
            </article>
          </div>
        </div>
        <p className={s.nota}>Cada negocio es distinto: por eso nos adaptamos a lo que necesita cada uno.</p>
      </div>
    </section>
  );
}
