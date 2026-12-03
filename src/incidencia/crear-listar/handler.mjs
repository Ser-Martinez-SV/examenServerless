import { crearIncidenciaService, listarIncidenciasService } from './service.mjs';

/**curl -i -X POST "https://up3pioi1ua.execute-api.us-east-1.amazonaws.com/comandas/ID_COMANDA/incidencias" 
 * -H 'Content-Type: aplication/json' 
 * -d '{"descripcion": "Comanda de terraza", "prioridad": 1, "ubicacion": "Terraza"}'*/

export async function crearHandler(event) {
  const id = Number(event.pathParameters.comandaid);
  const { descripcion, prioridad, ubicacion } = JSON.parse(event.body);
  const incidencia = await crearIncidenciaService(descripcion, prioridad, ubicacion, id);
  return { statusCode: 201, body: JSON.stringify(incidencia) };
}

/**curl  -i "https://up3pioi1ua.execute-api.us-east-1.amazonaws.com/incidencias" */
export async function listarHandler() {
  const incidencias = await listarIncidenciasService();
  return { statusCode: 200, body: JSON.stringify(incidencias) };
}