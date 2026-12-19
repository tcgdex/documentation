---
title: Obiekt skrótu karty
description: Skrócona informacja o karcie Pokémon TCG (używana na listach)
---

## Pola

| Właściwość | Typ | Może być pusty | Szczegóły |
| ---- | ---- | ---- | ---- |
| id | String |  | Unikalny identyfikator karty |
| localId | String |  | Lokalny identyfikator karty |
| name | String |  | Nazwa karty |
| image | String ([Zasób](/pl/assets)) | Tak | Obraz karty (zobacz Zasoby) |

## Przykład

```json
{
	"id": "swsh3-136",
	"localId": "136",
	"name": "Furret",
	"image": "https://assets.tcgdex.net/en/swsh/swsh3/136"
}
```
