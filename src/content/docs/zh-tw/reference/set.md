---
title: Set 物件
description: Pokémon TCG Set 的參考資料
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
| cardCount.normal | Number |  | 此 Set 中具有一般變體的卡牌數量 |
| cardCount.official | Number |  | 此 Set 的卡牌數量（顯示於卡牌左下/右下角） |
| cardCount.reverse | Number |  | 此 Set 中可作為 reverse holo 找到的卡牌數量 |
| cardCount.holo | Number |  | 此 Set 中可作為 holo 找到的卡牌數量 |
| cardCount.firstEd | Number |  | 此 Set 中可帶有 firstEdition 標籤找到的卡牌數量 |
| variants | Object | 是 | 此 Set 中可用的卡牌變體 |
| variants.normal | Boolean | 是 | 表示一般變體是否存在 |
| variants.reverse | Boolean | 是 | 表示 reverse holo 變體是否存在 |
| variants.holo | Boolean | 是 | 表示 holo 變體是否存在 |
| variants.firstEdition | Boolean | 是 | 表示初版變體是否存在 |
| variants.wPromo | Boolean | 是 | 表示宣傳變體是否存在 |
| abbreviation | Object |  | 此 Set 常用的縮寫 |
| abbreviation.official | String |  | Pokémon Company 使用的官方縮寫 |
| abbreviation.localized | String |  | 目前語言使用的本地化縮寫 |
| serie | [SerieBrief](/zh-tw/reference/serie-brief) |  | 系列的相關資訊 |
| tcgOnline | String | 是 | Pokémon TCG Online 的 Set 代碼 |
| releaseDate | String |  | Set 發行日期（格式為 yyyy-mm-dd） |
| legal | Object |  | Set 在比賽中的可用性 |
| legal.standard | Boolean |  | 此 Set 能否用於 standard 比賽 |
| legal.expanded | Boolean |  | 此 Set 能否用於 Expanded 比賽 |
| boosters | Array | 是 | 指出此 Set 曾包含的補充包清單 |
| boosters[].id | String |  | 補充包的唯一 ID |
| boosters[].name | String |  | 補充包的本地化名稱 |
| boosters[].logo | String | 是 | 補充包的標誌 |
| boosters[].artwork_front | String | 是 | 補充包的正面 |
| boosters[].artwork_back | String | 是 | 補充包的背面 |
| cards | Array of [CardBrief](/zh-tw/reference/card-brief) |  | 此 Set 的卡牌清單 |

## 範例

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
