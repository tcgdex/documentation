---
title: Das Serien-Objekt
description: Referenz einer Pokémon-TCG-Serie/Ära
---

## Felder

| Name | Typ | Nullbar | Beschreibung |
| ---- | ---- | ---- | ---- |
| id | String |  | Eindeutige ID der Serie |
| name | String |  | Serienname |
| logo | String ([Ressource](/de/assets)) | Ja | Serienlogo (Sie können .(`webp`, `png`, `jpg`) hinzufügen, um das Format anzupassen) |
| releaseDate | String |  | Das Veröffentlichungsdatum der Serie im Format yyyy-mm-dd |
| firstSet | [Set-Kurzinfo](/de/reference/set-brief) |  | Das erste in dieser Serie veröffentlichte Set |
| lastSet | [Set-Kurzinfo](/de/reference/set-brief) |  | Das neueste in dieser Serie veröffentlichte Set |
| sets | Array of [Set-Kurzinfo](/de/reference/set-brief) |  | Die Liste der mit dieser Serie verknüpften Sets |

## Beispiel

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
