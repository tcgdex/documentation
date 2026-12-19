---
title: Objek Seri
description: Referensi seri/era Pokémon TCG
---

## Bidang

| Nama | Tipe | Dapat null | Deskripsi |
| ---- | ---- | ---- | ---- |
| id | String |  | ID unik seri |
| name | String |  | Nama seri |
| logo | String ([Aset](/id/assets)) | Ya | Logo seri (kamu dapat menambahkan .(`webp`, `png`, `jpg`) untuk menyesuaikan format) |
| releaseDate | String |  | Tanggal rilis seri dalam format yyyy-mm-dd |
| firstSet | [Ringkasan Set](/id/reference/set-brief) |  | Set pertama yang dirilis dalam seri ini |
| lastSet | [Ringkasan Set](/id/reference/set-brief) |  | Set terbaru yang dirilis dalam seri ini |
| sets | Array of [Ringkasan Set](/id/reference/set-brief) |  | Daftar set yang ditautkan ke seri ini |

## Contoh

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
