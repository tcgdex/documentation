---
title: String Endpoint Object
description: Reference of the StringEndpoint Object used by some endpoints
---

Some endpoints return a list of distinct string values (for example `/v2/en/types`), while querying a specific value (for example `/v2/en/types/Colorless`) returns a `StringEndpoint` object containing every card that matches that value.

This object is used by the following endpoints:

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

## Fields

| Property | Type                                  | Required | Description                                        |
| -------- | ------------------------------------- | -------- | -------------------------------------------------- |
| `name`   | String                                | ✅        | The string value this endpoint represents          |
| `cards`  | Array of [CardBrief](/reference/card-brief) | ✅  | Cards matching the specified string value          |

## Example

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
