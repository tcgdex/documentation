---
title: カード概要オブジェクト
description: 簡略化された Pokémon TCG カード（リストで使用）
---

## フィールド

| プロパティ | 型 | null 許容 | 詳細 |
| ---- | ---- | ---- | ---- |
| id | String |  | カードの一意の ID |
| localId | String |  | カードのローカル ID |
| name | String |  | カード名 |
| image | String ([アセット](/ja/assets)) | はい | カード画像（アセットを参照） |

## 例

```json
{
	"id": "swsh3-136",
	"localId": "136",
	"name": "Furret",
	"image": "https://assets.tcgdex.net/en/swsh/swsh3/136"
}
```
