"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, CalendarDays, Clock3, ExternalLink } from "lucide-react"
import { Terminal } from "@/components/ui/terminal"
import type { Post } from "@/lib/posts"

const themeSuffixes = ["如此清醒", "如此可靠", "如此连贯"]

const terminalSessions: Record<string, { commands: string[]; outputs: Record<number, string[]> }> = {
  "agent-basics": {
    commands: ["agent loop --max-turns 8", "agent observe", "agent act --tool search"],
    outputs: {
      0: ["loop: ready", "stop conditions: 04"],
      1: ["context: 12 messages", "goal: structured"],
      2: ["tool result: received", "next: think"],
    },
  },
  "reliable-tools": {
    commands: ["tool validate --strict", "tool retry --backoff", "tool auth --runtime"],
    outputs: {
      0: ["schema: valid", "required fields: 02"],
      1: ["timeout: 5000ms", "attempt: 1/2"],
      2: ["policy: allowed", "scope: current-user"],
    },
  },
  "memory-workflows": {
    commands: ["memory recall --scope run", "workflow resume --latest", "trace emit run.finished"],
    outputs: {
      0: ["facts: 06", "context window: stable"],
      1: ["checkpoint: reviewing", "recovery: available"],
      2: ["event: appended", "trace: complete"],
    },
  },
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(`${date}T00:00:00`))
}

function sessionFor(post: Post) {
  return (
    terminalSessions[post.slug] ?? {
      commands: [`cat content/posts/${post.slug}.mdx`],
      outputs: { 0: ["file: loaded"] },
    }
  )
}

interface ArticleCardSwapProps {
  posts: Post[]
}

export function ArticleCardSwap({ posts }: ArticleCardSwapProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [terminalDone, setTerminalDone] = useState(false)
  const count = posts.length

  useEffect(() => {
    if (!terminalDone || isHovered || count < 2) return
    const timer = window.setTimeout(() => {
      setTerminalDone(false)
      setActiveIndex((index) => (index + 1) % count)
    }, 650)
    return () => window.clearTimeout(timer)
  }, [count, isHovered, terminalDone])

  const activePost = posts[activeIndex]
  const activeTheme = themeSuffixes[activeIndex % themeSuffixes.length]
  const activeSession = useMemo(
    () => (activePost ? sessionFor(activePost) : undefined),
    [activePost],
  )

  if (!activePost || !activeSession) return null

  const goTo = (direction: 1 | -1) => {
    setTerminalDone(false)
    setActiveIndex((index) => (index + direction + count) % count)
  }

  return (
    <div
      className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="max-w-md">
        <p className="font-mono text-xs tracking-[0.2em] text-emerald-300">/ card swap · {String(activeIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</p>
        <h2 className="mt-5 text-4xl leading-[1.1] font-semibold tracking-[-0.03em] text-[#f0f5f1] sm:text-6xl">
          牌堆从未
          <br />
          <span className="text-emerald-300">{activeTheme}。</span>
        </h2>
        <p className="mt-6 text-sm leading-7 text-[#9baaa2] sm:text-base">每一张卡片都是一段正在运行的 Agent 思考，轮到它时，就打开对应的实验记录。</p>
        <div className="mt-9 border-l border-emerald-400/60 pl-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] text-[#728079]">
            <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-3" aria-hidden="true" />{formatDate(activePost.date)}</span>
            <span className="inline-flex items-center gap-1.5"><Clock3 className="size-3" aria-hidden="true" />{activePost.readTime}</span>
          </div>
          <h3 className="mt-3 text-xl font-medium tracking-tight text-[#e7eee9] sm:text-2xl">{activePost.title}</h3>
          <p className="mt-2 text-sm leading-7 text-[#8d9c94]">{activePost.description}</p>
          <Link href={`/posts/${activePost.slug}`} className="mt-5 inline-flex items-center gap-2 font-mono text-xs text-emerald-300 transition-colors hover:text-emerald-200">
            阅读这篇 <ExternalLink className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-8 flex items-center gap-2">
          <button type="button" aria-label="上一篇文章" title="上一篇文章" onClick={() => goTo(-1)} className="flex size-9 items-center justify-center border border-[#304039] text-[#a5b5ac] transition-colors hover:border-emerald-300 hover:text-emerald-300">
            <ArrowLeft className="size-4" aria-hidden="true" />
          </button>
          <button type="button" aria-label="下一篇文章" title="下一篇文章" onClick={() => goTo(1)} className="flex size-9 items-center justify-center border border-[#304039] text-[#a5b5ac] transition-colors hover:border-emerald-300 hover:text-emerald-300">
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
          <span className="ml-2 font-mono text-[11px] text-[#5f6e67]">switches when terminal completes</span>
        </div>
      </div>

      <div className="relative mx-auto h-[430px] w-full max-w-[540px] overflow-hidden sm:h-[470px]" aria-live="polite">
        {posts.map((post, index) => {
          const offset = (index - activeIndex + count) % count
          const session = sessionFor(post)
          return (
            <Link
              key={post.slug}
              href={`/posts/${post.slug}`}
              aria-label={`阅读：${post.title}`}
              className="absolute inset-x-2 top-0 block h-[390px] border border-[#36463e] bg-[#0d1411] p-3 shadow-[0_22px_70px_rgba(0,0,0,0.42)] transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] sm:inset-x-6 sm:h-[430px] sm:p-4"
              style={{
                transform: `translate3d(${offset * 18}px, ${offset * 20}px, 0) rotate(${offset * 2}deg) scale(${1 - offset * 0.035})`,
                zIndex: count - offset,
                opacity: offset > 2 ? 0 : 1,
                filter: offset === 0 ? "none" : "brightness(0.7)",
                pointerEvents: offset === 0 ? "auto" : "none",
              }}
            >
              <div className="mb-3 flex items-center justify-between border-b border-[#25332c] pb-2 font-mono text-[10px] text-[#7b8e82]">
                <span>agent-note / {String(index + 1).padStart(2, "0")}</span>
                <span>{post.tags[0]}</span>
              </div>
              <Terminal
                key={`${post.slug}-${offset === 0 ? activeIndex : "stack"}`}
                commands={session.commands}
                outputs={session.outputs}
                username="tlcm"
                enableSound={false}
                typingSpeed={26}
                delayBetweenCommands={450}
                initialDelay={250}
                onComplete={offset === 0 ? () => setTerminalDone(true) : undefined}
                className="max-w-none px-0"
              />
              <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#25332c] pt-3">
                <span className="truncate text-xs text-[#b8c8bd]">{post.title}</span>
                <span className="shrink-0 font-mono text-[10px] text-emerald-300">open →</span>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
