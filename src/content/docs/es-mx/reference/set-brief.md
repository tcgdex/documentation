---
title: El objeto de resumen de set
description: Referencia del objeto de resumen de set
---

## Campos

| Nombre | Tipo | Puede ser nulo | Descripción |
| ---- | ---- | ---- | ---- |
| id | String |  | ID único del set |
| name | String |  | Nombre del set |
| logo | String [Recurso](/es-mx/assets) | Sí | Logotipo del set (puedes agregar .(webp\|png\|jpg) para personalizar el formato) |
| symbol | String [Recurso](/es-mx/assets) | Sí | Símbolo del set (puedes agregar .(webp\|png\|jpg) para personalizar el formato) |
| cardCount | Object |  | Contiene información sobre la cantidad de cartas del set |
| cardCount.total | Number |  | Cantidad total de cartas en este set (incluidas las ocultas) |
| cardCount.official | Number |  | Cantidad de cartas en este set (mostrada en la parte inferior izquierda/derecha de la carta) |

## Ejemplo

```json
{
	"id": "swsh3",
	"name": "Darkness Ablaze",
	"logo": "https://assets.tcgdex.net/en/swsh/swsh3/logo",
	"symbol": "https://assets.tcgdex.net/univ/swsh/swsh3/symbol",
	"cardCount": {
		"total": 201,
		"official": 189
	}
}
```
