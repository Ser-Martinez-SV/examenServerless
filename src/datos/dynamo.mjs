import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';

export const db = DynamoDBDocumentClient.from(new DynamoDBClient({}), {
  marshallOptions: { removeUndefinedValues: true }
});
export const TABLA_COMANDA_FCI = process.env.FCI_TABLA_COMANDA;
export const TABLA_INCIDENCIA_FCI = process.env.FCI_TABLA_INCIDENCIA;
export const TABLA_MEDIDACORRECTIVA_FCI = process.env.FCI_TABLA_MEDIDACORRECTIVA;
export const TABLA_INCIDENCIAMEDIDA_FCI = process.env.FCI_TABLA_INCIDENCIAMEDIDA;
