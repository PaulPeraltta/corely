// Recibe el formulario y lo manda por Resend. La clave vive solo en el servidor.
import { checkBotId } from 'botid/server';
import { after } from 'next/server';
import { correoConfirmacion } from '@/lib/correoConfirmacion';
import { correoConsulta } from '@/lib/correoConsulta';
import { logoCorreo, logoCorreoBlanco } from '@/lib/logoCorreo';

const destino = 'studiocorely@gmail.com';
const remitente = 'Corely <consultas@corelystudio.com>';
const necesidades = ['marketing', 'una web', 'las dos', 'no sé todavía'];
const largos = { nombre: 100, negocio: 150, necesidad: 20, email: 200, mensaje: 3000 };

const responder = (ok, status) => Response.json({ ok }, { status });

// El navegador manda de qué sitio sale el pedido: solo se acepta el propio.
function esDelSitio(request) {
  try {
    return new URL(request.headers.get('origin')).host === request.headers.get('host');
  } catch {
    return false;
  }
}

async function enviar(clave, correo) {
  try {
    const respuesta = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${clave}`, 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(10000),
      body: JSON.stringify({ from: remitente, ...correo }),
    });
    // Sin datos de la persona en el registro.
    if (!respuesta.ok) console.error('Resend rechazó el envío:', respuesta.status);
    return respuesta.ok;
  } catch (error) {
    console.error('No se pudo contactar a Resend:', error.name);
    return false;
  }
}

export async function POST(request) {
  if (!esDelSitio(request)) return responder(false, 403);

  // BotID solo puede verificar dentro de Vercel; fuera de ahí no hay con qué.
  if (process.env.VERCEL) {
    try {
      const { isBot } = await checkBotId();
      if (isBot) return responder(false, 403);
    } catch (error) {
      // Si la verificación falla, no se pierde la consulta: quedan las otras barreras.
      console.error('BotID no pudo verificar:', error.name);
    }
  }

  let cuerpo;
  try {
    cuerpo = await request.json();
  } catch {
    return responder(false, 400);
  }

  // Campo trampa: una persona no lo ve; si llega con algo, es un robot.
  if (cuerpo?.sitio_web) return responder(true, 200);

  const datos = {};
  for (const [campo, maximo] of Object.entries(largos)) {
    const valor = cuerpo?.[campo] ?? '';
    if (typeof valor !== 'string' || valor.length > maximo) return responder(false, 400);
    datos[campo] = campo === 'mensaje' ? valor.trim() : valor.replace(/\s+/g, ' ').trim();
  }
  const { nombre, negocio, necesidad, email, mensaje } = datos;
  if (!nombre || !negocio || !necesidades.includes(necesidad) || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) {
    return responder(false, 400);
  }

  const clave = process.env.RESEND_API_KEY;
  if (!clave) {
    console.error('Consulta no enviada: falta RESEND_API_KEY.');
    return responder(false, 503);
  }

  // La consulta es lo que importa: si no sale, el formulario avisa.
  const enviada = await enviar(clave, {
    to: [destino],
    reply_to: email,
    ...correoConsulta(datos),
    attachments: [{ filename: 'corely.png', content: logoCorreo, content_id: 'logo-corely' }],
  });
  if (!enviada) return responder(false, 502);

  // La confirmación sale después de responder; si falla, la consulta ya llegó.
  after(() => enviar(clave, {
    to: [email],
    reply_to: destino,
    ...correoConfirmacion(nombre),
    attachments: [{ filename: 'corely.png', content: logoCorreoBlanco, content_id: 'logo-corely' }],
  }));

  return responder(true, 200);
}
