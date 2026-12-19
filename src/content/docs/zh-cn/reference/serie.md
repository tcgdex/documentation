---
title: 系列对象
description: Pokémon TCG 系列/时代参考
---

## 字段

| 名称 | 类型 | 可为 null | 描述 |
| ---- | ---- | ---- | ---- |
| id | String |  | 系列的唯一 ID |
| name | String |  | 系列名称 |
| logo | String ([资源](/zh-cn/assets)) | 是 | 系列标志（你可以添加 .(`webp`, `png`, `jpg`) 以自定义格式） |
| releaseDate | String |  | 系列的发布日期，格式为 yyyy-mm-dd |
| firstSet | [Set 摘要](/zh-cn/reference/set-brief) |  | 此系列中发布的第一个 Set |
| lastSet | [Set 摘要](/zh-cn/reference/set-brief) |  | 此系列中最新发布的 Set |
| sets | Array of [Set 摘要](/zh-cn/reference/set-brief) |  | 与此系列关联的 Set 列表 |

## 示例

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
