---
title: El objeto Set
description: Referencia de un set de Pokémon TCG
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
| cardCount.normal | Number |  | Cantidad de cartas en este set que tienen una variante normal |
| cardCount.official | Number |  | Cantidad de cartas en este set (mostrada en la parte inferior izquierda/derecha de la carta) |
| cardCount.reverse | Number |  | Cantidad de cartas en este set que se pueden encontrar en reverse holo |
| cardCount.holo | Number |  | Cantidad de cartas en este set que se pueden encontrar en holo |
| cardCount.firstEd | Number |  | Cantidad de cartas en este set que se pueden encontrar con la etiqueta firstEdition |
| variants | Object | Sí | Variantes de carta disponibles en este set |
| variants.normal | Boolean | Sí | Indica si existen variantes normales |
| variants.reverse | Boolean | Sí | Indica si existen variantes reverse holo |
| variants.holo | Boolean | Sí | Indica si existen variantes holo |
| variants.firstEdition | Boolean | Sí | Indica si existen variantes de primera edición |
| variants.wPromo | Boolean | Sí | Indica si existen variantes promocionales |
| abbreviation | Object |  | Abreviaturas comunes utilizadas para este set |
| abbreviation.official | String |  | La abreviatura oficial utilizada por Pokémon Company |
| abbreviation.localized | String |  | Abreviatura localizada utilizada en el idioma actual |
| serie | [SerieBrief](/es-mx/reference/serie-brief) |  | Información sobre la serie |
| tcgOnline | String | Sí | Código del set en Pokémon TCG Online |
| releaseDate | String |  | Fecha de lanzamiento del set con el formato yyyy-mm-dd |
| legal | Object |  | Usabilidad del set en competencias |
| legal.standard | Boolean |  | Posibilidad de usar este set en competencias estándar |
| legal.expanded | Boolean |  | Posibilidad de usar este set en competencias Expanded |
| boosters | Array | Sí | Indica la lista de boosters que tenía este set |
| boosters[].id | String |  | ID único del booster |
| boosters[].name | String |  | Nombre localizado del booster |
| boosters[].logo | String | Sí | Logotipo del booster |
| boosters[].artwork_front | String | Sí | Parte frontal del booster |
| boosters[].artwork_back | String | Sí | Parte trasera del booster |
| cards | Array of [CardBrief](/es-mx/reference/card-brief) |  | Lista de cartas de este set |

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
