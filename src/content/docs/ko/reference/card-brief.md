---
title: 카드 요약 객체
description: 간략한 Pokémon TCG 카드(목록에서 사용)
---

## 필드

| 속성 | 유형 | null 허용 | 세부 정보 |
| ---- | ---- | ---- | ---- |
| id | String |  | 카드의 고유 ID |
| localId | String |  | 카드 로컬 ID |
| name | String |  | 카드 이름 |
| image | String ([애셋](/ko/assets)) | 예 | 카드 이미지(애셋 참조) |

## 예제

```json
{
	"id": "swsh3-136",
	"localId": "136",
	"name": "Furret",
	"image": "https://assets.tcgdex.net/en/swsh/swsh3/136"
}
```
