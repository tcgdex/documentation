---
title: O objeto String Endpoint
description: Referência do objeto StringEndpoint usado por alguns endpoints
---

Alguns endpoints retornam uma lista de valores de string distintos (por exemplo, `/v2/en/types`), enquanto consultar um valor específico (por exemplo, `/v2/en/types/Colorless`) retorna um objeto `StringEndpoint` contendo todas as cartas que correspondem a esse valor.

Este objeto é usado pelos seguintes endpoints:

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
| `name` | String | ✅ | O valor de string que este endpoint representa |
| `cards` | Array of [CardBrief](/pt-br/reference/card-brief) | ✅ | Cartas que correspondem ao valor de string especificado |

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
