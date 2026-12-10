import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, CalendarDays, Clock3 } from "lucide-react"
import { MDXRemote } from "next-mdx-remote/rsc"
import remarkGfm from "remark-gfm"
import { notFound } from "next/navigation"
import { Terminal } from "@/components/ui/terminal"
import { getPostBySlug, getPostSlugs } from "@/lib/posts"

interface PostPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  const slugs = getPostSlugs()
  return slugs.length > 0 ? slugs : [{ slug: "_empty" }]
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return { title: "文章不存在 | Boke Agent Lab" }

  return {
    title: `${post.title} | Boke Agent Lab`,
    description: post.description,
  }
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(`${date}T00:00:00`))
}

const mdxComponents = {
  Terminal,
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  return (
    <main className="min-h-svh bg-[#080b0a] text-[#e8eeea]">
      <header className="border-b border-[#1b2622]">
        <div className="mx-auto flex h-18 w-full max-w-4xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="font-mono text-sm tracking-wide text-[#d7e2dc] transition-colors hover:text-emerald-300">Boke Agent Lab</Link>
          <Link href="/#articles" className="inline-flex items-center gap-2 font-mono text-xs text-[#8d9c94] transition-colors hover:text-emerald-300">
            <ArrowLeft className="size-3.5" aria-hidden="true" /> 返回文章列表
          </Link>
        </div>
      </header>

      <article className="mx-auto w-full max-w-3xl px-5 pb-20 pt-14 sm:px-8 sm:pt-20">
        <header className="border-b border-[#1b2622] pb-10">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-[#728079]">
            <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-3.5" aria-hidden="true" />{formatDate(post.date)}</span>
            <span className="inline-flex items-center gap-1.5"><Clock3 className="size-3.5" aria-hidden="true" />{post.readTime}</span>
          </div>
          <h1 className="mt-6 text-3xl leading-tight font-semibold tracking-[-0.025em] text-[#f0f5f1] sm:text-5xl">{post.title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-[#9baaa2]">{post.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {post.tags.map((tag) => <span key={tag} className="border border-[#26352e] px-2 py-1 font-mono text-[10px] text-[#81958a]">{tag}</span>)}
          </div>
        </header>

        <div className="prose-lab pt-10">
          <MDXRemote source={post.content} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} components={mdxComponents} />
        </div>
      </article>
    </main>
  )
}
