---
title: Das Karten-Kurzobjekt
description: Eine kurze Pokémon-TCG-Karte (wird in Listen verwendet)
---

## Felder

| Eigenschaft | Typ | Nullbar | Details |
| ---- | ---- | ---- | ---- |
| id | String |  | Die eindeutige ID der Karte |
| localId | String |  | Lokale Karten-ID |
| name | String |  | Kartenname |
| image | String ([Ressource](/de/assets)) | Ja | Kartenbild (siehe Ressourcen) |

## Beispiel

```json
{
	"id": "swsh3-136",
	"localId": "136",
	"name": "Furret",
	"image": "https://assets.tcgdex.net/en/swsh/swsh3/136"
}
```
