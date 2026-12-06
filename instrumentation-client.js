// Vercel BotID: verificación invisible contra envíos automáticos del formulario.
import { initBotId } from 'botid/client/core';

initBotId({
  protect: [{ path: '/api/consulta', method: 'POST' }],
});
