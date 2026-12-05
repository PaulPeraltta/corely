export default function Inicio() {
  return (
    <section className="sec" style={{ color: 'var(--blanco)', minHeight: '100svh', boxSizing: 'border-box', display: 'flex', alignItems: 'center' }}>
      <div className="w" style={{ width: '100%' }}>
        <h1 style={{ fontSize: 'clamp(40px, 5vw, 56px)', lineHeight: 1.08, maxWidth: 640 }}>
          Creatividad, estrategia y tecnología para hacer <em>crecer</em> tu negocio.
        </h1>
      </div>
    </section>
  );
}
