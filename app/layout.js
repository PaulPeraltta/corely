import './globals.css';
import { Lexend_Deca, DM_Sans, Fraunces } from 'next/font/google';

const lexend = Lexend_Deca({ subsets: ['latin'], weight: ['400', '700', '800'], variable: '--font-lexend' });
const dm = DM_Sans({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-dm' });
const fraunces = Fraunces({ subsets: ['latin'], weight: ['600'], style: ['italic'], variable: '--font-fraunces' });

const descripcion = 'Creatividad, estrategia y tecnología para hacer crecer tu negocio.';

export const metadata = {
  metadataBase: new URL('https://corelystudio.com'),
  title: {
    default: 'Corely',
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
    title: 'Corely',
    description: descripcion,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Corely',
    description: descripcion,
  },
};

// Permite que la página llegue hasta los bordes del iPhone.
export const viewport = { viewportFit: 'cover' };

export default function RootLayout({ children }) {
  return (
    <html lang="es-AR" className={`${lexend.variable} ${dm.variable} ${fraunces.variable}`}>
      <body>{children}</body>
    </html>
  );
}
