import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const postsDirectory = path.join(process.cwd(), 'content/posts');

export interface PostMetadata {
  slug: string;
  title: string;
  date: string;
}

export interface Post {
  slug: string;
  metadata: PostMetadata;
  content: string;
}

function readPost(fileName: string): Post {
  const fullPath = path.join(postsDirectory, fileName);
  const { data, content } = matter(fs.readFileSync(fullPath, 'utf8'));
  const slug = (data.slug as string) || fileName.replace(/\.mdx$/, '');
  return { slug, metadata: { ...(data as PostMetadata), slug }, content };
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
