---
title: Obiekt String Endpoint
description: Dokumentacja obiektu StringEndpoint używanego przez niektóre endpointy
---

Niektóre endpointy zwracają listę unikalnych wartości tekstowych (na przykład `/v2/en/types`), natomiast zapytanie o konkretną wartość (na przykład `/v2/en/types/Colorless`) zwraca obiekt `StringEndpoint` zawierający każdą kartę pasującą do tej wartości.

Ten obiekt jest używany przez następujące endpointy:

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

## Pola

| Właściwość | Typ | Wymagane | Opis |
| ---- | ---- | ---- | ---- |
| `name` | String | ✅ | Wartość tekstowa reprezentowana przez ten endpoint |
| `cards` | Array of [CardBrief](/pl/reference/card-brief) | ✅ | Karty pasujące do określonej wartości tekstowej |

## Przykład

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
