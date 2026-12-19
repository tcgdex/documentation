---
title: El objeto resumen de set
description: Referencia de un objeto resumen de set
---

## Campos

| Nombre | Tipo | Anulable | Descripción |
| ---- | ---- | ---- | ---- |
| id | String |  | ID único del set |
| name | String |  | Nombre del set |
| logo | String [Recurso](/es/assets) | Sí | Logo del set (puedes añadir .(webp\|png\|jpg) para personalizar el formato) |
| symbol | String [Recurso](/es/assets) | Sí | Símbolo del set (puedes añadir .(webp\|png\|jpg) para personalizar el formato) |
| cardCount | Object |  | Contiene información sobre la cantidad de cartas del set |
| cardCount.total | Number |  | Cantidad total de cartas de este set (incluidas las ocultas) |
| cardCount.official | Number |  | Cantidad de cartas de este set (mostrada en la parte inferior izquierda/derecha de la carta) |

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
