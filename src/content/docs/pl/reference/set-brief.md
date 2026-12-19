---
title: Obiekt skrótu setu
description: Dokumentacja obiektu skrótu setu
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
| cardCount.official | Number |  | Liczba kart w tym secie (wyświetlana w lewym/prawym dolnym rogu karty) |

## Przykład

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
