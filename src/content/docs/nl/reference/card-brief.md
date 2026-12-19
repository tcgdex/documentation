---
title: Het korte kaartobject
description: Een beknopte Pokémon TCG-kaart (gebruikt in lijsten)
---

## Velden

| Eigenschap | Type | Mag null zijn | Details |
| ---- | ---- | ---- | ---- |
| id | String |  | De unieke ID van de kaart |
| localId | String |  | Lokale kaart-ID |
| name | String |  | Kaartnaam |
| image | String ([Resource](/nl/assets)) | Ja | Kaartafbeelding (zie Resources) |

## Voorbeeld

```json
{
	"id": "swsh3-136",
	"localId": "136",
	"name": "Furret",
	"image": "https://assets.tcgdex.net/en/swsh/swsh3/136"
}
```
