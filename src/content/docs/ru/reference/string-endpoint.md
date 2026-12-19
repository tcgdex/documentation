---
title: Объект String Endpoint
description: Справочная информация об объекте StringEndpoint, используемом некоторыми эндпоинтами
---

Некоторые эндпоинты возвращают список различных строковых значений (например, `/v2/en/types`), а запрос конкретного значения (например, `/v2/en/types/Colorless`) возвращает объект `StringEndpoint`, содержащий все карты, соответствующие этому значению.

Этот объект используется следующими эндпоинтами:

- `/categories`
- `/dex-ids`
- `/energy-types`
- `/hp`
- `/illustrators`
- `/rarities`
- `/regulation-marks`
- `/retreats`
- `/stages`
- `/suffixes`
- `/trainer-types`
- `/types`
- `/variants`

## Поля

| Свойство | Тип | Обязательно | Описание |
| ---- | ---- | ---- | ---- |
| `name` | String | ✅ | Строковое значение, которое представляет этот эндпоинт |
| `cards` | Array of [CardBrief](/ru/reference/card-brief) | ✅ | Карты, соответствующие указанному строковому значению |

## Пример

```json
{
	"name": "Colorless",
	"cards": [
		{
			"id": "swsh3-136",
			"localId": "136",
			"name": "Furret",
			"image": "https://assets.tcgdex.net/en/swsh/swsh3/136"
		}
	]
}
```
