---
title: Objek String Endpoint
description: Referensi objek StringEndpoint yang digunakan oleh beberapa endpoint
---

Beberapa endpoint mengembalikan daftar nilai string yang berbeda (misalnya `/v2/en/types`), sedangkan kueri untuk nilai tertentu (misalnya `/v2/en/types/Colorless`) mengembalikan objek `StringEndpoint` yang berisi setiap kartu yang cocok dengan nilai tersebut.

Objek ini digunakan oleh endpoint berikut:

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

## Bidang

| Properti | Tipe | Wajib | Deskripsi |
| ---- | ---- | ---- | ---- |
| `name` | String | ✅ | Nilai string yang diwakili endpoint ini |
| `cards` | Array of [CardBrief](/id/reference/card-brief) | ✅ | Kartu yang cocok dengan nilai string yang ditentukan |

## Contoh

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
