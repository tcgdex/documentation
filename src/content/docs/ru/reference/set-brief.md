---
title: Объект кратких данных набора
description: Справочная информация об объекте кратких данных набора
---

## Поля

| Название | Тип | Может быть null | Описание |
| ---- | ---- | ---- | ---- |
| id | String |  | Уникальный ID набора |
| name | String |  | Название набора |
| logo | String [Ресурс](/ru/assets) | Да | Логотип набора (можно добавить .(webp\|png\|jpg), чтобы настроить формат) |
| symbol | String [Ресурс](/ru/assets) | Да | Символ набора (можно добавить .(webp\|png\|jpg), чтобы настроить формат) |
| cardCount | Object |  | Содержит информацию о количестве карт в наборе |
| cardCount.total | Number |  | Общее количество карт в этом наборе (включая скрытые) |
| cardCount.official | Number |  | Количество карт в этом наборе (отображается в нижнем левом/правом углу карты) |

## Пример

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
