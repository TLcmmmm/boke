import Link from "next/link"
import { ArrowUpRight, Cpu, Radio } from "lucide-react"
import { Terminal } from "@/components/ui/terminal"
import { getAllPosts } from "@/lib/posts"
import { ArticleCardSwap } from "@/components/article-card-swap"

export default function Page() {
  const posts = getAllPosts()

  return (
    <main className="min-h-svh bg-[#080b0a] text-[#e8eeea]">
      <header className="border-b border-[#1b2622]">
        <div className="mx-auto flex h-18 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="group flex items-center gap-3 font-mono text-sm">
            <span className="flex size-8 items-center justify-center border border-emerald-400/50 bg-emerald-400/10 text-emerald-300 transition-colors group-hover:bg-emerald-400/20">
              <Cpu className="size-4" aria-hidden="true" />
            </span>
            <span className="tracking-wide text-[#d7e2dc]">TLCM Agent Lab</span>
          </Link>
          <nav aria-label="主导航" className="flex items-center gap-5 font-mono text-xs text-[#8d9c94] sm:gap-8 sm:text-sm">
            <a className="transition-colors hover:text-emerald-300" href="#articles">
              文章
            </a>
            <a className="transition-colors hover:text-emerald-300" href="#about">
              关于
            </a>
            <a
              className="inline-flex items-center gap-1 text-emerald-300 transition-colors hover:text-emerald-200"
              href="mailto:jie17435@gmail.com"
            >
              联系 <ArrowUpRight className="size-3" aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>

      <section className="mx-auto grid w-full max-w-6xl gap-12 px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-16 lg:pb-28">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-emerald-300">
            <Radio className="size-3.5" aria-hidden="true" />
            signal / online
          </p>
          <h1 className="max-w-xl text-4xl leading-[1.08] font-semibold tracking-[-0.03em] text-[#f0f5f1] sm:text-6xl">
            和 Agent 一起，<span className="text-emerald-300">把想法运行起来。</span>
          </h1>
          <p className="mt-7 max-w-lg text-base leading-8 text-[#9baaa2] sm:text-lg">
            这里是 TLCM Agent Lab。记录 AI Agent 的工程实践、工具设计和工作流实验，分享那些让系统真正可靠的细节。
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-xs text-[#718079]">
            <span className="inline-flex items-center gap-2">
              <span className="size-1.5 bg-emerald-300" />
              build in public
            </span>
            <span>更新频率：不定期</span>
          </div>
        </div>

        <div className="min-w-0">
          <Terminal
            commands={[
              "pnpm agent boot --profile lab",
              "agent status --watch",
              "npm run publish",
            ]}
            outputs={{
              0: [
                "[boot] loading tools: 04",
                "[boot] memory store: connected",
                "[boot] TLCM Agent Lab is ready",
              ],
              1: [
                "core      online    12ms",
                "retriever online    28ms",
                "workflow  waiting",
              ],
              2: ["drafts/agent-notes -> main", "published 3 posts"],
            }}
            username="tlcm"
            enableSound={false}
            typingSpeed={36}
            delayBetweenCommands={700}
            className="max-w-none"
          />
          <p className="mt-3 text-right font-mono text-[11px] text-[#5f6e67]">terminal session / 01</p>
        </div>
      </section>

      <section id="articles" className="border-y border-[#1b2622] bg-[#0b100e]">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <ArticleCardSwap posts={posts} />
        </div>
      </section>

      <section id="about" className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-emerald-300">/ about the lab</p>
          <h2 className="mt-3 text-2xl font-medium tracking-tight text-[#edf3ef] sm:text-3xl">保持好奇，持续交付。</h2>
        </div>
        <div className="max-w-2xl text-sm leading-8 text-[#98a79f]">
          <p>TLCM Agent Lab 是一个个人实验场，关注模型能力之外的工程问题：如何让工具可控，让状态可恢复，让每次运行都能被解释。</p>
          <p className="mt-4">文章以本地 MDX 维护。没有噪音，没有复杂后台，只有经过验证的想法和可以带走的代码。</p>
        </div>
      </section>

      <footer className="border-t border-[#1b2622]">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-7 font-mono text-[11px] text-[#617068] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>© {new Date().getFullYear()} TLCM Agent Lab</span>
          <span className="text-[#4d5c54]">made with curiosity / shipped with care</span>
        </div>
      </footer>
    </main>
  )
}
