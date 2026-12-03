import { consultarComandaService } from './service.mjs';

/**curl -i "https://up3pioi1ua.execute-api.us-east-1.amazonaws.com/comandas/importe-minimo?importeMinimo=1200" */

export async function handler(event) {
  const id = Number(event.pathParameters.id);
  const minimo = Number(event.queryStringParameters?.importeMinimo ?? 0);
  const resultado = await consultarComandaService(id, minimo);
  return { statusCode: 200, body: JSON.stringify(resultado) };
}