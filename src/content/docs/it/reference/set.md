---
title: L'oggetto Set
description: Riferimento di un set Pokémon TCG
---

## Campi

| Nome | Tipo | Annullabile | Descrizione |
| ---- | ---- | ---- | ---- |
| id | String |  | ID univoco del set |
| name | String |  | Nome del set |
| logo | String [Risorsa](/it/assets) | Sì | Logo del set (puoi aggiungere .(webp\|png\|jpg) per personalizzare il formato) |
| symbol | String [Risorsa](/it/assets) | Sì | Simbolo del set (puoi aggiungere .(webp\|png\|jpg) per personalizzare il formato) |
| cardCount | Object |  | Contiene informazioni sul numero di carte del set |
| cardCount.total | Number |  | Numero totale di carte in questo set (incluse quelle nascoste) |
| cardCount.normal | Number |  | Numero di carte di questo set che hanno una variante normale |
| cardCount.official | Number |  | Numero di carte di questo set (mostrato in basso a sinistra/destra sulla carta) |
| cardCount.reverse | Number |  | Numero di carte di questo set che si possono trovare in reverse holo |
| cardCount.holo | Number |  | Numero di carte di questo set che si possono trovare in holo |
| cardCount.firstEd | Number |  | Numero di carte di questo set che si possono trovare con il tag firstEdition |
| variants | Object | Sì | Varianti di carta disponibili in questo set |
| variants.normal | Boolean | Sì | Indica se esistono varianti normali |
| variants.reverse | Boolean | Sì | Indica se esistono varianti reverse holo |
| variants.holo | Boolean | Sì | Indica se esistono varianti holo |
| variants.firstEdition | Boolean | Sì | Indica se esistono varianti prima edizione |
| variants.wPromo | Boolean | Sì | Indica se esistono varianti promozionali |
| abbreviation | Object |  | Abbreviazioni comuni usate per questo set |
| abbreviation.official | String |  | L'abbreviazione ufficiale usata da Pokémon Company |
| abbreviation.localized | String |  | Abreviazione localizzata usata nella lingua corrente |
| serie | [SerieBrief](/it/reference/serie-brief) |  | Informazioni sulla serie |
| tcgOnline | String | Sì | Codice del set per Pokémon TCG Online |
| releaseDate | String |  | Data di uscita del set nel formato yyyy-mm-dd |
| legal | Object |  | Utilizzabilità del set nelle competizioni |
| legal.standard | Boolean |  | Possibilità di usare questo set nelle competizioni standard |
| legal.expanded | Boolean |  | Possibilità di usare questo set nelle competizioni Expanded |
| boosters | Array | Sì | Indica l'elenco dei booster di questo set |
| boosters[].id | String |  | ID univoco del booster |
| boosters[].name | String |  | Nome localizzato del booster |
| boosters[].logo | String | Sì | Logo del booster |
| boosters[].artwork_front | String | Sì | Fronte del booster |
| boosters[].artwork_back | String | Sì | Retro del booster |
| cards | Array of [CardBrief](/it/reference/card-brief) |  | Elenco delle carte di questo set |

## Esempio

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
