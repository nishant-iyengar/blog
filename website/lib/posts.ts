import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { IsoDate, Slug, toIsoDate, toSlug } from './brand';

const postsDirectory = path.join(process.cwd(), 'content/posts');

export interface PostMetadata {
  slug: Slug;
  title: string;
  date: IsoDate;
}

export interface Post {
  slug: Slug;
  metadata: PostMetadata;
  content: string;
}

function readString(
  frontmatter: Record<string, unknown>,
  key: string,
  fallback: string
): string {
  const value = frontmatter[key];
  return typeof value === 'string' && value.trim().length > 0 ? value : fallback;
}

function readPost(fileName: string): Post {
  const fullPath = path.join(postsDirectory, fileName);
  const { data, content } = matter(fs.readFileSync(fullPath, 'utf8'));
  const slug = toSlug(readString(data, 'slug', fileName.replace(/\.mdx$/, '')));
  const metadata: PostMetadata = {
    slug,
    title: readString(data, 'title', slug),
    date: toIsoDate(readString(data, 'date', '')),
  };
  return { slug, metadata, content };
}

export function getAllPosts(): Post[] {
  return fs
    .readdirSync(postsDirectory)
    .filter((fileName) => fileName.endsWith('.mdx'))
    .map(readPost)
    .sort(
      (a, b) =>
        new Date(b.metadata.date).getTime() - new Date(a.metadata.date).getTime()
    );
}

export function getPostBySlug(slug: string): Post | null {
  return getAllPosts().find((post) => post.slug === slug) ?? null;
}

export function getAllPostSlugs(): string[] {
  return getAllPosts().map((post) => post.slug);
}
