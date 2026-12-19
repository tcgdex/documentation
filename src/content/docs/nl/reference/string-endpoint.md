---
title: Het String Endpoint-object
description: Referentie van het StringEndpoint-object dat door sommige endpoints wordt gebruikt
---

Sommige endpoints retourneren een lijst met verschillende stringwaarden (bijvoorbeeld `/v2/en/types`), terwijl het opvragen van een specifieke waarde (bijvoorbeeld `/v2/en/types/Colorless`) een `StringEndpoint`-object retourneert dat elke kaart bevat die bij die waarde past.

Dit object wordt gebruikt door de volgende endpoints:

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

## Velden

| Eigenschap | Type | Vereist | Beschrijving |
| ---- | ---- | ---- | ---- |
| `name` | String | ✅ | De stringwaarde die dit endpoint vertegenwoordigt |
| `cards` | Array of [CardBrief](/nl/reference/card-brief) | ✅ | Kaarten die overeenkomen met de opgegeven stringwaarde |

## Voorbeeld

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
