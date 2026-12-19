---
title: L'objet Set
description: Référence d'un set Pokémon TCG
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
| cardCount.normal | Number |  | Nombre de cartes de ce set ayant une variante normale |
| cardCount.official | Number |  | Nombre de cartes de ce set (affiché en bas à gauche/droite de la carte) |
| cardCount.reverse | Number |  | Nombre de cartes de ce set pouvant être trouvées en reverse holo |
| cardCount.holo | Number |  | Nombre de cartes de ce set pouvant être trouvées en holo |
| cardCount.firstEd | Number |  | Nombre de cartes de ce set pouvant être trouvées avec le tag firstEdition |
| variants | Object | Oui | Variantes de cartes disponibles dans ce set |
| variants.normal | Boolean | Oui | Indique si des variantes normales existent |
| variants.reverse | Boolean | Oui | Indique si des variantes reverse holo existent |
| variants.holo | Boolean | Oui | Indique si des variantes holo existent |
| variants.firstEdition | Boolean | Oui | Indique si des variantes de première édition existent |
| variants.wPromo | Boolean | Oui | Indique si des variantes promotionnelles existent |
| abbreviation | Object |  | Abréviations courantes utilisées pour ce set |
| abbreviation.official | String |  | L'abréviation officielle utilisée par Pokémon Company |
| abbreviation.localized | String |  | Abréviation localisée utilisée dans la langue actuelle |
| serie | [SerieBrief](/fr/reference/serie-brief) |  | Informations sur la série |
| tcgOnline | String | Oui | Code du set pour Pokémon TCG Online |
| releaseDate | String |  | Date de sortie du set au format yyyy-mm-dd |
| legal | Object |  | Utilisabilité du set en compétition |
| legal.standard | Boolean |  | Possibilité d'utiliser ce set dans les compétitions standard |
| legal.expanded | Boolean |  | Possibilité d'utiliser ce set dans les compétitions Expanded |
| boosters | Array | Oui | Indique la liste des boosters de ce set |
| boosters[].id | String |  | ID unique du booster |
| boosters[].name | String |  | Nom localisé du booster |
| boosters[].logo | String | Oui | Logo du booster |
| boosters[].artwork_front | String | Oui | Recto du booster |
| boosters[].artwork_back | String | Oui | Verso du booster |
| cards | Array of [CardBrief](/fr/reference/card-brief) |  | Liste des cartes de ce set |

## Exemple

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
