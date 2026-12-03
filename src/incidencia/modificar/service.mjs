import { modificarPriporidadRepository } from './repository.mjs';

export function modificarPrioridadService(id, prioridad) {
  return modificarPriporidadRepository(id, prioridad);
}