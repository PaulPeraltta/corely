// Solo termina bien si el servidor confirma que el correo salió.
export async function enviarConsulta(datos) {
  const respuesta = await fetch('/api/consulta', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos),
    signal: AbortSignal.timeout(15000),
  });
  if (!respuesta.ok) throw new Error('No se pudo enviar la consulta.');
}
