import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_INCIDENCIA } from '../../models/comanda-incidencia.model.mjs';

export async function modificarPriporidadRepository(id, prioridad) {
  const { Attributes } = await MODELO_INCIDENCIA.build(EntityRepository).update(
    { id, prioridad },
    {
      condition: { attr: 'id', exists: true },
      returnValues: 'ALL_NEW'
    }
  );
  return Attributes;
}