---
title: String Endpoint 对象
description: 某些端点使用的 StringEndpoint 对象参考
---

某些端点返回一组不同的字符串值（例如 `/v2/en/types`），而查询特定值（例如 `/v2/en/types/Colorless`）会返回一个 `StringEndpoint` 对象，其中包含所有与该值匹配的卡牌。

此对象由以下端点使用：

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

## 字段

| 属性 | 类型 | 必填 | 描述 |
| ---- | ---- | ---- | ---- |
| `name` | String | ✅ | 此端点表示的字符串值 |
| `cards` | Array of [CardBrief](/zh-cn/reference/card-brief) | ✅ | 与指定字符串值匹配的卡牌 |

## 示例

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
