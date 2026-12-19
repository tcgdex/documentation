---
title: El objeto Serie
description: Referencia de una serie/era de Pokémon TCG
---

## Campos

| Nombre | Tipo | Puede ser nulo | Descripción |
| ---- | ---- | ---- | ---- |
| id | String |  | ID único de la serie |
| name | String |  | Nombre de la serie |
| logo | String ([Recurso](/es-mx/assets)) | Sí | Logotipo de la serie (puedes agregar .(`webp`, `png`, `jpg`) para personalizar el formato) |
| releaseDate | String |  | Fecha de lanzamiento de la serie en el formato yyyy-mm-dd |
| firstSet | [Resumen de set](/es-mx/reference/set-brief) |  | El primer set lanzado en esta serie |
| lastSet | [Resumen de set](/es-mx/reference/set-brief) |  | El set más reciente lanzado en esta serie |
| sets | Array of [Resumen de set](/es-mx/reference/set-brief) |  | La lista de sets vinculados a esta serie |

## Ejemplo

```json
{
	"id": "swsh",
	"logo": "https://assets.tcgdex.net/en/swsh/swshp/logo",
	"name": "Sword & Shield",
	"sets": [
		{
			"cardCount": {
				"official": 107,
				"total": 166
			},
			"id": "swshp",
			"logo": "https://assets.tcgdex.net/en/swsh/swshp/logo",
			"name": "SWSH Black Star Promos",
			"symbol": "https://assets.tcgdex.net/univ/swsh/swshp/symbol"
		},
		// ...
		{
			"cardCount": {
				"official": 159,
				"total": 230
			},
			"id": "swsh12.5",
			"logo": "https://assets.tcgdex.net/en/swsh/swsh12.5/logo",
			"name": "Crown Zenith"
		}
	]
}
```
