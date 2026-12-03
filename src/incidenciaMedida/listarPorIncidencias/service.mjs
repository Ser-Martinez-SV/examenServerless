import { listarMedidasPorIncidenciaRepository } from './repository.mjs';

export function listarAsignacionesPorComandaService(incidenciaId) {
  return listarMedidasPorIncidenciaRepository(incidenciaId);
}
