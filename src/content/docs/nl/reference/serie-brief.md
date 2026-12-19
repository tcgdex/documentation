---
title: Het korte serieobject
description: Een kleine Pokémon TCG-serie (gebruikt in lijsten)
---

## Velden

| Eigenschap | Type | Mag null zijn | Details |
| ---- | ---- | ---- | ---- |
| id | String |  | De unieke ID van de serie |
| name | String |  | Serienaam |
| logo | String ([Resource](/nl/assets)) | Ja | Serielogo (u kunt .(webp\|png\|jpg) toevoegen om het formaat aan te passen) |

## Voorbeeld

```json
{
	"id": "swsh",
	"name": "Sword & Shield"
},
```
