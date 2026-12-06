import PorQue from '@/components/PorQue/PorQue';
import Pie from '@/components/Pie/Pie';
import Formulario from './Formulario';
import styles from './Contacto.module.css';

export default function Contacto() {
  return (
    <section id="contacto" className={`sec ${styles.contacto}`}>
      <div aria-hidden="true" className={`ring ${styles.anilloGrande}`} />
      <div aria-hidden="true" className={`ring ${styles.anilloChico}`} />
      <div className="w">
        <PorQue />
        <div className={styles.corte}>
          <h2>Hablemos de tu <em>proyecto</em></h2>
          <p>Contanos en qué andás y qué te gustaría mejorar. Te respondemos para ver juntos por dónde empezar.</p>
          <Formulario />
        </div>
        <Pie />
      </div>
    </section>
  );
}
