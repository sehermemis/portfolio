import { z } from 'zod'
import { defineCollection, defineConfig } from 'v0-cms/config'

const experienceSchema = z.object({
  period: z.string(),
  role: z.string(),
  company: z.string(),
  achievements: z.array(z.string()),
})

const englishProfileSchema = z.object({
  role: z.string(),
  tagline: z.string(),
  introduction: z.string(),
  about: z.array(z.string()),
  education: z.object({
    degree: z.string(),
    institution: z.string(),
    period: z.string(),
  }),
  languages: z.array(z.string()),
  experiences: z.array(z.object({
    period: z.string(),
    role: z.string(),
    company: z.string(),
    achievements: z.array(z.string()),
  })),
  projects: z.array(z.object({
    name: z.string(),
    description: z.string(),
    featured: z.boolean().default(false),
  })),
  skills: z.array(z.object({
    category: z.string(),
    items: z.array(z.string()),
  })),
  interests: z.array(z.string()),
  location: z.string(),
})

const portfolioSchema = z.object({
  name: z.string().min(1),
  english: englishProfileSchema.optional(),
  role: z.string(),
  tagline: z.string(),
  introduction: z.string(),
  about: z.array(z.string()),
  education: z.object({
    degree: z.string(),
    institution: z.string(),
    period: z.string(),
  }),
  languages: z.array(z.string()),
  experiences: z.array(experienceSchema),
  projects: z.array(z.object({
    name: z.string(),
    description: z.string(),
    featured: z.boolean().default(false),
  })),
  skills: z.array(z.object({
    category: z.string(),
    items: z.array(z.string()),
  })),
  interests: z.array(z.string()),
  email: z.string().email(),
  location: z.string(),
  linkedin: z.string().url(),
  github: z.string().url(),
})

export type PortfolioProfile = z.infer<typeof portfolioSchema>

export default defineConfig({
  collections: {
    profile: defineCollection({
      label: 'Portfolio profile',
      body: false,
      titleField: 'name',
      schema: portfolioSchema,
    }),
  },
})
