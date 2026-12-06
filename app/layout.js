import './globals.css';
import { Lexend_Deca, DM_Sans, Fraunces } from 'next/font/google';

const lexend = Lexend_Deca({ subsets: ['latin'], weight: ['400', '700', '800'], variable: '--font-lexend' });
const dm = DM_Sans({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-dm' });
const fraunces = Fraunces({ subsets: ['latin'], weight: ['600'], style: ['italic'], variable: '--font-fraunces' });

const titulo = 'Corely | Marketing digital y diseño web en Buenos Aires';
const descripcion = 'Estudio creativo en Buenos Aires. Redes sociales, publicidad y páginas web para hacer crecer tu negocio. Contanos qué necesitás.';

// Datos del negocio para buscadores. Sin domicilio, a pedido de la titular.
const negocio = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Corely',
  url: 'https://corelystudio.com',
  logo: 'https://corelystudio.com/icon.png',
  description: descripcion,
  email: 'studiocorely@gmail.com',
  areaServed: { '@type': 'AdministrativeArea', name: 'Buenos Aires, Argentina' },
  address: { '@type': 'PostalAddress', addressLocality: 'San Miguel', addressRegion: 'Buenos Aires', addressCountry: 'AR' },
};

export const metadata = {
  metadataBase: new URL('https://corelystudio.com'),
  title: {
    default: titulo,
    template: '%s | Corely',
  },
  description: descripcion,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    url: 'https://corelystudio.com',
    siteName: 'Corely',
    title: titulo,
    description: descripcion,
  },
  twitter: {
    card: 'summary_large_image',
    title: titulo,
    description: descripcion,
  },
};

// Permite que la página llegue hasta los bordes del iPhone.
export const viewport = { viewportFit: 'cover' };

export default function RootLayout({ children }) {
  return (
    <html lang="es-AR" className={`${lexend.variable} ${dm.variable} ${fraunces.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(negocio) }}
        />
        {children}
      </body>
    </html>
  );
}
