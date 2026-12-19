---
title: ออบเจ็กต์ชุด
description: เอกสารอ้างอิงของชุด Pokémon TCG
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
| cardCount.normal | Number |  | จำนวนการ์ดในชุดนี้ที่มีตัวแปรปกติ |
| cardCount.official | Number |  | จำนวนการ์ดในชุดนี้ (แสดงที่มุมซ้าย/ขวาล่างของการ์ด) |
| cardCount.reverse | Number |  | จำนวนการ์ดในชุดนี้ที่พบได้ใน reverse holo |
| cardCount.holo | Number |  | จำนวนการ์ดในชุดนี้ที่พบได้ใน holo |
| cardCount.firstEd | Number |  | จำนวนการ์ดในชุดนี้ที่พบได้พร้อมแท็ก firstEdition |
| variants | Object | ใช่ | ตัวแปรการ์ดที่พร้อมใช้งานในชุดนี้ |
| variants.normal | Boolean | ใช่ | ระบุว่ามีตัวแปรปกติหรือไม่ |
| variants.reverse | Boolean | ใช่ | ระบุว่ามีตัวแปร reverse holo หรือไม่ |
| variants.holo | Boolean | ใช่ | ระบุว่ามีตัวแปร holo หรือไม่ |
| variants.firstEdition | Boolean | ใช่ | ระบุว่ามีตัวแปรฉบับพิมพ์ครั้งแรกหรือไม่ |
| variants.wPromo | Boolean | ใช่ | ระบุว่ามีตัวแปรโปรโมชันหรือไม่ |
| abbreviation | Object |  | คำย่อทั่วไปที่ใช้สำหรับชุดนี้ |
| abbreviation.official | String |  | คำย่ออย่างเป็นทางการที่ Pokémon Company ใช้ |
| abbreviation.localized | String |  | คำย่อที่แปลเป็นภาษาท้องถิ่นที่ใช้ในภาษาปัจจุบัน |
| serie | [SerieBrief](/th/reference/serie-brief) |  | ข้อมูลเกี่ยวกับซีรีส์ |
| tcgOnline | String | ใช่ | รหัสชุดสำหรับ Pokémon TCG Online |
| releaseDate | String |  | วันที่เผยแพร่ชุดในรูปแบบ yyyy-mm-dd |
| legal | Object |  | การใช้งานชุดในการแข่งขัน |
| legal.standard | Boolean |  | ความสามารถในการใช้ชุดนี้ในการแข่งขัน standard |
| legal.expanded | Boolean |  | ความสามารถในการใช้ชุดนี้ในการแข่งขัน Expanded |
| boosters | Array | ใช่ | ระบุรายการบูสเตอร์ที่ชุดนี้มี |
| boosters[].id | String |  | ID เฉพาะของบูสเตอร์ |
| boosters[].name | String |  | ชื่อบูสเตอร์ที่แปลเป็นภาษาท้องถิ่น |
| boosters[].logo | String | ใช่ | โลโก้บูสเตอร์ |
| boosters[].artwork_front | String | ใช่ | ด้านหน้าของบูสเตอร์ |
| boosters[].artwork_back | String | ใช่ | ด้านหลังของบูสเตอร์ |
| cards | Array of [CardBrief](/th/reference/card-brief) |  | รายการการ์ดในชุดนี้ |

## ตัวอย่าง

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
