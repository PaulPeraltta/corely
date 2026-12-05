import Encabezado from '@/components/Encabezado/Encabezado';
import Inicio from '@/components/Inicio/Inicio';
import Cinta from '@/components/Cinta/Cinta';
import Situacion from '@/components/Situacion/Situacion';
import Ayuda from '@/components/Ayuda/Ayuda';
import Trabajos from '@/components/Trabajos/Trabajos';
import Proceso from '@/components/Proceso/Proceso';
import PorQue from '@/components/PorQue/PorQue';
import Contacto from '@/components/Contacto/Contacto';

export default function Home() {
  return (
    <div className="pagina" id="top">
      <Encabezado />
      <main>
        <div id="portada" style={{ background: 'var(--violeta)' }}>
          <Inicio />
          <Cinta />
        </div>
        <Situacion />
        <Ayuda />
        <Trabajos />
        <Proceso />
        <PorQue />
        <Contacto />
      </main>
    </div>
  );
}
