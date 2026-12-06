'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import s from './Trabajos.module.css';

export default function Trabajos() {
  const [n, setN] = useState(3400);
  const countRef = useRef(null);
  const pilaRef = useRef(null);

  // Cada captura arranca recién cuando se la ve.
  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.dataset.activa = '';
          io.unobserve(e.target);
        });
      },
      { threshold: 0.6 },
    );
    pilaRef.current.querySelectorAll(`.${s.captura}`).forEach((img) => io.observe(img.parentElement));
    return () => io.disconnect();
  }, []);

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
        <div className={s.mazo}>
          <div className={s.cab}>
            <h2 className="h2">
              Lo que ya <em>hicimos</em>
            </h2>
            <p>Algunos de los proyectos en los que trabajamos.</p>
          </div>
          <div ref={pilaRef} className={`flex ${s.pila}`}>
            <article className={`card ${s.tarjeta}`}>
              <div className={`${s.marco} ${s.marcoVioleta}`}>
                <Image className={s.captura} src="/trabajos/legue.jpg" alt="Sitio de LeGué Estudio Jurídico" width={1100} height={2689} unoptimized />
              </div>
              <div className={s.cuerpo}>
                <h3>LeGué Estudio Jurídico</h3>
                <p>
                  Sitio institucional para un estudio jurídico: presenta a su fundadora, ordena sus áreas de trabajo, de empresas y comercio electrónico a lo civil, y facilita la consulta.
                </p>
              </div>
            </article>
            <article className={`card ${s.tarjeta}`}>
              <div ref={countRef} className={`${s.marco} ${s.perfil}`}>
                <div className={s.perfilFila}>
                  <span className={s.avatar}>
                    <Image src="/trabajos/carnes.png" alt="Logo de Carnes Argentinas RR" width={250} height={210} unoptimized />
                  </span>
                  <div className={s.datos}>
                    <span className={s.numero}>{count}</span>
                    <span>seguidores en unos 3 meses</span>
                    <strong>+250 mil visualizaciones en 90 días</strong>
                  </div>
                </div>
                <span className={s.red}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5.5" />
                    <circle cx="12" cy="12" r="4.2" />
                    <circle cx="17.3" cy="6.7" r="1.3" fill="currentColor" stroke="none" />
                  </svg>
                  Instagram
                </span>
                <div className={s.grilla} aria-hidden="true"><i /><i /><i /></div>
              </div>
              <div className={s.cuerpo}>
                <h3>Carnes Argentinas RR</h3>
                <p>
                  No tenían Instagram. Creamos su contenido y gestionamos sus anuncios: llegó a ~3.400 seguidores en cerca de 3 meses.
                </p>
              </div>
            </article>
            <article className={`card ${s.tarjeta}`}>
              <div className={s.marco}>
                <Image className={s.captura} src="/trabajos/axel.jpg" alt="Sitio de Taller Axel" width={1100} height={2689} unoptimized />
              </div>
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
