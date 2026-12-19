---
title: El objeto Set
description: Referencia de un set de Pokémon TCG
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
| cardCount.normal | Number |  | Cantidad de cartas de este set que tienen una variante normal |
| cardCount.official | Number |  | Cantidad de cartas de este set (mostrada en la parte inferior izquierda/derecha de la carta) |
| cardCount.reverse | Number |  | Cantidad de cartas de este set que se pueden encontrar en reverse holo |
| cardCount.holo | Number |  | Cantidad de cartas de este set que se pueden encontrar en holo |
| cardCount.firstEd | Number |  | Cantidad de cartas de este set que se pueden encontrar con la etiqueta firstEdition |
| variants | Object | Sí | Variantes de carta disponibles en este set |
| variants.normal | Boolean | Sí | Indica si existen variantes normales |
| variants.reverse | Boolean | Sí | Indica si existen variantes reverse holo |
| variants.holo | Boolean | Sí | Indica si existen variantes holo |
| variants.firstEdition | Boolean | Sí | Indica si existen variantes de primera edición |
| variants.wPromo | Boolean | Sí | Indica si existen variantes promocionales |
| abbreviation | Object |  | Abreviaturas comunes usadas para este set |
| abbreviation.official | String |  | La abreviatura oficial usada por Pokémon Company |
| abbreviation.localized | String |  | Abreviatura localizada usada en el idioma actual |
| serie | [SerieBrief](/es/reference/serie-brief) |  | Información sobre la serie |
| tcgOnline | String | Sí | Código del set para Pokémon TCG Online |
| releaseDate | String |  | Fecha de lanzamiento del set en el formato yyyy-mm-dd |
| legal | Object |  | Usabilidad del set en competiciones |
| legal.standard | Boolean |  | Posibilidad de usar este set en competiciones estándar |
| legal.expanded | Boolean |  | Posibilidad de usar este set en competiciones Expanded |
| boosters | Array | Sí | Indica la lista de boosters que tenía este set |
| boosters[].id | String |  | ID único del booster |
| boosters[].name | String |  | Nombre localizado del booster |
| boosters[].logo | String | Sí | Logo del booster |
| boosters[].artwork_front | String | Sí | Parte frontal del booster |
| boosters[].artwork_back | String | Sí | Parte trasera del booster |
| cards | Array of [CardBrief](/es/reference/card-brief) |  | Lista de cartas de este set |

## Ejemplo

```json
{
	"cardCount": {
		"firstEd": 0,
		"holo": 64,
		"normal": 137,
		"official": 189,
		"reverse": 155,
		"total": 201
	},
	"cards": [
		{
			"id": "swsh3-1",
			"image": "https://assets.tcgdex.net/en/swsh/swsh3/1",
			"localId": "1",
			"name": "Butterfree V"
		},
		// ...
		{
			"id": "swsh3-136",
			"image": "https://assets.tcgdex.net/en/swsh/swsh3/136",
			"localId": "136",
			"name": "Furret"
		},
		// ...
		{
			"id": "swsh3-201",
			"image": "https://assets.tcgdex.net/en/swsh/swsh3/201",
			"localId": "201",
			"name": "Capture Energy"
		}
	],
	"id": "swsh3",
	"legal": {
		"expanded": true,
		"standard": false
	},
	"logo": "https://assets.tcgdex.net/en/swsh/swsh3/logo",
	"name": "Darkness Ablaze",
	"releaseDate": "2020-08-14",
	"serie": {
		"id": "swsh",
		"name": "Sword & Shield"
	},
	"symbol": "https://assets.tcgdex.net/univ/swsh/swsh3/symbol"
}
```
