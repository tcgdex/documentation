---
title: O objeto Set
description: Referência de um set de Pokémon TCG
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
| cardCount.normal | Number |  | Quantidade de cartões neste set que têm uma variante normal |
| cardCount.official | Number |  | Quantidade de cartões neste set (apresentada no canto inferior esquerdo/direito do cartão) |
| cardCount.reverse | Number |  | Quantidade de cartões neste set que podem ser encontrados em reverse holo |
| cardCount.holo | Number |  | Quantidade de cartões neste set que podem ser encontrados em holo |
| cardCount.firstEd | Number |  | Quantidade de cartões neste set que podem ser encontrados com a etiqueta firstEdition |
| variants | Object | Sim | Variantes de cartão disponíveis neste set |
| variants.normal | Boolean | Sim | Indica se existem variantes normais |
| variants.reverse | Boolean | Sim | Indica se existem variantes reverse holo |
| variants.holo | Boolean | Sim | Indica se existem variantes holo |
| variants.firstEdition | Boolean | Sim | Indica se existem variantes de primeira edição |
| variants.wPromo | Boolean | Sim | Indica se existem variantes promocionais |
| abbreviation | Object |  | Abreviações comuns utilizadas para este set |
| abbreviation.official | String |  | A abreviação oficial utilizada pela Pokémon Company |
| abbreviation.localized | String |  | Abreviação localizada utilizada no idioma atual |
| serie | [SerieBrief](/pt-pt/reference/serie-brief) |  | Informações sobre a série |
| tcgOnline | String | Sim | Código do set para o Pokémon TCG Online |
| releaseDate | String |  | Data de lançamento do set no formato yyyy-mm-dd |
| legal | Object |  | Utilização do set em competições |
| legal.standard | Boolean |  | Possibilidade de utilizar este set em competições standard |
| legal.expanded | Boolean |  | Possibilidade de utilizar este set em competições Expanded |
| boosters | Array | Sim | Indica a lista de boosters deste set |
| boosters[].id | String |  | ID único do booster |
| boosters[].name | String |  | Nome localizado do booster |
| boosters[].logo | String | Sim | Logótipo do booster |
| boosters[].artwork_front | String | Sim | Frente do booster |
| boosters[].artwork_back | String | Sim | Verso do booster |
| cards | Array of [CardBrief](/pt-pt/reference/card-brief) |  | Lista de cartões deste set |

## Exemplo

```json
{
	"cardCount": {
		"firstEd": 0,
		"holo": 64,
		"normal": 137,
		"official": 189,
		"reverse": 155,
		"total": 201
	},
	"cards": [
		{
			"id": "swsh3-1",
			"image": "https://assets.tcgdex.net/en/swsh/swsh3/1",
			"localId": "1",
			"name": "Butterfree V"
		},
		// ...
		{
			"id": "swsh3-136",
			"image": "https://assets.tcgdex.net/en/swsh/swsh3/136",
			"localId": "136",
			"name": "Furret"
		},
		// ...
		{
			"id": "swsh3-201",
			"image": "https://assets.tcgdex.net/en/swsh/swsh3/201",
			"localId": "201",
			"name": "Capture Energy"
		}
	],
	"id": "swsh3",
	"legal": {
		"expanded": true,
		"standard": false
	},
	"logo": "https://assets.tcgdex.net/en/swsh/swsh3/logo",
	"name": "Darkness Ablaze",
	"releaseDate": "2020-08-14",
	"serie": {
		"id": "swsh",
		"name": "Sword & Shield"
	},
	"symbol": "https://assets.tcgdex.net/univ/swsh/swsh3/symbol"
}
```
