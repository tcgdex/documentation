---
title: Set 简要对象
description: Set 简要对象的参考
---

## 字段

| 名称 | 类型 | 可为 null | 描述 |
| ---- | ---- | ---- | ---- |
| id | String |  | Set 的唯一 ID |
| name | String |  | Set 名称 |
| logo | String [资源](/zh-cn/assets) | 是 | Set 标志（你可以添加 .(webp\|png\|jpg) 以自定义格式） |
| symbol | String [资源](/zh-cn/assets) | 是 | Set 符号（你可以添加 .(webp\|png\|jpg) 以自定义格式） |
| cardCount | Object |  | 包含 Set 中卡牌数量的信息 |
| cardCount.total | Number |  | 此 Set 的卡牌总数（包括隐藏卡牌） |
| cardCount.official | Number |  | 此 Set 的卡牌数量（显示在卡牌左下/右下角） |

## 示例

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
