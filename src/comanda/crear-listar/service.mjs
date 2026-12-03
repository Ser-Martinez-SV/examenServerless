import { crearComandaRepository, listarComandasRepository } from './repository.mjs';

export async function crearComandaService(nombre, importeCentimos) {
  const comandaId = Date.now();
  const comanda = { comandaId, nombre, importeCentimos };
  await crearComandaRepository(comanda);
  return comanda;
}

export function listarComandasService() {
  return listarComandasRepository();
}