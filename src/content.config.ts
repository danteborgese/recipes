import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const ingredient = z.union([
  z.string(),
  z.object({
    amount: z.number(),
    unit: z.string().optional(),
    unitOne: z.string().optional(),
    name: z.string(),
    one: z.string().optional(),
    whole: z.boolean().optional(),
  }),
]);

const recipes = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/recipes" }),
  schema: z
    .object({
      title: z.string(),
      titleLines: z.array(z.string()).optional(),
      description: z.string(),
      summary: z.string().optional(),
      order: z.number(),
      eyebrow: z.string().optional(),
      author: z.string().optional(),
      originallyFrom: z.string().optional(),
      cuisine: z.string().optional(),
      course: z.string().optional(),
      subtitle: z.string().optional(),
      badge: z.string().optional(),
      meta: z.string().optional(),
      hero: z.enum(["photo", "poster"]),
      mark: z.enum(["herb", "curry", "stew", "shell", "cookie", "lasagna"]).optional(),
      image: z.string().optional(),
      imageAlt: z.string().optional(),
      imageWidth: z.number().optional(),
      imageHeight: z.number().optional(),
      imagePosition: z.string().optional(),
      cardImage: z.string().optional(),
      cardImageAlt: z.string().optional(),
      cardImagePosition: z.string().optional(),
      ogImage: z.string(),
      ogImageAlt: z.string(),
      ogImageWidth: z.number().optional(),
      ogImageHeight: z.number().optional(),
      stats: z
        .array(z.object({ value: z.string(), label: z.string() }))
        .optional(),
      scaler: z
        .object({
          label: z.string(),
          unit: z.string(),
          base: z.number(),
          options: z.array(z.number()),
        })
        .optional(),
      ingredientsHeading: z.string().optional(),
      ingredientsNote: z.string().optional(),
      video: z.string().optional(),
      videoPoster: z.string().optional(),
      videoWidth: z.number().optional(),
      videoHeight: z.number().optional(),
      companion: z
        .object({
          image: z.string(),
          alt: z.string(),
          width: z.number(),
          height: z.number(),
          caption: z.string().optional(),
        })
        .optional(),
      quote: z
        .object({
          lead: z.string().optional(),
          text: z.string(),
          aside: z.string().optional(),
        })
        .optional(),
      ingredientGroups: z.array(
        z.object({
          heading: z.string(),
          items: z.array(ingredient),
        }),
      ),
      tools: z.string().optional(),
      toolsHeading: z.string().optional(),
      sections: z.array(
        z.object({
          heading: z.string(),
          start: z.number().optional(),
          steps: z.array(
            z.object({
              title: z.string().optional(),
              detail: z.string(),
              image: z.string().optional(),
              imageAlt: z.string().optional(),
              imageWidth: z.number().optional(),
              imageHeight: z.number().optional(),
            }),
          ),
        }),
      ),
      callout: z
        .object({
          lead: z.string(),
          body: z.string(),
        })
        .optional(),
      links: z
        .array(
          z.object({
            title: z.string(),
            site: z.string().optional(),
            href: z.string().url(),
          }),
        )
        .optional(),
      ps: z.string().optional(),
      footnote: z.string().optional(),
      closer: z
        .object({
          heading: z.string(),
          image: z.string(),
          imageAlt: z.string(),
          imageWidth: z.number(),
          imageHeight: z.number(),
        })
        .optional(),
    })
    .superRefine((data, ctx) => {
      if (data.hero === "photo" && !data.image) {
        ctx.addIssue({
          code: "custom",
          message: "A photo recipe needs an image path.",
          path: ["image"],
        });
      }
      if (data.hero === "photo" && !data.imageAlt) {
        ctx.addIssue({
          code: "custom",
          message: "A photo recipe needs imageAlt.",
          path: ["imageAlt"],
        });
      }
    }),
});

export const collections = { recipes };
