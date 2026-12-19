---
title: 시리즈 객체
description: Pokémon TCG 시리즈/시대 참조
---

## 필드

| 이름 | 유형 | null 허용 | 설명 |
| ---- | ---- | ---- | ---- |
| id | String |  | 시리즈의 고유 ID |
| name | String |  | 시리즈 이름 |
| logo | String ([애셋](/ko/assets)) | 예 | 시리즈 로고(.(`webp`, `png`, `jpg`)를 추가하여 형식을 사용자 지정할 수 있음) |
| releaseDate | String |  | 시리즈 출시일(yyyy-mm-dd 형식) |
| firstSet | [세트 요약](/ko/reference/set-brief) |  | 이 시리즈에서 출시된 첫 번째 세트 |
| lastSet | [세트 요약](/ko/reference/set-brief) |  | 이 시리즈에서 가장 최근에 출시된 세트 |
| sets | Array of [세트 요약](/ko/reference/set-brief) |  | 이 시리즈에 연결된 세트 목록 |

## 예제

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
