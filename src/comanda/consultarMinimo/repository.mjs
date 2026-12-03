import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_COMANDA } from '../../models/comanda-incidencia.model.mjs';

export async function consultarComandaRepository(id, minimo) {
  const { Items = [] } = await MODELO_COMANDA.build(EntityRepository).query(
    { index: 'PorComanda', partition: id },
    { filters: {  attr: 'importeCentimos', gte: minimo  } }
  );
  return Items;
}