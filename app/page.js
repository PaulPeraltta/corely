import Encabezado from '@/components/Encabezado/Encabezado';
import Inicio from '@/components/Inicio/Inicio';
import Cinta from '@/components/Cinta/Cinta';
import Situacion from '@/components/Situacion/Situacion';
import Ayuda from '@/components/Ayuda/Ayuda';
import Trabajos from '@/components/Trabajos/Trabajos';
import Proceso from '@/components/Proceso/Proceso';
import Contacto from '@/components/Contacto/Contacto';

export const viewport = { themeColor: '#6D44FB', viewportFit: 'cover' };

export default function Home() {
  return (
    <div className="pagina" id="top">
      <Encabezado />
      <main id="contenido">
        <div id="portada" style={{ background: 'var(--violeta)' }}>
          <Inicio />
          <Cinta />
        </div>
        <Situacion />
        <Ayuda />
        <Trabajos />
        <Proceso />
        <Contacto />
      </main>
    </div>
  );
}
