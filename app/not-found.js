import Link from 'next/link';
import Logo from '@/components/Logo/Logo';
import s from './not-found.module.css';

export const metadata = {
  title: 'Página no encontrada',
  description: 'La página que buscás no existe o cambió de lugar.',
};

export default function NotFound() {
  return (
    <main className={`pagina ${s.pantalla}`}>
      <div aria-hidden="true" className={`ring ${s.aroGrande}`} />
      <div aria-hidden="true" className={`dot ${s.circuloIzq}`} />
      <div aria-hidden="true" className={`ring ${s.aroChico}`} />

      <div className={`w ${s.contenido}`}>
        <Link href="/" aria-label="Corely, volver al inicio" className={s.logo}>
          <Logo color="blanco" width={136} />
        </Link>

        <span className={s.etiqueta}>Error 404</span>

        <h1 className={`in ${s.titulo}`}>
          Esta página no <em>existe</em>.
        </h1>

        <p className={`in d1 ${s.bajada}`}>
          Puede que el enlace esté mal escrito o que lo que buscás haya cambiado de lugar.
        </p>

        <div className={`in d2 ${s.acciones}`}>
          <Link href="/" className={`pill ${s.boton}`} data-btn="claro">
            Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}
