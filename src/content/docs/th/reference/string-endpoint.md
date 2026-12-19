---
title: ออบเจ็กต์ String Endpoint
description: เอกสารอ้างอิงของออบเจ็กต์ StringEndpoint ที่ใช้โดยบางเอนด์พอยต์
---

บางเอนด์พอยต์ส่งคืนรายการของค่าสตริงที่แตกต่างกัน (เช่น `/v2/en/types`) ในขณะที่การสอบถามค่าเฉพาะ (เช่น `/v2/en/types/Colorless`) จะส่งคืนออบเจ็กต์ `StringEndpoint` ที่มีทุกการ์ดที่ตรงกับค่านั้น

ออบเจ็กต์นี้ถูกใช้โดยเอนด์พอยต์ต่อไปนี้:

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

## ฟิลด์

| คุณสมบัติ | ประเภท | จำเป็น | คำอธิบาย |
| ---- | ---- | ---- | ---- |
| `name` | String | ✅ | ค่าสตริงที่เอนด์พอยต์นี้เป็นตัวแทน |
| `cards` | Array of [CardBrief](/th/reference/card-brief) | ✅ | การ์ดที่ตรงกับค่าสตริงที่ระบุ |

## ตัวอย่าง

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
