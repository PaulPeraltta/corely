// Correo que recibe quien completó el formulario. Como la dirección la escribe cualquiera,
// no repite nada de lo enviado salvo el primer nombre, y solo si son letras.
const sitio = 'https://corelystudio.com';
const gracias = 'Recibimos tu consulta';
const sigue = 'Te escribimos a este email para ver juntos por dónde empezar.';
const frase = 'Creatividad, estrategia y tecnología para hacer crecer tu negocio.';
const motivo = 'Recibís este correo porque se envió una consulta en corelystudio.com con esta dirección. Si no fuiste vos, podés ignorarlo.';

export function correoConfirmacion(nombre) {
  const primero = nombre.split(' ')[0];
  const saludo = /^\p{L}[\p{L}'’-]{1,29}$/u.test(primero) ? `¡Gracias, ${primero.replace(/'/g, '’')}!` : '¡Gracias!';

  const html = `<!doctype html>
<html lang="es">
<body style="margin:0;padding:16px;background:#ffffff;font-family:Arial,Helvetica,sans-serif;color:#000000">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:#F8F9F0;border-radius:24px;overflow:hidden">
<tr><td bgcolor="#6D44FB" style="background:#6D44FB;padding:30px 28px 36px;border-radius:24px 24px 0 0">
<img src="cid:logo-corely" width="120" alt="Corely" style="display:block;border:0">
<p style="color:#ffffff;font-size:26px;font-weight:bold;line-height:1.25;margin:34px 0 8px">${saludo}</p>
<p style="color:#ffffff;font-size:17px;margin:0">Tu consulta ya nos llegó.</p>
</td></tr>
<tr><td style="padding:28px 28px 30px">
<p style="line-height:1.6;margin:0">${sigue}</p>
<p style="font-family:Georgia,serif;font-style:italic;font-size:19px;line-height:1.6;color:#5233BC;margin:14px 0 0">${frase}</p>
<p style="margin:24px 0 0"><a href="${sitio}/#trabajos" style="display:inline-block;background:#6D44FB;color:#ffffff;border-radius:99px;padding:14px 26px;font-weight:bold;text-decoration:none">Ver trabajos</a></p>
<p style="font-size:12px;line-height:1.6;color:#555555;margin:26px 0 0;border-top:1px solid #DAD0FE;padding-top:16px">${motivo}<br>Corely · studiocorely@gmail.com · <a href="${sitio}/privacidad" style="color:#5233BC">Privacidad</a></p>
</td></tr>
</table>
</body>
</html>`;

  const text = [saludo, 'Tu consulta ya nos llegó.', '', sigue, '', frase, `${sitio}/#trabajos`, '', motivo, `Corely · studiocorely@gmail.com · ${sitio}/privacidad`].join('\n');

  return { subject: gracias, html, text };
}
