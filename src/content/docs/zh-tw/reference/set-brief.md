---
title: Set 簡要物件
description: Set 簡要物件的參考資料
---

## 欄位

| 名稱 | 類型 | 可為 null | 說明 |
| ---- | ---- | ---- | ---- |
| id | String |  | Set 的唯一 ID |
| name | String |  | Set 名稱 |
| logo | String [資源](/zh-tw/assets) | 是 | Set 標誌（你可以新增 .(webp\|png\|jpg) 以自訂格式） |
| symbol | String [資源](/zh-tw/assets) | 是 | Set 符號（你可以新增 .(webp\|png\|jpg) 以自訂格式） |
| cardCount | Object |  | 包含 Set 中卡牌數量的資訊 |
| cardCount.total | Number |  | 此 Set 的卡牌總數（包含隱藏卡牌） |
| cardCount.official | Number |  | 此 Set 的卡牌數量（顯示於卡牌左下/右下角） |

## 範例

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
