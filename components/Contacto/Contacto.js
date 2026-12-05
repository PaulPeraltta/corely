import Pie from '@/components/Pie/Pie';

export default function Contacto() {
  return (
    <section id="contacto" className="sec" style={{ background: 'var(--t6)', color: 'var(--blanco)', borderRadius: '48px 48px 0 0', paddingBottom: 32 }}>
      <div className="w">
        <h2 style={{ fontSize: 'clamp(34px, 5vw, 52px)', lineHeight: 1.1 }}>Hablemos de tu <em>proyecto</em></h2>
        <Pie />
      </div>
    </section>
  );
}
