---
title: O objeto resumo de set
description: Referência de um objeto resumo de set
---

## Campos

| Nome | Tipo | Anulável | Descrição |
| ---- | ---- | ---- | ---- |
| id | String |  | ID único do set |
| name | String |  | Nome do set |
| logo | String [Recurso](/pt/assets) | Sim | Logotipo do set (pode adicionar .(webp\|png\|jpg) para personalizar o formato) |
| symbol | String [Recurso](/pt/assets) | Sim | Símbolo do set (pode adicionar .(webp\|png\|jpg) para personalizar o formato) |
| cardCount | Object |  | Contém informações sobre o número de cartas do set |
| cardCount.total | Number |  | Quantidade total de cartas neste set (incluindo as ocultas) |
| cardCount.official | Number |  | Quantidade de cartas neste set (exibida na parte inferior esquerda/direita da carta) |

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
