import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_INCIDENCIA } from '../../models/comanda-incidencia.model.mjs';
import { MODELO_MEDIDA, MODELO_INCIDENCIAMEDIDA } from '../../models/incidencia-medida.model.mjs';

export async function buscarIncidenciaRepository(id) {
  const { Item } = await MODELO_INCIDENCIA.build(EntityRepository).get(
    { id },
    { consistent: true }
  );
  return Item;
}

export async function buscarMedidaRepository(id) {
  const { Item } = await MODELO_MEDIDA.build(EntityRepository).get(
    { id },
    { consistent: true }
  );
  return Item;
}

export async function asignarMedidaRepository(incidenciaId, medidaId, estado, observacion) {
  const asignacion = { incidenciaId, medidaId, estado, observacion};
  await MODELO_INCIDENCIAMEDIDA.build(EntityRepository).put(
    asignacion,
    { condition: { attr: 'incidenciaId', exists: false } }
  );
  return asignacion;
}
