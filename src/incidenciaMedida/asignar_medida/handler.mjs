import { asignarMedidaService, ReferenciaInexistenteError } from './service.mjs';

/**curl -i -X POST "https://up3pioi1ua.execute-api.us-east-1.amazonaws.com/incidencias/ID_incidencia/medidas" 
 * -H 'Content-Type: aplication/json' 
 * -d '{"medidaId": ID_MEDIDA, "observacion": "comprobar resultado"}'*/

export async function handler(event) {
  const incidenciaId = Number(event.pathParameters.incidenciaId);
  const { medidaId, observacion } = JSON.parse(event.body);
  try {
    const asignacion = await asignarMedidaService(incidenciaId, medidaId, observacion);
    return { statusCode: 201, body: JSON.stringify(asignacion) };
  } catch (error) {
    if (error instanceof ReferenciaInexistenteError) {
      return { statusCode: 404, body: JSON.stringify({ message: error.message }) };
    }
    if (error.name === 'ConditionalCheckFailedException') {
      return { statusCode: 409, body: JSON.stringify({ message: 'La incidencia ya está asignado a esa medida' }) };
    }
    throw error;
  }
}
