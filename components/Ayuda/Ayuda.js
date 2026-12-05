'use client';

import { useState } from 'react';
import s from './Ayuda.module.css';

export default function Ayuda() {
  const [tab, setTab] = useState(0);

  return (
    <section id="ayuda" className={`sec ${s.seccion}`}>
      <div className="w">
        <h2 className={`h2 ${s.titulo}`}>
          Cómo te <em>ayudamos</em>
        </h2>
        <p className={s.intro}>
          No todos los negocios necesitan lo mismo. Algunos tienen que hacerse ver, otros explicar mejor lo que hacen, y muchos las dos cosas. Elegí por dónde empezar: acá tenés lo que hacemos en cada parte.
        </p>
        <div className={`${s.vista} ${tab === 1 ? s.segunda : ''}`}>
          <div className={s.pestanas} role="group" aria-label="Elegí qué ver">
            <button type="button" aria-pressed={tab !== 1} aria-controls="ayuda-marketing" onClick={() => setTab(0)}>
              Que te encuentren
            </button>
            <button type="button" aria-pressed={tab === 1} aria-controls="ayuda-web" onClick={() => setTab(1)}>
              Que te entiendan
            </button>
          </div>
          <div className={`flex ${s.dos}`}>
            <div id="ayuda-marketing" className={`card ${s.tarjeta} ${s.marketing}`}>
              <div aria-hidden="true" className={`ring ${s.aro} ${s.aroMarketing}`} />
              <h3 className={s.cardTitulo}>
                Que te <em>encuentren</em>
              </h3>
              <span className={`${s.etiqueta} ${s.etiquetaMarketing}`}>Marketing digital</span>
              <ul className={s.lista}>
                <li>Estrategia y planificación</li>
                <li>Contenido, fotos y videos</li>
                <li>Redes y community management</li>
                <li>Google Maps</li>
                <li>Publicidad en Meta (adicional)</li>
              </ul>
            </div>
            <div id="ayuda-web" className={`card ${s.tarjeta} ${s.web}`}>
              <div aria-hidden="true" className={`ring ${s.aro} ${s.aroWeb}`} />
              <h3 className={s.cardTitulo}>
                Que te <em>entiendan</em>
              </h3>
              <span className={`${s.etiqueta} ${s.etiquetaWeb}`}>Desarrollo web</span>
              <ul className={s.lista}>
                <li>Landing pages</li>
                <li>Sitios institucionales</li>
                <li>Sitios con funciones a medida</li>
                <li>Web Care (asistencia y mantenimiento mensual)</li>
                <li>El dominio es tuyo</li>
              </ul>
            </div>
          </div>
        </div>
        <p className={s.nota}>
          *Algunos servicios dependen del plan.
          <br />
          La publicidad es un servicio adicional. El presupuesto de anuncios se paga aparte a la plataforma.
        </p>
      </div>
    </section>
  );
}
