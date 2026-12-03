import { Table } from 'dynamodb-toolbox/table';
import { Entity } from 'dynamodb-toolbox/entity';
import { item } from 'dynamodb-toolbox/schema/item';
import { number } from 'dynamodb-toolbox/schema/number';
import { string } from 'dynamodb-toolbox/schema/string';
import { db } from '../datos/dynamo.mjs';

export const TABLA_MEDIDACORRECTIVA = new Table({
  name: process.env.TABLA_MEDIDACORRECTIVA,
  documentClient: db,
  partitionKey: { name: 'MEDIDA_ID', type: 'number' }
});

export const TABLA_INCIDENCIAMEDIDA = new Table({
  name: process.env.TABLA_INCIDENCIAMEDIDA,
  documentClient: db,
  partitionKey: { name: 'INCIDENCIA_ID', type: 'number' },
  sortKey: { name: 'MEDIDA_ID', type: 'number' },
  indexes: {
    PorCocinero: {
      type: 'global',
      partitionKey: { name: 'MEDIDA_ID', type: 'number' },
      sortKey: { name: 'INCIDENCIA_ID', type: 'number' }
    }
  }
});

export const MODELO_MEDIDA = new Entity({
  name: 'MedidaCorrectiva',
  table: TABLA_COCINEROS,
  entityAttribute: false,
  timestamps: false,
  schema: item({
    id: number().key().savedAs('MEDIDA_ID'),
    nombre: string().savedAs('NOMBRE'),
    categoria: string().savedAs('CATEGORIA')
  })
});

export const MODELO_INCIDENCIAMEDIDA = new Entity({
  name: 'IncidenciaMedida',
  table: TABLA_INCIDENCIAMEDIDA,
  entityAttribute: false,
  timestamps: false,
  schema: item({
    incidenciaId: number().key().savedAs('INCIDENCIA_ID'),
    medidaId: number().key().savedAs('MEDIDA_ID'),
    estado: string().savedAs('ESTADO'),
    observacion: string().savedAs('OBSERVACION')
  })
});
