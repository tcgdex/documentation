---
title: Objek ringkasan set
description: Referensi objek ringkasan set
---

## Bidang

| Nama | Tipe | Dapat null | Deskripsi |
| ---- | ---- | ---- | ---- |
| id | String |  | ID unik set |
| name | String |  | Nama set |
| logo | String [Aset](/id/assets) | Ya | Logo set (kamu dapat menambahkan .(webp\|png\|jpg) untuk menyesuaikan format) |
| symbol | String [Aset](/id/assets) | Ya | Simbol set (kamu dapat menambahkan .(webp\|png\|jpg) untuk menyesuaikan format) |
| cardCount | Object |  | Berisi informasi tentang jumlah kartu dalam set |
| cardCount.total | Number |  | Jumlah total kartu dalam set ini (termasuk yang tersembunyi) |
| cardCount.official | Number |  | Jumlah kartu dalam set ini (ditampilkan di kiri/kanan bawah kartu) |

## Contoh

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
