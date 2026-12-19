---
title: O objeto resumo de set
description: Referência de um objeto resumo de set
---

## Campos

| Nome | Tipo | Pode ser nulo | Descrição |
| ---- | ---- | ---- | ---- |
| id | String |  | ID único do set |
| name | String |  | Nome do set |
| logo | String [Recurso](/pt-pt/assets) | Sim | Logótipo do set (pode adicionar .(webp\|png\|jpg) para personalizar o formato) |
| symbol | String [Recurso](/pt-pt/assets) | Sim | Símbolo do set (pode adicionar .(webp\|png\|jpg) para personalizar o formato) |
| cardCount | Object |  | Contém informações sobre o número de cartões do set |
| cardCount.total | Number |  | Quantidade total de cartões neste set (incluindo os ocultos) |
| cardCount.official | Number |  | Quantidade de cartões neste set (apresentada no canto inferior esquerdo/direito do cartão) |

## Exemplo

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
