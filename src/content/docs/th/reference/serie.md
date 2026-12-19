---
title: ออบเจ็กต์ซีรีส์
description: เอกสารอ้างอิงซีรีส์/ยุคของ Pokémon TCG
---

## ฟิลด์

| ชื่อ | ประเภท | เป็น null ได้ | คำอธิบาย |
| ---- | ---- | ---- | ---- |
| id | String |  | ID เฉพาะของซีรีส์ |
| name | String |  | ชื่อซีรีส์ |
| logo | String ([แอสเซท](/th/assets)) | ใช่ | โลโก้ซีรีส์ (คุณสามารถเพิ่ม .(`webp`, `png`, `jpg`) เพื่อปรับแต่งรูปแบบได้) |
| releaseDate | String |  | วันที่เผยแพร่ของซีรีส์ในรูปแบบ yyyy-mm-dd |
| firstSet | [สรุปชุด](/th/reference/set-brief) |  | ชุดแรกที่เผยแพร่ในซีรีส์นี้ |
| lastSet | [สรุปชุด](/th/reference/set-brief) |  | ชุดล่าสุดที่เผยแพร่ในซีรีส์นี้ |
| sets | Array of [สรุปชุด](/th/reference/set-brief) |  | รายการชุดที่เชื่อมโยงกับซีรีส์นี้ |

## ตัวอย่าง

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
