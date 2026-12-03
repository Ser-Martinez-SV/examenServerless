import { crearComandaService, listarComandasService } from './service.mjs';

/**curl  -i "https://up3pioi1ua.execute-api.us-east-1.amazonaws.com/comandas" -H 'Content-Type: aplication/json' -d '{"nombre": "Comanda de terraza", "importeCentimos": 1200, "zona": "Terraza"}'*/

export async function crearHandler(event) {
  const { nombre, importeCentimos } = JSON.parse(event.body);
  const comanda = await crearComandaService(nombre, importeCentimos);
  return { statusCode: 201, body: JSON.stringify(comanda) };
}


/**curl  -i "https://up3pioi1ua.execute-api.us-east-1.amazonaws.com/comandas" */

export async function listarHandler() {
  const comandas = await listarComandasService();
  return { statusCode: 200, body: JSON.stringify(comandas) };
}