---
title: L'objet Série
description: Référence d'une série/ère Pokémon TCG
---

## Champs

| Nom | Type | Nulable | Description |
| ---- | ---- | ---- | ---- |
| id | String |  | ID unique de la série |
| name | String |  | Nom de la série |
| logo | String ([Ressource](/fr/assets)) | Oui | Logo de la série (vous pouvez ajouter .(`webp`, `png`, `jpg`) pour personnaliser le format) |
| releaseDate | String |  | Date de sortie de la série au format yyyy-mm-dd |
| firstSet | [Résumé de set](/fr/reference/set-brief) |  | Le premier set sorti dans cette série |
| lastSet | [Résumé de set](/fr/reference/set-brief) |  | Le set le plus récent sorti dans cette série |
| sets | Array of [Résumé de set](/fr/reference/set-brief) |  | La liste des sets liés à cette série |

## Exemple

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
