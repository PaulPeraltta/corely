import OpenGraphImage from './opengraph-image';

export const alt = 'Corely — Creatividad, estrategia y tecnología para hacer crecer tu negocio.';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return OpenGraphImage();
}
