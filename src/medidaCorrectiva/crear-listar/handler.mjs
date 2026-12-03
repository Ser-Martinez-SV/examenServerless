import { crearMedidaService, listarMedidasService } from './service.mjs';

/**curl -i -X POST "https://up3pioi1ua.execute-api.us-east-1.amazonaws.com/medidas-correctivas" 
 * -H 'Content-Type: aplication/json' 
 * -d '{"nombre": "revisar el detalla de la comanda", "categporia": "preventiva"}'*/

export async function crearHandler(event) {
  const { nombre, categoria } = JSON.parse(event.body);
  const medida = await crearMedidaService(nombre, categoria);
  return { statusCode: 201, body: JSON.stringify(medida) };
}

/**curl  -i "https://up3pioi1ua.execute-api.us-east-1.amazonaws.com/medidas-correctivas" */

export async function listarHandler() {
  const medidas = await listarMedidasService();
  return { statusCode: 200, body: JSON.stringify(medidas) };
}
