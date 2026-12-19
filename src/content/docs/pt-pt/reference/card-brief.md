---
title: O objeto resumo de cartão
description: Um cartão Pokémon TCG resumido (utilizado em listas)
---

## Campos

| Propriedade | Tipo | Pode ser nulo | Detalhes |
| ---- | ---- | ---- | ---- |
| id | String |  | O ID único do cartão |
| localId | String |  | ID local do cartão |
| name | String |  | Nome do cartão |
| image | String ([Recurso](/pt-pt/assets)) | Sim | Imagem do cartão (ver Recursos) |

## Exemplo

```json
{
	"id": "swsh3-136",
	"localId": "136",
	"name": "Furret",
	"image": "https://assets.tcgdex.net/en/swsh/swsh3/136"
}
```
