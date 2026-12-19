---
title: 세트 객체
description: Pokémon TCG 세트에 대한 참고 자료
---

## 필드

| 이름 | 유형 | null 허용 | 설명 |
| ---- | ---- | ---- | ---- |
| id | String |  | 세트의 고유 ID |
| name | String |  | 세트 이름 |
| logo | String [애셋](/ko/assets) | 예 | 세트 로고(.(webp\|png\|jpg)를 추가하여 형식을 사용자 지정할 수 있음) |
| symbol | String [애셋](/ko/assets) | 예 | 세트 심볼(.(webp\|png\|jpg)를 추가하여 형식을 사용자 지정할 수 있음) |
| cardCount | Object |  | 세트 내 카드 수에 대한 정보 포함 |
| cardCount.total | Number |  | 이 세트의 총 카드 수(숨겨진 카드 포함) |
| cardCount.normal | Number |  | 이 세트에서 일반 변형이 있는 카드 수 |
| cardCount.official | Number |  | 이 세트의 카드 수(카드 왼쪽/오른쪽 하단에 표시) |
| cardCount.reverse | Number |  | 이 세트에서 reverse holo로 찾을 수 있는 카드 수 |
| cardCount.holo | Number |  | 이 세트에서 holo로 찾을 수 있는 카드 수 |
| cardCount.firstEd | Number |  | 이 세트에서 firstEdition 태그로 찾을 수 있는 카드 수 |
| variants | Object | 예 | 이 세트에서 사용할 수 있는 카드 변형 |
| variants.normal | Boolean | 예 | 일반 변형이 존재하는지 나타냄 |
| variants.reverse | Boolean | 예 | reverse holo 변형이 존재하는지 나타냄 |
| variants.holo | Boolean | 예 | holo 변형이 존재하는지 나타냄 |
| variants.firstEdition | Boolean | 예 | 초판 변형이 존재하는지 나타냄 |
| variants.wPromo | Boolean | 예 | 프로모 변형이 존재하는지 나타냄 |
| abbreviation | Object |  | 이 세트에 사용되는 일반적인 약어 |
| abbreviation.official | String |  | Pokémon Company에서 사용하는 공식 약어 |
| abbreviation.localized | String |  | 현재 언어에서 사용되는 현지화된 약어 |
| serie | [SerieBrief](/ko/reference/serie-brief) |  | 시리즈에 대한 정보 |
| tcgOnline | String | 예 | Pokémon TCG Online 세트 코드 |
| releaseDate | String |  | 세트 출시일(yyyy-mm-dd 형식) |
| legal | Object |  | 대회에서 세트 사용 가능 여부 |
| legal.standard | Boolean |  | 이 세트를 standard 대회에서 사용할 수 있는지 여부 |
| legal.expanded | Boolean |  | 이 세트를 Expanded 대회에서 사용할 수 있는지 여부 |
| boosters | Array | 예 | 이 세트에 포함된 부스터 목록 표시 |
| boosters[].id | String |  | 부스터의 고유 ID |
| boosters[].name | String |  | 부스터의 현지화된 이름 |
| boosters[].logo | String | 예 | 부스터 로고 |
| boosters[].artwork_front | String | 예 | 부스터 앞면 |
| boosters[].artwork_back | String | 예 | 부스터 뒷면 |
| cards | Array of [CardBrief](/ko/reference/card-brief) |  | 이 세트의 카드 목록 |

## 예제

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
