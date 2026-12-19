---
title: L'oggetto riepilogo carta
description: Una carta Pokémon TCG sintetica (usata negli elenchi)
---

## Campi

| Proprietà | Tipo | Annullabile | Dettagli |
| ---- | ---- | ---- | ---- |
| id | String |  | L'ID univoco della carta |
| localId | String |  | ID locale della carta |
| name | String |  | Nome della carta |
| image | String ([Risorsa](/it/assets)) | Sì | Immagine della carta (vedi Risorse) |

## Esempio

```json
{
	"id": "swsh3-136",
	"localId": "136",
	"name": "Furret",
	"image": "https://assets.tcgdex.net/en/swsh/swsh3/136"
}
```
