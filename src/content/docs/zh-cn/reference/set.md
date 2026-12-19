---
title: Set 对象
description: Pokémon TCG Set 的参考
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
| cardCount.normal | Number |  | 此 Set 中具有普通变体的卡牌数量 |
| cardCount.official | Number |  | 此 Set 的卡牌数量（显示在卡牌左下/右下角） |
| cardCount.reverse | Number |  | 此 Set 中可作为 reverse holo 找到的卡牌数量 |
| cardCount.holo | Number |  | 此 Set 中可作为 holo 找到的卡牌数量 |
| cardCount.firstEd | Number |  | 此 Set 中带有 firstEdition 标签的卡牌数量 |
| variants | Object | 是 | 此 Set 中可用的卡牌变体 |
| variants.normal | Boolean | 是 | 指示是否存在普通变体 |
| variants.reverse | Boolean | 是 | 指示是否存在 reverse holo 变体 |
| variants.holo | Boolean | 是 | 指示是否存在 holo 变体 |
| variants.firstEdition | Boolean | 是 | 指示是否存在初版变体 |
| variants.wPromo | Boolean | 是 | 指示是否存在推广变体 |
| abbreviation | Object |  | 此 Set 常用的缩写 |
| abbreviation.official | String |  | Pokémon Company 使用的官方缩写 |
| abbreviation.localized | String |  | 当前语言使用的本地化缩写 |
| serie | [SerieBrief](/zh-cn/reference/serie-brief) |  | 系列的相关信息 |
| tcgOnline | String | 是 | Pokémon TCG Online 的 Set 代码 |
| releaseDate | String |  | Set 发布日期（格式为 yyyy-mm-dd） |
| legal | Object |  | Set 在比赛中的可用性 |
| legal.standard | Boolean |  | 此 Set 能否用于 standard 比赛 |
| legal.expanded | Boolean |  | 此 Set 能否用于 Expanded 比赛 |
| boosters | Array | 是 | 指示此 Set 曾包含的补充包列表 |
| boosters[].id | String |  | 补充包的唯一 ID |
| boosters[].name | String |  | 补充包的本地化名称 |
| boosters[].logo | String | 是 | 补充包的标志 |
| boosters[].artwork_front | String | 是 | 补充包的正面 |
| boosters[].artwork_back | String | 是 | 补充包的背面 |
| cards | Array of [CardBrief](/zh-cn/reference/card-brief) |  | 此 Set 的卡牌列表 |

## 示例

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
