---
title: L'objet String Endpoint
description: Référence de l'objet StringEndpoint utilisé par certains endpoints
---

Certains endpoints renvoient une liste de valeurs de chaîne distinctes (par exemple `/v2/en/types`), tandis que l'interrogation d'une valeur spécifique (par exemple `/v2/en/types/Colorless`) renvoie un objet `StringEndpoint` contenant toutes les cartes correspondant à cette valeur.

Cet objet est utilisé par les endpoints suivants :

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

## Champs

| Propriété | Type | Requis | Description |
| ---- | ---- | ---- | ---- |
| `name` | String | ✅ | La valeur de chaîne que cet endpoint représente |
| `cards` | Array of [CardBrief](/fr/reference/card-brief) | ✅ | Cartes correspondant à la valeur de chaîne spécifiée |

## Exemple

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
