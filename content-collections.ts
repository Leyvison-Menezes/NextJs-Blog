import { defineCollection, defineConfig } from "@content-collections/core";
import { compileMarkdown } from "@content-collections/markdown";
import { z } from "zod";

// for more information on configuration, visit:
// https://www.content-collections.dev/docs/configuration

const posts = defineCollection({
  name: "posts",
  directory: "content/posts",
  include: "*.md",
  schema: z.object({
    title: z.string(),
    image: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    author: z.object({
      name: z.string(),
      avatar: z.string()
    })
  }),
  transform: async (document, context) => {
    const html = await compileMarkdown(context, document);
    const slug = document._meta.fileName.replace(/\.md$/, "");
    return {
      ...document,
      html,
      slug,
      customUrl: `/blog/${slug}`,
    };
  },
});

export default defineConfig({
  collections: [posts],
});
