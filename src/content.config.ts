import { defineCollection } from 'astro:content'
import { z } from 'astro/zod'
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema'
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders'

export const collections = {
	docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
	i18n: defineCollection({
		loader: i18nLoader(),
		schema: i18nSchema({
			extend: z
				.object({
					'sponsors.title': z.string(),
					'sponsors.cta': z.string(),
					'sponsors.logoAlt': z.string(),
				})
				.partial(),
		}),
	}),
};
