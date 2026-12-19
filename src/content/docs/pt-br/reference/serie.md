---
title: O objeto Série
description: Referência de uma série/era Pokémon TCG
---

## Campos

| Nome | Tipo | Pode ser nulo | Descrição |
| ---- | ---- | ---- | ---- |
| id | String |  | ID exclusivo da série |
| name | String |  | Nome da série |
| logo | String ([Recurso](/pt-br/assets)) | Sim | Logotipo da série (você pode adicionar .(`webp`, `png`, `jpg`) para personalizar o formato) |
| releaseDate | String |  | Data de lançamento da série no formato yyyy-mm-dd |
| firstSet | [Resumo de set](/pt-br/reference/set-brief) |  | O primeiro set lançado nesta série |
| lastSet | [Resumo de set](/pt-br/reference/set-brief) |  | O set mais recente lançado nesta série |
| sets | Array of [Resumo de set](/pt-br/reference/set-brief) |  | A lista de sets vinculados a esta série |

## Exemplo

```json
{
	"id": "swsh",
	"logo": "https://assets.tcgdex.net/en/swsh/swshp/logo",
	"name": "Sword & Shield",
	"sets": [
		{
			"cardCount": {
				"official": 107,
				"total": 166
			},
			"id": "swshp",
			"logo": "https://assets.tcgdex.net/en/swsh/swshp/logo",
			"name": "SWSH Black Star Promos",
			"symbol": "https://assets.tcgdex.net/univ/swsh/swshp/symbol"
		},
		// ...
		{
			"cardCount": {
				"official": 159,
				"total": 230
			},
			"id": "swsh12.5",
			"logo": "https://assets.tcgdex.net/en/swsh/swsh12.5/logo",
			"name": "Crown Zenith"
		}
	]
}
```
