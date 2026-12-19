---
title: L'oggetto riepilogo set
description: Riferimento di un oggetto riepilogo set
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
| cardCount.official | Number |  | Numero di carte di questo set (mostrato in basso a sinistra/destra sulla carta) |

## Esempio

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
