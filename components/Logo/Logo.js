import Image from 'next/image';

const archivos = { violeta: '/logo/corely-violeta.png', blanco: '/logo/corely-blanco.png' };

/* "Corely" nunca se escribe con una tipografía: siempre este archivo. */
export default function Logo({ color = 'violeta', width = 122, alt = 'Corely', ...rest }) {
  return (
    <Image src={archivos[color]} alt={alt} width={width} height={Math.round((width * 864) / 2991)} loading="eager" {...rest} />
  );
}
