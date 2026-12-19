---
title: Het Set-object
description: Referentie van een Pokémon TCG-set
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
| cardCount.normal | Number |  | Het aantal kaarten in deze set met een normale variant |
| cardCount.official | Number |  | Het aantal kaarten in deze set (weergegeven linksonder/rechtsonder op de kaart) |
| cardCount.reverse | Number |  | Het aantal kaarten in deze set dat kan worden gevonden als reverse holo |
| cardCount.holo | Number |  | Het aantal kaarten in deze set dat kan worden gevonden als holo |
| cardCount.firstEd | Number |  | Het aantal kaarten in deze set dat kan worden gevonden met de firstEdition-tag |
| variants | Object | Ja | Kaartvarianten die beschikbaar zijn in deze set |
| variants.normal | Boolean | Ja | Geeft aan of normale varianten bestaan |
| variants.reverse | Boolean | Ja | Geeft aan of reverse holo-varianten bestaan |
| variants.holo | Boolean | Ja | Geeft aan of holo-varianten bestaan |
| variants.firstEdition | Boolean | Ja | Geeft aan of varianten van de eerste editie bestaan |
| variants.wPromo | Boolean | Ja | Geeft aan of promotievarianten bestaan |
| abbreviation | Object |  | Veelgebruikte afkortingen voor deze set |
| abbreviation.official | String |  | De officiële afkorting die door Pokémon Company wordt gebruikt |
| abbreviation.localized | String |  | Gelokaliseerde afkorting die in de huidige taal wordt gebruikt |
| serie | [SerieBrief](/nl/reference/serie-brief) |  | Informatie over de serie |
| tcgOnline | String | Ja | Set-code voor Pokémon TCG Online |
| releaseDate | String |  | Releasedatum van de set in het formaat yyyy-mm-dd |
| legal | Object |  | Bruikbaarheid van de set in toernooien |
| legal.standard | Boolean |  | Mogelijkheid om deze set te gebruiken in standaardtoernooien |
| legal.expanded | Boolean |  | Mogelijkheid om deze set te gebruiken in Expanded-toernooien |
| boosters | Array | Ja | Geeft de lijst met boosters weer die deze set had |
| boosters[].id | String |  | De unieke ID van de booster |
| boosters[].name | String |  | De gelokaliseerde naam van de booster |
| boosters[].logo | String | Ja | Het boosterlogo |
| boosters[].artwork_front | String | Ja | De voorkant van de booster |
| boosters[].artwork_back | String | Ja | De achterkant van de booster |
| cards | Array of [CardBrief](/nl/reference/card-brief) |  | Lijst met kaarten in deze set |

## Voorbeeld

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
