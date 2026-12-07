import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    projects: defineCollection({
      label: 'Projects',
      schema: z.object({
        title: z.string().min(1),
        description: fields.textarea(),
        date: fields.date().optional(),
        order: z.number().int().default(0),
        status: z.enum(['draft', 'published']).default('published'),
        tools: fields.tags().optional(),
        image: fields.image().optional(),
      }),
    }),
  },
})
