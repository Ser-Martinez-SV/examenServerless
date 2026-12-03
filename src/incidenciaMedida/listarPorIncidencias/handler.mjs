import { listarAsignacionesPorComandaService } from './service.mjs';

/**curl -i "https://up3pioi1ua.execute-api.us-east-1.amazonaws.com/incidencias/ID_incidencia/medidas" */

export async function handler(event) {
  const incidenciaId = Number(event.pathParameters.incidenciaId);
  const incidenciasMedidas = await listarAsignacionesPorComandaService(incidenciaId);
  return { statusCode: 200, body: JSON.stringify(incidenciasMedidas) };
}
