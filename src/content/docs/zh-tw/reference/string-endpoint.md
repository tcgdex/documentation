---
title: String Endpoint 物件
description: 部分端點所使用的 StringEndpoint 物件參考
---

某些端點會回傳一份不重複的字串值清單（例如 `/v2/en/types`），而查詢特定值（例如 `/v2/en/types/Colorless`）時，則會回傳一個包含所有符合該值卡牌的 `StringEndpoint` 物件。

此物件由以下端點使用：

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

## 欄位

| 屬性 | 類型 | 必填 | 說明 |
| ---- | ---- | ---- | ---- |
| `name` | String | ✅ | 此端點所代表的字串值 |
| `cards` | Array of [CardBrief](/zh-tw/reference/card-brief) | ✅ | 符合指定字串值的卡牌 |

## 範例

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
