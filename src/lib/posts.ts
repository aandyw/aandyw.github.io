import { fromMarkdown } from "mdast-util-from-markdown";
import { toString } from "mdast-util-to-string";
import { getAllContent, getContentBySlug, getContentSlugs } from "./content";

export interface Post {
  slug: string;
  title: string;
  date: string;
  description?: string;
  content: string;
  readingTime: string;
  tags: string[];
}

export function getAllPosts(): Post[] {
  const posts = getAllContent<Post>("posts");
  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}

export function getPostBySlug(slug: string): Post | null {
  return getContentBySlug<Post>("posts", slug);
}

export function getPostSlugs(): string[] {
  return getContentSlugs("posts");
}

export function getPostExcerpt(content: string): string {
  return fromMarkdown(content).children
    .filter(node => node.type === "paragraph")
    .slice(0, 3)
    .map(node => toString(node))
    .join(" ").trim().split(/\s+/).slice(0, 160).join(" ");
}
