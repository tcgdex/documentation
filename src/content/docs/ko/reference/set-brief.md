---
title: 세트 요약 객체
description: 세트 요약 객체에 대한 참고 자료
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
| cardCount.official | Number |  | 이 세트의 카드 수(카드 왼쪽/오른쪽 하단에 표시) |

## 예제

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
