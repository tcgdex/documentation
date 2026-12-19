---
title: Объект кратких данных карты
description: Краткие данные карты Pokémon TCG (используются в списках)
---

## Поля

| Свойство | Тип | Может быть null | Подробности |
| ---- | ---- | ---- | ---- |
| id | String |  | Уникальный ID карты |
| localId | String |  | Локальный ID карты |
| name | String |  | Название карты |
| image | String ([Ресурс](/ru/assets)) | Да | Изображение карты (см. Ресурсы) |

## Пример

```json
{
	"id": "swsh3-136",
	"localId": "136",
	"name": "Furret",
	"image": "https://assets.tcgdex.net/en/swsh/swsh3/136"
}
```
