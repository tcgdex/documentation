---
title: O objeto Set
description: Referência de um set de Pokémon TCG
---

## Campos

| Nome | Tipo | Pode ser nulo | Descrição |
| ---- | ---- | ---- | ---- |
| id | String |  | ID exclusivo do set |
| name | String |  | Nome do set |
| logo | String [Recurso](/pt-br/assets) | Sim | Logotipo do set (você pode adicionar .(webp\|png\|jpg) para personalizar o formato) |
| symbol | String [Recurso](/pt-br/assets) | Sim | Símbolo do set (você pode adicionar .(webp\|png\|jpg) para personalizar o formato) |
| cardCount | Object |  | Contém informações sobre o número de cartas do set |
| cardCount.total | Number |  | Quantidade total de cartas neste set (incluindo as ocultas) |
| cardCount.normal | Number |  | Quantidade de cartas neste set que possuem uma variante normal |
| cardCount.official | Number |  | Quantidade de cartas neste set (exibida na parte inferior esquerda/direita da carta) |
| cardCount.reverse | Number |  | Quantidade de cartas neste set que podem ser encontradas em reverse holo |
| cardCount.holo | Number |  | Quantidade de cartas neste set que podem ser encontradas em holo |
| cardCount.firstEd | Number |  | Quantidade de cartas neste set que podem ser encontradas com a tag firstEdition |
| variants | Object | Sim | Variantes de carta disponíveis neste set |
| variants.normal | Boolean | Sim | Indica se existem variantes normais |
| variants.reverse | Boolean | Sim | Indica se existem variantes reverse holo |
| variants.holo | Boolean | Sim | Indica se existem variantes holo |
| variants.firstEdition | Boolean | Sim | Indica se existem variantes de primeira edição |
| variants.wPromo | Boolean | Sim | Indica se existem variantes promocionais |
| abbreviation | Object |  | Abreviações comuns usadas para este set |
| abbreviation.official | String |  | A abreviação oficial usada pela Pokémon Company |
| abbreviation.localized | String |  | Abreviação localizada usada no idioma atual |
| serie | [SerieBrief](/pt-br/reference/serie-brief) |  | Informações sobre a série |
| tcgOnline | String | Sim | Código do set no Pokémon TCG Online |
| releaseDate | String |  | Data de lançamento do set no formato yyyy-mm-dd |
| legal | Object |  | Usabilidade do set em competições |
| legal.standard | Boolean |  | Possibilidade de usar este set em competições padrão |
| legal.expanded | Boolean |  | Possibilidade de usar este set em competições Expanded |
| boosters | Array | Sim | Indica a lista de boosters que este set possuía |
| boosters[].id | String |  | ID exclusivo do booster |
| boosters[].name | String |  | Nome localizado do booster |
| boosters[].logo | String | Sim | Logotipo do booster |
| boosters[].artwork_front | String | Sim | Frente do booster |
| boosters[].artwork_back | String | Sim | Parte de trás do booster |
| cards | Array of [CardBrief](/pt-br/reference/card-brief) |  | Lista de cartas deste set |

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
