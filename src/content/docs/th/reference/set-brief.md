---
title: ออบเจ็กต์สรุปชุด
description: เอกสารอ้างอิงของออบเจ็กต์สรุปชุด
---

## ฟิลด์

| ชื่อ | ประเภท | เป็น null ได้ | คำอธิบาย |
| ---- | ---- | ---- | ---- |
| id | String |  | ID เฉพาะของชุด |
| name | String |  | ชื่อชุด |
| logo | String [แอสเซท](/th/assets) | ใช่ | โลโก้ชุด (คุณสามารถเพิ่ม .(webp\|png\|jpg) เพื่อปรับแต่งรูปแบบได้) |
| symbol | String [แอสเซท](/th/assets) | ใช่ | สัญลักษณ์ชุด (คุณสามารถเพิ่ม .(webp\|png\|jpg) เพื่อปรับแต่งรูปแบบได้) |
| cardCount | Object |  | มีข้อมูลเกี่ยวกับจำนวนการ์ดในชุด |
| cardCount.total | Number |  | จำนวนการ์ดทั้งหมดในชุดนี้ (รวมถึงการ์ดที่ซ่อนอยู่) |
| cardCount.official | Number |  | จำนวนการ์ดในชุดนี้ (แสดงที่มุมซ้าย/ขวาล่างของการ์ด) |

## ตัวอย่าง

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
