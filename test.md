curl  -i "https://up3pioi1ua.execute-api.us-east-1.amazonaws.com/comandas" -H 'Content-Type: aplication/json' -d '{"nombre": "Comanda de terraza", "importeCentimos": 1200, "zona": "Terraza"}'

curl  -i "https://up3pioi1ua.execute-api.us-east-1.amazonaws.com/comandas"

curl -i -X POST "https://up3pioi1ua.execute-api.us-east-1.amazonaws.com/comandas/ID_COMANDA/incidencias" 
  -H 'Content-Type: aplication/json' 
  -d '{"descripcion": "Comanda de terraza", "prioridad": 1, "ubicacion": "Terraza"}'

curl  -i "https://up3pioi1ua.execute-api.us-east-1.amazonaws.com/incidencias" 

curl -i -X PATCH "https://up3pioi1ua.execute-api.us-east-1.amazonaws.com/incidencias/ID_incidencia" 
  -H 'Content-Type: aplication/json' 
  -d '{"prioridad": 1}'


curl -i "https://up3pioi1ua.execute-api.us-east-1.amazonaws.com/comandas/importe-minimo?importeMinimo=1200" 