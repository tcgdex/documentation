---
title: 卡牌简要对象
description: 简明的 Pokémon TCG 卡牌（用于列表）
---

## 字段

| 属性 | 类型 | 可为 null | 详细信息 |
| ---- | ---- | ---- | ---- |
| id | String |  | 卡牌的唯一 ID |
| localId | String |  | 卡牌本地 ID |
| name | String |  | 卡牌名称 |
| image | String ([资源](/zh-cn/assets)) | 是 | 卡牌图片（请参阅资源） |

## 示例

```json
{
	"id": "swsh3-136",
	"localId": "136",
	"name": "Furret",
	"image": "https://assets.tcgdex.net/en/swsh/swsh3/136"
}
```
