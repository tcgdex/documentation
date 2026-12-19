---
title: L'oggetto Serie
description: Riferimento a una serie/era Pokémon TCG
---

## Campi

| Nome | Tipo | Annullabile | Descrizione |
| ---- | ---- | ---- | ---- |
| id | String |  | ID univoco della serie |
| name | String |  | Nome della serie |
| logo | String ([Risorsa](/it/assets)) | Sì | Logo della serie (puoi aggiungere .(`webp`, `png`, `jpg`) per personalizzare il formato) |
| releaseDate | String |  | Data di uscita della serie nel formato yyyy-mm-dd |
| firstSet | [Riepilogo del set](/it/reference/set-brief) |  | Il primo set uscito in questa serie |
| lastSet | [Riepilogo del set](/it/reference/set-brief) |  | Il set più recente uscito in questa serie |
| sets | Array of [Riepilogo del set](/it/reference/set-brief) |  | L'elenco dei set collegati a questa serie |

## Esempio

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
