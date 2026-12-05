import './globals.css';
import { Lexend_Deca, DM_Sans, Fraunces } from 'next/font/google';

const lexend = Lexend_Deca({ subsets: ['latin'], weight: ['400', '700', '800'], variable: '--font-lexend' });
const dm = DM_Sans({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-dm' });
const fraunces = Fraunces({ subsets: ['latin'], weight: ['600'], style: ['italic'], variable: '--font-fraunces' });

export const metadata = {
  metadataBase: new URL('https://corelystudio.com'),
  title: 'Corely',
  description: 'Estudio que une marketing digital y desarrollo web para hacer crecer tu negocio.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${lexend.variable} ${dm.variable} ${fraunces.variable}`}>
      <body>{children}</body>
    </html>
  );
}
