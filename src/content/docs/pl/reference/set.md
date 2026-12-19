---
title: Obiekt Set
description: Dokumentacja setu Pokémon TCG
---

## Pola

| Nazwa | Typ | Może być pusty | Opis |
| ---- | ---- | ---- | ---- |
| id | String |  | Unikalny identyfikator setu |
| name | String |  | Nazwa setu |
| logo | String [Zasób](/pl/assets) | Tak | Logo setu (możesz dodać .(webp\|png\|jpg), aby dostosować format) |
| symbol | String [Zasób](/pl/assets) | Tak | Symbol setu (możesz dodać .(webp\|png\|jpg), aby dostosować format) |
| cardCount | Object |  | Zawiera informacje o liczbie kart w secie |
| cardCount.total | Number |  | Łączna liczba kart w tym secie (w tym ukrytych) |
| cardCount.normal | Number |  | Liczba kart w tym secie, które mają normalny wariant |
| cardCount.official | Number |  | Liczba kart w tym secie (wyświetlana w lewym/prawym dolnym rogu karty) |
| cardCount.reverse | Number |  | Liczba kart w tym secie, które można znaleźć w wersji reverse holo |
| cardCount.holo | Number |  | Liczba kart w tym secie, które można znaleźć w wersji holo |
| cardCount.firstEd | Number |  | Liczba kart w tym secie, które można znaleźć z tagiem firstEdition |
| variants | Object | Tak | Warianty kart dostępne w tym secie |
| variants.normal | Boolean | Tak | Wskazuje, czy istnieją normalne warianty |
| variants.reverse | Boolean | Tak | Wskazuje, czy istnieją warianty reverse holo |
| variants.holo | Boolean | Tak | Wskazuje, czy istnieją warianty holo |
| variants.firstEdition | Boolean | Tak | Wskazuje, czy istnieją warianty pierwszej edycji |
| variants.wPromo | Boolean | Tak | Wskazuje, czy istnieją warianty promocyjne |
| abbreviation | Object |  | Popularne skróty używane dla tego setu |
| abbreviation.official | String |  | Oficjalny skrót używany przez Pokémon Company |
| abbreviation.localized | String |  | Lokalizowany skrót używany w bieżącym języku |
| serie | [SerieBrief](/pl/reference/serie-brief) |  | Informacje o serii |
| tcgOnline | String | Tak | Kod setu dla Pokémon TCG Online |
| releaseDate | String |  | Data premiery setu w formacie yyyy-mm-dd |
| legal | Object |  | Przydatność setu w zawodach |
| legal.standard | Boolean |  | Możliwość użycia tego setu w zawodach standardowych |
| legal.expanded | Boolean |  | Możliwość użycia tego setu w zawodach Expanded |
| boosters | Array | Tak | Wskazuje listę boosterów, które miał ten set |
| boosters[].id | String |  | Unikalny identyfikator boostera |
| boosters[].name | String |  | Lokalizowana nazwa boostera |
| boosters[].logo | String | Tak | Logo boostera |
| boosters[].artwork_front | String | Tak | Przód boostera |
| boosters[].artwork_back | String | Tak | Tył boostera |
| cards | Array of [CardBrief](/pl/reference/card-brief) |  | Lista kart w tym secie |

## Przykład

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
