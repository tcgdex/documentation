---
title: Het korte setobject
description: Referentie van een kort Pokémon TCG-setobject
---

## Velden

| Naam | Type | Mag null zijn | Beschrijving |
| ---- | ---- | ---- | ---- |
| id | String |  | De unieke ID van de set |
| name | String |  | Naam van de set |
| logo | String [Resource](/nl/assets) | Ja | Logo van de set (u kunt .(webp\|png\|jpg) toevoegen om het formaat aan te passen) |
| symbol | String [Resource](/nl/assets) | Ja | Symbool van de set (u kunt .(webp\|png\|jpg) toevoegen om het formaat aan te passen) |
| cardCount | Object |  | Bevat informatie over het aantal kaarten in de set |
| cardCount.total | Number |  | Het totale aantal kaarten in deze set (inclusief verborgen) |
| cardCount.official | Number |  | Het aantal kaarten in deze set (weergegeven linksonder/rechtsonder op de kaart) |

## Voorbeeld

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
