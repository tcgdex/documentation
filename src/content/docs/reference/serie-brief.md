---
title: The Serie Brief object
description: A Small Pokémon TCG serie (used in lists)
---

## Fields

| Property | Type   | Nullable | Details                    |
| -------- | ------ | -------- | -------------------------- |
| id       | String |          | The unique ID of the serie |
| name     | String |          | Serie's Name               |
| logo     | String ([Asset](/assets)) | Yes | Serie logo (you can add .(webp\|png\|jpg) to customize the format) |

## Example

```json
{
	"id": "swsh",
	"name": "Sword & Shield"
},
```
