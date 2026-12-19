---
title: Objek ringkasan kartu
description: Kartu Pokémon TCG singkat (digunakan dalam daftar)
---

## Bidang

| Properti | Tipe | Dapat null | Detail |
| ---- | ---- | ---- | ---- |
| id | String |  | ID unik kartu |
| localId | String |  | ID lokal kartu |
| name | String |  | Nama kartu |
| image | String ([Aset](/id/assets)) | Ya | Gambar kartu (lihat Aset) |

## Contoh

```json
{
	"id": "swsh3-136",
	"localId": "136",
	"name": "Furret",
	"image": "https://assets.tcgdex.net/en/swsh/swsh3/136"
}
```
