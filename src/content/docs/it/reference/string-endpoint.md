---
title: L'oggetto String Endpoint
description: Riferimento all'oggetto StringEndpoint usato da alcuni endpoint
---

Alcuni endpoint restituiscono un elenco di valori stringa distinti (ad esempio `/v2/en/types`), mentre l'interrogazione di un valore specifico (ad esempio `/v2/en/types/Colorless`) restituisce un oggetto `StringEndpoint` contenente ogni carta che corrisponde a quel valore.

Questo oggetto è utilizzato dai seguenti endpoint:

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

## Campi

| Proprietà | Tipo | Obbligatorio | Descrizione |
| ---- | ---- | ---- | ---- |
| `name` | String | ✅ | Il valore stringa che questo endpoint rappresenta |
| `cards` | Array of [CardBrief](/it/reference/card-brief) | ✅ | Carte corrispondenti al valore stringa specificato |

## Esempio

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
