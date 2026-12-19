---
title: Объект Set
description: Справочная информация о наборе Pokémon TCG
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
| cardCount.normal | Number |  | Количество карт в этом наборе, имеющих обычный вариант |
| cardCount.official | Number |  | Количество карт в этом наборе (отображается в нижнем левом/правом углу карты) |
| cardCount.reverse | Number |  | Количество карт в этом наборе, которые можно найти в reverse holo |
| cardCount.holo | Number |  | Количество карт в этом наборе, которые можно найти в holo |
| cardCount.firstEd | Number |  | Количество карт в этом наборе, которые можно найти с тегом firstEdition |
| variants | Object | Да | Варианты карт, доступные в этом наборе |
| variants.normal | Boolean | Да | Указывает, существуют ли обычные варианты |
| variants.reverse | Boolean | Да | Указывает, существуют ли варианты reverse holo |
| variants.holo | Boolean | Да | Указывает, существуют ли варианты holo |
| variants.firstEdition | Boolean | Да | Указывает, существуют ли варианты первого издания |
| variants.wPromo | Boolean | Да | Указывает, существуют ли промо-варианты |
| abbreviation | Object |  | Распространённые сокращения для этого набора |
| abbreviation.official | String |  | Официальное сокращение, используемое Pokémon Company |
| abbreviation.localized | String |  | Локализованное сокращение, используемое в текущем языке |
| serie | [SerieBrief](/ru/reference/serie-brief) |  | Информация о серии |
| tcgOnline | String | Да | Код набора для Pokémon TCG Online |
| releaseDate | String |  | Дата выхода набора в формате yyyy-mm-dd |
| legal | Object |  | Применимость набора в соревнованиях |
| legal.standard | Boolean |  | Возможность использовать этот набор в стандартных соревнованиях |
| legal.expanded | Boolean |  | Возможность использовать этот набор в соревнованиях Expanded |
| boosters | Array | Да | Указывает список бустеров этого набора |
| boosters[].id | String |  | Уникальный ID бустера |
| boosters[].name | String |  | Локализованное название бустера |
| boosters[].logo | String | Да | Логотип бустера |
| boosters[].artwork_front | String | Да | Лицевая сторона бустера |
| boosters[].artwork_back | String | Да | Обратная сторона бустера |
| cards | Array of [CardBrief](/ru/reference/card-brief) |  | Список карт в этом наборе |

## Пример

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
