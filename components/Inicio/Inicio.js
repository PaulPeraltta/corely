import s from './Inicio.module.css';

export default function Inicio() {
  return (
    <section className={`sec ${s.heroe}`}>
      <div aria-hidden="true" className={`ring ${s.aroFondo}`} />
      <div aria-hidden="true" className={`dot ${s.circuloFondo}`} />
      <div className={`w flex ${s.fila}`}>
        <div className={s.texto}>
          <h1 className={`in ${s.titulo}`}>
            Creatividad, estrategia y tecnología para hacer <em>crecer</em> tu negocio.
          </h1>
          <p className={`in d1 ${s.bajada}`}>
            Somos un estudio que une marketing digital y desarrollo web. Hablás directo con quienes hacen el trabajo.
          </p>
          <div className={`in d2 flex ${s.acciones}`}>
            <a className={`pill ${s.btnClaro}`} data-btn="claro" href="#contacto">
              Hablemos de tu proyecto
            </a>
            <a className={`pill ${s.btnBorde}`} data-btn="borde" href="#trabajos">
              Ver trabajos
            </a>
          </div>
        </div>
        <div className={`in d3 ${s.abanico}`} aria-hidden="true">
          <div className={`card ${s.ventana} ${s.c1}`}>
            <div className={s.c1Usuario}>@tunegocio</div>
            <div className={s.c1Imagen}>
              <div className={`ring ${s.c1Aro}`} />
            </div>
            <div className={s.c1Pie}>Contenido que se entiende.</div>
          </div>
          <div className={`card ${s.ventana} ${s.c2}`}>
            <div className={s.c2Titulo}>Google Maps</div>
            <div className={s.c2Texto}>Fotos, horarios y respuestas a reseñas.</div>
            <div className={s.c2Estado}>Abierto ahora</div>
          </div>
          <div className={`card ${s.ventana} ${s.c3}`}>
            <div className={s.c3Puntos}>
              <span className={`dot ${s.c3Punto}`} />
              <span className={`dot ${s.c3Punto}`} />
            </div>
            <div className={s.c3Dominio}>tunegocio.com</div>
            <div className={s.c3Barra1} />
            <div className={s.c3Barra2} />
            <span className={s.c3Btn}>Escribinos</span>
          </div>
        </div>
      </div>
    </section>
  );
}
