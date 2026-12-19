---
title: O objeto String Endpoint
description: Referência do objeto StringEndpoint utilizado por alguns endpoints
---

Alguns endpoints devolvem uma lista de valores de cadeia distintos (por exemplo, `/v2/en/types`), enquanto consultar um valor específico (por exemplo, `/v2/en/types/Colorless`) devolve um objeto `StringEndpoint` contendo todos os cartões que correspondem a esse valor.

Este objeto é utilizado pelos seguintes endpoints:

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

| Propriedade | Tipo | Obrigatório | Descrição |
| ---- | ---- | ---- | ---- |
| `name` | String | ✅ | O valor de cadeia que este endpoint representa |
| `cards` | Array of [CardBrief](/pt-pt/reference/card-brief) | ✅ | Cartões que correspondem ao valor de cadeia especificado |

## Exemplo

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
