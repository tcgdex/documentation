---
title: Das String-Endpoint-Objekt
description: Referenz des StringEndpoint-Objekts, das von einigen Endpunkten verwendet wird
---

Einige Endpunkte geben eine Liste unterschiedlicher Zeichenkettenwerte zurück (zum Beispiel `/v2/en/types`), während die Abfrage eines bestimmten Werts (zum Beispiel `/v2/en/types/Colorless`) ein `StringEndpoint`-Objekt zurückgibt, das jede Karte enthält, die diesem Wert entspricht.

Dieses Objekt wird von den folgenden Endpunkten verwendet:

- `/categories`
- `/dex-ids`
- `/energy-types`
- `/hp`
- `/illustrators`
- `/rarities`
- `/regulation-marks`
- `/retreats`
- `/stages`
- `/suffixes`
- `/trainer-types`
- `/types`
- `/variants`

## Felder

| Eigenschaft | Typ | Erforderlich | Beschreibung |
| ---- | ---- | ---- | ---- |
| `name` | String | ✅ | Der Zeichenkettenwert, den dieser Endpunkt repräsentiert |
| `cards` | Array of [CardBrief](/de/reference/card-brief) | ✅ | Karten, die dem angegebenen Zeichenkettenwert entsprechen |

## Beispiel

```json
{
	"name": "Colorless",
	"cards": [
		{
			"id": "swsh3-136",
			"localId": "136",
			"name": "Furret",
			"image": "https://assets.tcgdex.net/en/swsh/swsh3/136"
		}
	]
}
```
