---
title: セットオブジェクト
description: Pokémon TCG のセットのリファレンス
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
| cardCount.normal | Number |  | このセットで通常バリアントを持つカードの枚数 |
| cardCount.official | Number |  | このセットのカード枚数（カードの左下/右下に表示） |
| cardCount.reverse | Number |  | このセットで reverse holo として見つけられるカードの枚数 |
| cardCount.holo | Number |  | このセットで holo として見つけられるカードの枚数 |
| cardCount.firstEd | Number |  | このセットで firstEdition タグ付きで見つけられるカードの枚数 |
| variants | Object | はい | このセットで利用可能なカードバリアント |
| variants.normal | Boolean | はい | 通常バリアントが存在するかどうかを示す |
| variants.reverse | Boolean | はい | reverse holo バリアントが存在するかどうかを示す |
| variants.holo | Boolean | はい | holo バリアントが存在するかどうかを示す |
| variants.firstEdition | Boolean | はい | 初版バリアントが存在するかどうかを示す |
| variants.wPromo | Boolean | はい | プロモバリアントが存在するかどうかを示す |
| abbreviation | Object |  | このセットで使用される一般的な略称 |
| abbreviation.official | String |  | Pokémon Company が使用する公式の略称 |
| abbreviation.localized | String |  | 現在の言語で使用されるローカライズされた略称 |
| serie | [SerieBrief](/ja/reference/serie-brief) |  | シリーズに関する情報 |
| tcgOnline | String | はい | Pokémon TCG Online のセットコード |
| releaseDate | String |  | セットの発売日（yyyy-mm-dd 形式） |
| legal | Object |  | 大会でのセットの使用可否 |
| legal.standard | Boolean |  | このセットを standard 大会で使用できるか |
| legal.expanded | Boolean |  | このセットを Expanded 大会で使用できるか |
| boosters | Array | はい | このセットに含まれていたブースターのリストを示す |
| boosters[].id | String |  | ブースターの一意の ID |
| boosters[].name | String |  | ブースターのローカライズされた名前 |
| boosters[].logo | String | はい | ブースターのロゴ |
| boosters[].artwork_front | String | はい | ブースターの前面 |
| boosters[].artwork_back | String | はい | ブースターの背面 |
| cards | Array of [CardBrief](/ja/reference/card-brief) |  | このセットのカードリスト |

## 例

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
