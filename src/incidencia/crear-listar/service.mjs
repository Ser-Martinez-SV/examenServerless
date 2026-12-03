import { crearIncidenciaRepository, listarIncidenciasRepository } from './repository.mjs';

export async function crearIncidenciaService(descripcion, prioridad, ubicacion, comandaId) {
  const id = Date.now();
  const incidencia = { id, descripcion, prioridad, ubicacion, comandaId };
  await crearIncidenciaRepository(incidencia);
  return incidencia;
}

export function listarIncidenciasService() {
  return listarIncidenciasRepository();
}