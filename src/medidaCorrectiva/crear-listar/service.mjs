import { crearMedidaRepository, listarMedidasRepository } from './repository.mjs';

export async function crearMedidaService(nombre, categoria) {
  const id = Date.now();
  const medida = { id, nombre, categoria };
  await crearMedidaRepository(medida);
  return medida;
}

export function listarMedidasService() {
  return listarMedidasRepository();
}
