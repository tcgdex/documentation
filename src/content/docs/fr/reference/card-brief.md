---
title: L'objet résumé de carte
description: Une brève carte Pokémon TCG (utilisée dans les listes)
---

## Champs

| Propriété | Type | Nulable | Détails |
| ---- | ---- | ---- | ---- |
| id | String |  | L'ID unique de la carte |
| localId | String |  | ID local de la carte |
| name | String |  | Nom de la carte |
| image | String ([Ressource](/fr/assets)) | Oui | Image de la carte (voir Ressources) |

## Exemple

```json
{
	"id": "swsh3-136",
	"localId": "136",
	"name": "Furret",
	"image": "https://assets.tcgdex.net/en/swsh/swsh3/136"
}
```
