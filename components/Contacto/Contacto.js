import styles from './Contacto.module.css';

export default function Contacto() {
  return (
    <section id="contacto" className={styles.section}>
      <div className={styles.layout}>
        {/* Columna izquierda */}
        <div>
          <p className="section-label reveal">Hablemos</p>
          <h2 className="section-title reveal reveal-delay-1">
            Trabajemos<br />juntos
          </h2>
          <p className={`${styles.intro} reveal reveal-delay-2`}>
            Si querés potenciar tu marca y trabajar con un equipo creativo,
            detallista y estratégico, Corely está para vos.
          </p>
          <div className={`${styles.direct} reveal reveal-delay-3`}>
            <a href="mailto:studiocorely@gmail.com" className={styles.link}>
              <div className={styles.linkIcon}>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M3 4h12a1 1 0 011 1v8a1 1 0 01-1 1H3a1 1 0 01-1-1V5a1 1 0 011-1z" stroke="white" strokeWidth="1.5" />
                  <path d="M2 5l7 5 7-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
              studiocorely@gmail.com
            </a>
          </div>
        </div>

        {/* Formulario */}
        <div className="reveal reveal-delay-2">
          <div className={styles.form} style={{ color: "var(--white)" }}>
            <p><strong>Esta es una versión anterior de nuestro sitio.</strong></p>
            <p>Este formulario ya no envía mensajes. Para escribirnos, usá el sitio nuevo.</p>
            <a className={styles.submit} style={{ textDecoration: "none" }} href="https://corelystudio.com/#contacto">Ir al sitio nuevo</a>
          </div>
        </div>
      </div>
    </section>
  );
}
