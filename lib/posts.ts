import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { markdownToHtml } from "./markdown";

const POSTS_DIR = path.join(process.cwd(), "content/writeups");

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  box?: string;
  platform?: string;
  difficulty?: string;
  os?: string;
  tags: string[];
  summary: string;
  status?: string;
  draft?: boolean;
};

export type Post = PostMeta & { html: string };

function readRaw(slug: string) {
  const full = path.join(POSTS_DIR, `${slug}.md`);
  const source = fs.readFileSync(full, "utf8");
  return matter(source);
}

function toMeta(slug: string, data: Record<string, unknown>): PostMeta {
  return {
    slug,
    title: String(data.title ?? slug),
    date: String(data.date ?? ""),
    box: data.box ? String(data.box) : undefined,
    platform: data.platform ? String(data.platform) : undefined,
    difficulty: data.difficulty ? String(data.difficulty) : undefined,
    os: data.os ? String(data.os) : undefined,
    tags: Array.isArray(data.tags) ? (data.tags as unknown[]).map(String) : [],
    summary: String(data.summary ?? ""),
    status: data.status ? String(data.status) : undefined,
    draft: Boolean(data.draft),
  };
}

/** All publishable post slugs (drafts and files starting with "_" are excluded). */
export function getPostSlugs(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((f) => f.replace(/\.md$/, ""))
    .filter((slug) => !readRaw(slug).data.draft);
}

/** Post metadata for listings, newest first. */
export function getAllPosts(): PostMeta[] {
  return getPostSlugs()
    .map((slug) => toMeta(slug, readRaw(slug).data))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

/** A single fully-rendered post. Returns null if the slug is missing or a draft. */
export async function getPost(slug: string): Promise<Post | null> {
  if (!getPostSlugs().includes(slug)) return null;
  const { data, content } = readRaw(slug);
  const html = await markdownToHtml(content);
  return { ...toMeta(slug, data), html };
}
