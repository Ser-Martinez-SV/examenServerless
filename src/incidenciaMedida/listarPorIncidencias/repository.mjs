import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_INCIDENCIAMEDIDA } from '../../models/incidencia-medida.model.mjs';

export async function listarMedidasPorIncidenciaRepository(incidenciaId) {
  const { Items = [] } = await MODELO_INCIDENCIAMEDIDA.build(EntityRepository).query(
    { partition: incidenciaId },
    { consistent: true }
  );
  return Items;
}
