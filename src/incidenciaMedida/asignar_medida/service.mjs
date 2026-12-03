import { buscarIncidenciaRepository, buscarMedidaRepository, asignarMedidaRepository } from './repository.mjs';

export class ReferenciaInexistenteError extends Error {}

export async function asignarMedidaService(incidenciaId, medidaId, observacion) {
  const incidencia = await buscarIncidenciaRepository(incidenciaId);
  const medida = await buscarMedidaRepository(medidaId);
  if (!incidencia || !medida) {
    throw new ReferenciaInexistenteError('No existe la comanda o el cocinero');
  }
  return asignarMedidaRepository(incidenciaId, medidaId, observacion);
}
