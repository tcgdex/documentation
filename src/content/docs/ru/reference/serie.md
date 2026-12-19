---
title: Объект серии
description: Справочная информация о серии/эре Pokémon TCG
---

## Поля

| Название | Тип | Может быть null | Описание |
| ---- | ---- | ---- | ---- |
| id | String |  | Уникальный ID серии |
| name | String |  | Название серии |
| logo | String ([Ресурс](/ru/assets)) | Да | Логотип серии (можно добавить .(`webp`, `png`, `jpg`), чтобы настроить формат) |
| releaseDate | String |  | Дата выхода серии в формате yyyy-mm-dd |
| firstSet | [Краткие сведения о наборе](/ru/reference/set-brief) |  | Первый набор, выпущенный в этой серии |
| lastSet | [Краткие сведения о наборе](/ru/reference/set-brief) |  | Последний выпущенный набор в этой серии |
| sets | Array of [Краткие сведения о наборе](/ru/reference/set-brief) |  | Список наборов, связанных с этой серией |

## Пример

```json
{
	"id": "swsh",
	"logo": "https://assets.tcgdex.net/en/swsh/swshp/logo",
	"name": "Sword & Shield",
	"sets": [
		{
			"cardCount": {
				"official": 107,
				"total": 166
			},
			"id": "swshp",
			"logo": "https://assets.tcgdex.net/en/swsh/swshp/logo",
			"name": "SWSH Black Star Promos",
			"symbol": "https://assets.tcgdex.net/univ/swsh/swshp/symbol"
		},
		// ...
		{
			"cardCount": {
				"official": 159,
				"total": 230
			},
			"id": "swsh12.5",
			"logo": "https://assets.tcgdex.net/en/swsh/swsh12.5/logo",
			"name": "Crown Zenith"
		}
	]
}
```
