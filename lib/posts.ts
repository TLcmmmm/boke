import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"

const postsDirectory = path.join(process.cwd(), "content", "posts")

export interface PostFrontmatter {
  title: string
  description: string
  date: string
  tags: string[]
  readTime: string
  slug: string
}

export interface Post extends PostFrontmatter {
  content: string
}

function parsePost(fileName: string): Post {
  const source = fs.readFileSync(path.join(postsDirectory, fileName), "utf8")
  const { data, content } = matter(source)

  return {
    title: String(data.title),
    description: String(data.description),
    date: String(data.date),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    readTime: String(data.readTime),
    slug: String(data.slug),
    content,
  }
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(postsDirectory)) return []

  return fs
    .readdirSync(postsDirectory)
    .filter((fileName) => fileName.endsWith(".mdx"))
    .map(parsePost)
    .sort((a, b) => b.date.localeCompare(a.date))
}

export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts().find((post) => post.slug === slug)
}

export function getPostSlugs() {
  return getAllPosts().map((post) => ({ slug: post.slug }))
}
