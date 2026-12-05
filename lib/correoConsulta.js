// Arma el correo que recibe Corely: la frase del formulario, tal como la completó la persona.
// Gmail no carga las tipografías de la marca, por eso se usa Arial.
const escapar = texto => texto.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

export function correoConsulta({ nombre, negocio, necesidad, email, mensaje }) {
  const dato = valor => `<b style="color:#6D44FB">${escapar(valor)}</b>`;
  const asunto = `Nueva consulta web: ${negocio}`;
  const responder = `mailto:${encodeURIComponent(email).replace('%40', '@')}?subject=${encodeURIComponent('Tu consulta a Corely')}`;

  const html = `<!doctype html>
<html lang="es">
<body style="margin:0;padding:16px;background:#ffffff;font-family:Arial,Helvetica,sans-serif;color:#000000">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:#F8F9F0;border-radius:24px">
<tr><td style="padding:30px 28px">
<img src="cid:logo-corely" width="120" alt="Corely" style="display:block;border:0">
<p style="color:#5233BC;font-weight:bold;margin:28px 0 14px">Nueva consulta desde la web</p>
<p style="font-size:21px;line-height:1.75;color:#261858;margin:0;word-break:break-word">Hola, soy ${dato(nombre)}. Mi negocio se llama ${dato(negocio)}. Necesito ${dato(necesidad)}. Mi email es ${dato(email)}.</p>
${mensaje ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:20px;background:#ffffff;border-radius:20px"><tr><td style="padding:18px">
<p style="color:#5233BC;font-size:13px;margin:0 0 6px">Me gustaría mejorar…</p>
<p style="margin:0;line-height:1.5;white-space:pre-wrap;word-break:break-word">${escapar(mensaje)}</p>
</td></tr></table>` : ''}
<p style="margin:24px 0 0"><a href="${escapar(responder)}" style="display:inline-block;background:#6D44FB;color:#ffffff;border-radius:99px;padding:14px 26px;font-weight:bold;text-decoration:none">Responder a ${escapar(nombre.split(' ')[0])}</a></p>
</td></tr>
</table>
</body>
</html>`;

  // Versión sin formato, para quien no muestra HTML.
  const text = [
    'Nueva consulta desde la web',
    '',
    `Hola, soy ${nombre}. Mi negocio se llama ${negocio}. Necesito ${necesidad}. Mi email es ${email}.`,
    mensaje && `\nMe gustaría mejorar: ${mensaje}`,
  ].filter(linea => linea !== '' ? Boolean(linea) : true).join('\n');

  return { subject: asunto, html, text };
}
