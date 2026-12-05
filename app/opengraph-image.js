import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const alt = 'Corely — Creatividad, estrategia y tecnología para hacer crecer tu negocio.';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  const logoBuffer = await readFile(join(process.cwd(), 'public/logo/corely-blanco.png'));
  const logoSrc = `data:image/png;base64,${logoBuffer.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#6D44FB',
          color: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 84px',
          position: 'relative',
          overflow: 'hidden',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            position: 'absolute',
            right: -170,
            top: -110,
            width: 540,
            height: 540,
            borderRadius: 9999,
            border: '56px solid #9997F7',
            display: 'flex',
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: 120,
            bottom: -150,
            width: 280,
            height: 280,
            borderRadius: 9999,
            background: '#5233BC',
            display: 'flex',
          }}
        />

        <div style={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
          <img src={logoSrc} width={250} height={72} alt="Corely" />
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            maxWidth: 820,
            position: 'relative',
          }}
        >
          <div
            style={{
              fontSize: 54,
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
            }}
          >
            Creatividad, estrategia y tecnología para hacer crecer tu negocio.
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
          <div
            style={{
              background: '#5233BC',
              color: '#FFFFFF',
              borderRadius: 9999,
              padding: '12px 26px',
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            corelystudio.com
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
