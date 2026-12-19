---
title: Das Set-Kurzobjekt
description: Referenz eines Pokémon-TCG-Set-Kurzobjekts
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
| cardCount.official | Number |  | Die Anzahl der Karten in diesem Set (angezeigt unten links/rechts auf der Karte) |

## Beispiel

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
