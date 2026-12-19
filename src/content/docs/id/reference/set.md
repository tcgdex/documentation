---
title: Objek Set
description: Referensi set Pokémon TCG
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
| cardCount.normal | Number |  | Jumlah kartu dalam set ini yang memiliki varian normal |
| cardCount.official | Number |  | Jumlah kartu dalam set ini (ditampilkan di kiri/kanan bawah kartu) |
| cardCount.reverse | Number |  | Jumlah kartu dalam set ini yang dapat ditemukan dalam reverse holo |
| cardCount.holo | Number |  | Jumlah kartu dalam set ini yang dapat ditemukan dalam holo |
| cardCount.firstEd | Number |  | Jumlah kartu dalam set ini yang dapat ditemukan dengan tag firstEdition |
| variants | Object | Ya | Varian kartu yang tersedia dalam set ini |
| variants.normal | Boolean | Ya | Menunjukkan apakah varian normal ada |
| variants.reverse | Boolean | Ya | Menunjukkan apakah varian reverse holo ada |
| variants.holo | Boolean | Ya | Menunjukkan apakah varian holo ada |
| variants.firstEdition | Boolean | Ya | Menunjukkan apakah varian edisi pertama ada |
| variants.wPromo | Boolean | Ya | Menunjukkan apakah varian promosi ada |
| abbreviation | Object |  | Singkatan umum yang digunakan untuk set ini |
| abbreviation.official | String |  | Singkatan resmi yang digunakan oleh Pokémon Company |
| abbreviation.localized | String |  | Singkatan terlokalisasi yang digunakan dalam bahasa saat ini |
| serie | [SerieBrief](/id/reference/serie-brief) |  | Informasi tentang seri |
| tcgOnline | String | Ya | Kode set untuk Pokémon TCG Online |
| releaseDate | String |  | Tanggal rilis set dalam format yyyy-mm-dd |
| legal | Object |  | Kegunaan set dalam kompetisi |
| legal.standard | Boolean |  | Kemampuan menggunakan set ini dalam kompetisi standard |
| legal.expanded | Boolean |  | Kemampuan menggunakan set ini dalam kompetisi Expanded |
| boosters | Array | Ya | Menunjukkan daftar booster yang dimiliki set ini |
| boosters[].id | String |  | ID unik booster |
| boosters[].name | String |  | Nama booster yang terlokalisasi |
| boosters[].logo | String | Ya | Logo booster |
| boosters[].artwork_front | String | Ya | Bagian depan booster |
| boosters[].artwork_back | String | Ya | Bagian belakang booster |
| cards | Array of [CardBrief](/id/reference/card-brief) |  | Daftar kartu dalam set ini |

## Contoh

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
