---
title: セット概要オブジェクト
description: セット概要オブジェクトのリファレンス
---

## フィールド

| 名前 | 型 | null 許容 | 説明 |
| ---- | ---- | ---- | ---- |
| id | String |  | セットの一意の ID |
| name | String |  | セット名 |
| logo | String [アセット](/ja/assets) | はい | セットのロゴ（.(webp\|png\|jpg) を追加して形式をカスタマイズできます） |
| symbol | String [アセット](/ja/assets) | はい | セットのシンボル（.(webp\|png\|jpg) を追加して形式をカスタマイズできます） |
| cardCount | Object |  | セット内のカード枚数に関する情報を含む |
| cardCount.total | Number |  | このセットのカード総数（隠しカードを含む） |
| cardCount.official | Number |  | このセットのカード枚数（カードの左下/右下に表示） |

## 例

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
