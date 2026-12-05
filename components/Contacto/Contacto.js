import PorQue from '@/components/PorQue/PorQue';
import Pie from '@/components/Pie/Pie';

export default function Contacto() {
  return (
    <section id="contacto" className="sec" style={{ background: 'var(--t6)', color: 'var(--blanco)', borderRadius: '48px 48px 0 0', paddingBottom: 32 }}>
      <div className="w">
        <PorQue />
        <div style={{ marginTop: 56, paddingTop: 56, borderTop: '2px dashed var(--lila)' }}>
          <h2 style={{ fontSize: 'clamp(34px, 5vw, 52px)', lineHeight: 1.1 }}>Hablemos de tu <em>proyecto</em></h2>
        </div>
        <Pie />
      </div>
    </section>
  );
}
