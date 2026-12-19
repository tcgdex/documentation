---
title: El objeto String Endpoint
description: Referencia del objeto StringEndpoint utilizado por algunos endpoints
---

Algunos endpoints devuelven una lista de valores de cadena distintos (por ejemplo, `/v2/en/types`), mientras que consultar un valor específico (por ejemplo, `/v2/en/types/Colorless`) devuelve un objeto `StringEndpoint` que contiene todas las cartas que coinciden con ese valor.

Este objeto es utilizado por los siguientes endpoints:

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

## Campos

| Propiedad | Tipo | Requerido | Descripción |
| ---- | ---- | ---- | ---- |
| `name` | String | ✅ | El valor de cadena que representa este endpoint |
| `cards` | Array of [CardBrief](/es/reference/card-brief) | ✅ | Cartas que coinciden con el valor de cadena especificado |

## Ejemplo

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
