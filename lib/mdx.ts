import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

const servicesDir = path.join(process.cwd(), "content", "services");
const blogDir = path.join(process.cwd(), "content", "blog");

const serviceFrontmatterSchema = z.object({
  title: z.string(),
  slug: z.string(),
  excerpt: z.string(),
  order: z
    .preprocess((value) => (value === undefined ? undefined : Number(value)), z.number().optional())
    .optional()
});

const blogFrontmatterSchema = z.object({
  title: z.string(),
  slug: z.string(),
  excerpt: z.string(),
  date: z.string().refine((value) => !Number.isNaN(Date.parse(value)), {
    message: "Data non valida"
  }),
  tags: z.preprocess((value) => {
    if (!value) return [];
    if (Array.isArray(value)) return value;
    if (typeof value === "string") {
      return value
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
    }
    return [];
  }, z.array(z.string()).optional())
});

export type ServiceMeta = z.infer<typeof serviceFrontmatterSchema>;
export type BlogMeta = z.infer<typeof blogFrontmatterSchema>;

function readMdxFiles(directory: string) {
  if (!fs.existsSync(directory)) {
    return [];
  }
  return fs
    .readdirSync(directory)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => path.join(directory, file));
}

export function getAllServices(): ServiceMeta[] {
  const files = readMdxFiles(servicesDir);
  const items = files.map((file) => {
    const raw = fs.readFileSync(file, "utf-8");
    const { data } = matter(raw);
    return serviceFrontmatterSchema.parse(data);
  });

  return items.sort((a, b) => {
    const orderA = a.order ?? 999;
    const orderB = b.order ?? 999;
    if (orderA !== orderB) {
      return orderA - orderB;
    }
    return a.title.localeCompare(b.title);
  });
}

export function getServiceBySlug(slug: string) {
  const files = readMdxFiles(servicesDir);
  const match = files.find((file) => file.endsWith(`${slug}.mdx`));
  if (!match) {
    return null;
  }
  const raw = fs.readFileSync(match, "utf-8");
  const { data, content } = matter(raw);
  const meta = serviceFrontmatterSchema.parse(data);
  return { meta, content };
}

export function getAllPosts(): BlogMeta[] {
  const files = readMdxFiles(blogDir);
  const items = files.map((file) => {
    const raw = fs.readFileSync(file, "utf-8");
    const { data } = matter(raw);
    return blogFrontmatterSchema.parse(data);
  });

  return items.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getPostBySlug(slug: string) {
  const files = readMdxFiles(blogDir);
  const match = files.find((file) => file.endsWith(`${slug}.mdx`));
  if (!match) {
    return null;
  }
  const raw = fs.readFileSync(match, "utf-8");
  const { data, content } = matter(raw);
  const meta = blogFrontmatterSchema.parse(data);
  return { meta, content };
}
