---
title: 卡牌簡要物件
description: 簡要的 Pokémon TCG 卡牌（用於清單）
---

## 欄位

| 屬性 | 類型 | 可為 null | 詳細資訊 |
| ---- | ---- | ---- | ---- |
| id | String |  | 卡牌的唯一 ID |
| localId | String |  | 卡牌本機 ID |
| name | String |  | 卡牌名稱 |
| image | String ([資源](/zh-tw/assets)) | 是 | 卡牌圖片（請參閱資源） |

## 範例

```json
{
	"id": "swsh3-136",
	"localId": "136",
	"name": "Furret",
	"image": "https://assets.tcgdex.net/en/swsh/swsh3/136"
}
```
