---
title: 系列物件
description: Pokémon TCG 系列/時代參考
---

## 欄位

| 名稱 | 類型 | 可為 null | 說明 |
| ---- | ---- | ---- | ---- |
| id | String |  | 系列的唯一 ID |
| name | String |  | 系列名稱 |
| logo | String ([資源](/zh-tw/assets)) | 是 | 系列標誌（你可以新增 .(`webp`, `png`, `jpg`) 以自訂格式） |
| releaseDate | String |  | 系列的發行日期，格式為 yyyy-mm-dd |
| firstSet | [Set 摘要](/zh-tw/reference/set-brief) |  | 此系列中發行的第一個 Set |
| lastSet | [Set 摘要](/zh-tw/reference/set-brief) |  | 此系列中最近發行的 Set |
| sets | Array of [Set 摘要](/zh-tw/reference/set-brief) |  | 與此系列連結的 Set 清單 |

## 範例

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
