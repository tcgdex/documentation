---
title: シリーズオブジェクト
description: Pokémon TCG のシリーズ/時代のリファレンス
---

## フィールド

| 名前 | 型 | null 許容 | 説明 |
| ---- | ---- | ---- | ---- |
| id | String |  | シリーズの一意の ID |
| name | String |  | シリーズ名 |
| logo | String ([アセット](/ja/assets)) | はい | シリーズのロゴ（.(`webp`, `png`, `jpg`) を追加して形式をカスタマイズできます） |
| releaseDate | String |  | シリーズの発売日（形式 yyyy-mm-dd） |
| firstSet | [セット概要](/ja/reference/set-brief) |  | このシリーズで最初に発売されたセット |
| lastSet | [セット概要](/ja/reference/set-brief) |  | このシリーズで最新に発売されたセット |
| sets | Array of [セット概要](/ja/reference/set-brief) |  | このシリーズに関連付けられたセットのリスト |

## 例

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
