---
title: Obiekt serii
description: Dokumentacja serii/ery Pokémon TCG
---

## Pola

| Nazwa | Typ | Może być pusty | Opis |
| ---- | ---- | ---- | ---- |
| id | String |  | Unikalny identyfikator serii |
| name | String |  | Nazwa serii |
| logo | String ([Zasób](/pl/assets)) | Tak | Logo serii (możesz dodać .(`webp`, `png`, `jpg`), aby dostosować format) |
| releaseDate | String |  | Data wydania serii w formacie yyyy-mm-dd |
| firstSet | [Skrót setu](/pl/reference/set-brief) |  | Pierwszy set wydany w tej serii |
| lastSet | [Skrót setu](/pl/reference/set-brief) |  | Najnowszy set wydany w tej serii |
| sets | Array of [Skrót setu](/pl/reference/set-brief) |  | Lista setów powiązanych z tą serią |

## Przykład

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
