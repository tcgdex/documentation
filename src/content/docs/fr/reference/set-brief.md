---
title: L'objet résumé de set
description: Référence d'un objet résumé de set
---

## Champs

| Nom | Type | Nulable | Description |
| ---- | ---- | ---- | ---- |
| id | String |  | ID unique du set |
| name | String |  | Nom du set |
| logo | String [Ressource](/fr/assets) | Oui | Logo du set (vous pouvez ajouter .(webp\|png\|jpg) pour personnaliser le format) |
| symbol | String [Ressource](/fr/assets) | Oui | Symbole du set (vous pouvez ajouter .(webp\|png\|jpg) pour personnaliser le format) |
| cardCount | Object |  | Contient des informations sur le nombre de cartes du set |
| cardCount.total | Number |  | Nombre total de cartes de ce set (y compris les cartes cachées) |
| cardCount.official | Number |  | Nombre de cartes de ce set (affiché en bas à gauche/droite de la carte) |

## Exemple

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
