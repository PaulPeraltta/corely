'use client';

import { useEffect, useRef, useState } from 'react';
import s from './Situacion.module.css';

const problemas = [
  {
    text: 'Tenemos redes pero no sabemos qué publicar',
    service: 'Marketing digital',
    title: 'Ordenamos tu contenido',
    body: 'Armamos una estrategia y un calendario, y hacemos las fotos y videos de tu negocio.',
  },
  {
    text: 'No tenemos una web que explique bien lo que hacemos',
    service: 'Desarrollo web',
    title: 'Una web clara y tuya',
    body: 'Diseñamos un sitio que cuenta qué hacés y cómo contactarte. El dominio es tuyo.',
  },
  {
    text: 'No aparecemos bien en Google Maps',
    service: 'Marketing digital',
    title: 'Que te encuentren',
    body: 'Ordenamos tu ficha de Google: fotos, horarios y datos al día, y respuestas a las reseñas.',
  },
  {
    text: 'Queremos que redes y web digan lo mismo',
    service: 'Solución integral',
    title: 'Un solo mensaje',
    body: 'El mismo equipo trabaja tus redes y tu web, para que todo cuente lo mismo.',
  },
];

export default function Situacion() {
  const [estado, setEstado] = useState({ q: 0, hold: 0, shut: false });
  const scrollTimerRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      if (window.matchMedia('(max-width:760px)').matches) return;
      setEstado((st) =>
        st.hold > 0
          ? { ...st, hold: st.hold - 1 }
          : { ...st, q: (st.q + 1) % problemas.length, shut: false },
      );
    }, 4500);
    return () => {
      clearInterval(id);
      clearTimeout(scrollTimerRef.current);
    };
  }, []);

  const elegir = (i, open, e) => {
    const movil = window.matchMedia('(max-width:760px)').matches;
    setEstado({ q: i, hold: 3, shut: movil && open });
    const boton = e.currentTarget;
    clearTimeout(scrollTimerRef.current);
    if (boton && movil) {
      scrollTimerRef.current = setTimeout(() => {
        const y = boton.getBoundingClientRect().top;
        if (y < 12) window.scrollBy({ top: y - 16, behavior: 'smooth' });
      }, 480);
    }
  };

  return (
    <section id="problema" className="sec">
      <div className="w">
        <h2 className={`h2 ${s.titulo}`}>
          ¿Te suena <em>alguna</em>?
        </h2>
        <p className={s.intro}>Elegí lo que le pasa a tu negocio y mirá cómo lo resolvemos.</p>
        <div className={`flex ${s.rejilla}`}>
          <div className={s.lista}>
            {problemas.map((item, i) => {
              const open = i === estado.q && !estado.shut;
              return (
                <div key={item.text} className={`${s.acc} ${open ? s.on : ''}`}>
                  <button
                    type="button"
                    className={`pill ${s.btn}`}
                    onClick={(e) => elegir(i, open, e)}
                    aria-pressed={open}
                    aria-controls={`situacion-movil-${i} situacion-escritorio-${i}`}
                  >
                    <span>{item.text}</span>
                    <span className={s.sig} aria-hidden="true" />
                  </button>
                  <div id={`situacion-movil-${i}`} className={s.sol} aria-hidden={!open}>
                    <div>
                      <div className={s.adentro}>
                        <span className={s.serv}>{item.service}</span>
                        <h3>{item.title}</h3>
                        <p>{item.body}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className={`card ${s.respuesta}`}>
            <div aria-hidden="true" className={`ring ${s.aro}`} />
            <div className={s.rtas}>
              {problemas.map((item, i) => (
                <div key={item.text} id={`situacion-escritorio-${i}`} className={`${s.rta} ${i === estado.q ? s.on : ''}`} aria-hidden={i !== estado.q}>
                  <span className={s.etiqueta}>{item.service}</span>
                  <h3 className={s.rtaTitulo}>{item.title}</h3>
                  <p className={s.rtaTexto}>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <p className={s.nota}>*Algunos servicios dependen del plan.</p>
      </div>
    </section>
  );
}
