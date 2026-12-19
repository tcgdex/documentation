---
title: Het serieobject
description: Naslag over een Pokémon TCG-serie/tijdperk
---

## Velden

| Naam | Type | Mag null zijn | Beschrijving |
| ---- | ---- | ---- | ---- |
| id | String |  | Unieke ID van de serie |
| name | String |  | Serienaam |
| logo | String ([Resource](/nl/assets)) | Ja | Serielogo (u kunt .(`webp`, `png`, `jpg`) toevoegen om het formaat aan te passen) |
| releaseDate | String |  | De releasedatum van de serie in de vorm yyyy-mm-dd |
| firstSet | [Set-samenvatting](/nl/reference/set-brief) |  | De eerste set die in deze serie is uitgebracht |
| lastSet | [Set-samenvatting](/nl/reference/set-brief) |  | De meest recente set die in deze serie is uitgebracht |
| sets | Array of [Set-samenvatting](/nl/reference/set-brief) |  | De lijst met sets die aan deze serie zijn gekoppeld |

## Voorbeeld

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
