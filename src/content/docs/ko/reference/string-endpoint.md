---
title: String Endpoint 객체
description: 일부 엔드포인트에서 사용되는 StringEndpoint 객체에 대한 참고 자료
---

일부 엔드포인트는 고유한 문자열 값 목록을 반환합니다(예: `/v2/en/types`). 반면 특정 값(예: `/v2/en/types/Colorless`)을 쿼리하면 해당 값과 일치하는 모든 카드가 포함된 `StringEndpoint` 객체가 반환됩니다.

이 객체는 다음 엔드포인트에서 사용됩니다:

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

## 필드

| 속성 | 유형 | 필수 | 설명 |
| ---- | ---- | ---- | ---- |
| `name` | String | ✅ | 이 엔드포인트가 나타내는 문자열 값 |
| `cards` | Array of [CardBrief](/ko/reference/card-brief) | ✅ | 지정된 문자열 값과 일치하는 카드 |

## 예제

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
