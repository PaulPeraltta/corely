import Link from 'next/link';
import Logo from '@/components/Logo/Logo';
import styles from './privacidad.module.css';

export const metadata = {
  title: 'Privacidad | Corely',
  description: 'Cómo usa Corely los datos de tu consulta y cómo podés ejercer tus derechos.',
  alternates: { canonical: '/privacidad' },
};

const email = 'studiocorely@gmail.com';
const ley = 'https://www.argentina.gob.ar/normativa/nacional/ley-25326-64790/actualizacion';
const derechos = 'https://www.argentina.gob.ar/aaip/datospersonales/derechos';

export default function Privacidad() {
  return (
    <div className={styles.pagina}>
      <header className={styles.encabezado}>
        <Logo />
        <Link href="/" prefetch={false}>Volvé al inicio</Link>
      </header>
      <main className={styles.contenido}>
        <h1>Política de privacidad</h1>

        <h2>Quién es responsable</h2>
        <p>
          Pablo Peralta (Corely), San Miguel, Buenos Aires, Argentina.
          Contacto: <a href={`mailto:${email}`}>{email}</a>.
        </p>

        <h2>Qué datos te pedimos</h2>
        <p>
          Para responder tu consulta, el formulario te pide tu nombre, el nombre de tu negocio,
          qué necesitás y tu email. Si querés, podés dejar un mensaje. Usamos esos datos solo
          para responderte.
        </p>

        <h2>Cómo recibimos tu consulta</h2>
        <p>
          Cuando enviás el formulario, tus datos llegan a nuestra casilla,
          {' '}<a href={`mailto:${email}`}>{email}</a>, a través del servicio de correo Resend. También te mandamos un correo para confirmarte que la recibimos.
        </p>
        <p>El sitio está alojado en Vercel y, para frenar envíos automáticos del formulario, usa Vercel BotID, que revisa datos técnicos del navegador. El sitio no configura cookies ni herramientas de analítica.</p>

        <h2>Cuánto tiempo los guardamos</h2>
        <p>
          Si no llegás a contratarnos, borramos tu consulta a los 12 meses del último contacto.
          Si pasás a ser cliente, conservamos tus datos mientras dure la relación. En cualquier
          caso, podés pedirnos antes que los borremos.
        </p>

        <h2>Tus derechos</h2>
        <p>
          Según la <a href={ley}>Ley argentina 25.326</a>, podés pedir acceso a tus datos,
          solicitar que los rectifiquemos o que los eliminemos cuando corresponda. Para hacerlo
          o consultar por tu privacidad, escribinos a <a href={`mailto:${email}`}>{email}</a>.
        </p>
        <p>
          Si necesitás hacer un reclamo, podés acudir a la <a href={derechos}>Agencia de Acceso a la Información Pública (AAIP)</a>,
          el organismo de control.
        </p>
      </main>
    </div>
  );
}
