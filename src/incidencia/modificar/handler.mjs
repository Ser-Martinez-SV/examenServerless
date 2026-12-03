import { modificarPrioridadService } from './service.mjs';

/**curl -i -X PATCH "https://up3pioi1ua.execute-api.us-east-1.amazonaws.com/incidencias/ID_incidencia" 
 * -H 'Content-Type: aplication/json' 
 * -d '{"prioridad": 1}'*/

export async function handler(event) {
  const id = Number(event.pathParameters.id);
  const { prioridad } = JSON.parse(event.body);
  const resultado = await modificarPrioridadService(id, prioridad);
  return { statusCode: 200, body: JSON.stringify(resultado) };
}