---
title: String Endpoint オブジェクト
description: 一部のエンドポイントで使用される StringEndpoint オブジェクトのリファレンス
---

一部のエンドポイントは重複しない文字列値のリストを返します（たとえば `/v2/en/types`）。一方、特定の値（たとえば `/v2/en/types/Colorless`）をクエリすると、その値に一致するすべてのカードを含む `StringEndpoint` オブジェクトが返されます。

このオブジェクトは以下のエンドポイントで使用されます:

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

## フィールド

| プロパティ | 型 | 必須 | 説明 |
| ---- | ---- | ---- | ---- |
| `name` | String | ✅ | このエンドポイントが表す文字列値 |
| `cards` | Array of [CardBrief](/ja/reference/card-brief) | ✅ | 指定された文字列値に一致するカード |

## 例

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
