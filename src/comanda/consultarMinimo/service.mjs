import { consultarComandaRepository } from './repository.mjs';

export async function consultarComandaService(id, minimo) {
  const comandas = await consultarComandaRepository(id, minimo);
  return { comandas };
}