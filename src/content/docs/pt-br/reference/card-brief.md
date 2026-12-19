---
title: O objeto resumo da carta
description: Uma carta Pokémon TCG resumida (usada em listas)
---

## Campos

| Propriedade | Tipo | Pode ser nulo | Detalhes |
| ---- | ---- | ---- | ---- |
| id | String |  | O ID exclusivo da carta |
| localId | String |  | ID local da carta |
| name | String |  | Nome da carta |
| image | String ([Recurso](/pt-br/assets)) | Sim | Imagem da carta (veja Recursos) |

## Exemplo

```json
{
	"id": "swsh3-136",
	"localId": "136",
	"name": "Furret",
	"image": "https://assets.tcgdex.net/en/swsh/swsh3/136"
}
```
