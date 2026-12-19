---
title: Das Set-Objekt
description: Referenz eines Pokémon-TCG-Sets
---

## Felder

| Name | Typ | Nullbar | Beschreibung |
| ---- | ---- | ---- | ---- |
| id | String |  | Eindeutige ID des Sets |
| name | String |  | Name des Sets |
| logo | String [Ressource](/de/assets) | Ja | Logo des Sets (Sie können .(webp\|png\|jpg) hinzufügen, um das Format anzupassen) |
| symbol | String [Ressource](/de/assets) | Ja | Symbol des Sets (Sie können .(webp\|png\|jpg) hinzufügen, um das Format anzupassen) |
| cardCount | Object |  | Enthält Informationen über die Anzahl der Karten im Set |
| cardCount.total | Number |  | Die Gesamtzahl der Karten in diesem Set (einschließlich versteckter) |
| cardCount.normal | Number |  | Die Anzahl der Karten in diesem Set, die eine normale Variante haben |
| cardCount.official | Number |  | Die Anzahl der Karten in diesem Set (angezeigt unten links/rechts auf der Karte) |
| cardCount.reverse | Number |  | Die Anzahl der Karten in diesem Set, die als Reverse Holo gefunden werden können |
| cardCount.holo | Number |  | Die Anzahl der Karten in diesem Set, die als Holo gefunden werden können |
| cardCount.firstEd | Number |  | Die Anzahl der Karten in diesem Set, die mit dem firstEdition-Tag gefunden werden können |
| variants | Object | Ja | Kartenvarianten, die in diesem Set verfügbar sind |
| variants.normal | Boolean | Ja | Gibt an, ob normale Varianten existieren |
| variants.reverse | Boolean | Ja | Gibt an, ob Reverse-Holo-Varianten existieren |
| variants.holo | Boolean | Ja | Gibt an, ob Holo-Varianten existieren |
| variants.firstEdition | Boolean | Ja | Gibt an, ob Varianten der ersten Edition existieren |
| variants.wPromo | Boolean | Ja | Gibt an, ob Promo-Varianten existieren |
| abbreviation | Object |  | Häufige Abkürzungen für dieses Set |
| abbreviation.official | String |  | Die offizielle Abkürzung der Pokémon Company |
| abbreviation.localized | String |  | Lokalisierte Abkürzung in der aktuellen Sprache |
| serie | [SerieBrief](/de/reference/serie-brief) |  | Informationen über die Serie |
| tcgOnline | String | Ja | Set-Code für Pokémon TCG Online |
| releaseDate | String |  | Veröffentlichungsdatum des Sets im Format yyyy-mm-dd |
| legal | Object |  | Verwendbarkeit des Sets in Wettbewerben |
| legal.standard | Boolean |  | Möglichkeit, dieses Set in Standard-Wettbewerben zu verwenden |
| legal.expanded | Boolean |  | Möglichkeit, dieses Set in Expanded-Wettbewerben zu verwenden |
| boosters | Array | Ja | Gibt die Liste der Booster an, die dieses Set hatte |
| boosters[].id | String |  | Die eindeutige ID des Boosters |
| boosters[].name | String |  | Der lokalisierte Name des Boosters |
| boosters[].logo | String | Ja | Das Booster-Logo |
| boosters[].artwork_front | String | Ja | Die Vorderseite des Boosters |
| boosters[].artwork_back | String | Ja | Die Rückseite des Boosters |
| cards | Array of [CardBrief](/de/reference/card-brief) |  | Liste der Karten in diesem Set |

## Beispiel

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
