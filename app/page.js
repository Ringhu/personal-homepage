import Link from 'next/link'
import { Github, Mail, Twitter, FileText, ArrowRight } from 'lucide-react'
import HeroCard from '@/components/HeroCard'

export default function Home() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-12 md:py-20">
      {/* Hero Section */}
      <section className="flex flex-col items-center gap-8 md:flex-row md:items-start md:gap-12">
        <div className="h-32 w-32 shrink-0 overflow-hidden rounded-full bg-slate-200 ring-4 ring-slate-100 dark:bg-slate-800 dark:ring-slate-800 md:h-40 md:w-40">
          {/* Avatar placeholder - add <img src="/avatar.jpg" alt="..." /> here later */}
          <div className="flex h-full w-full items-center justify-center text-4xl text-slate-400">🐒</div>
        </div>
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-5xl">
            大圣
          </h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
            PhD Student · Researcher
          </p>
          <p className="mt-2 text-md font-medium text-blue-600 dark:text-blue-400">
            Time Series × LLM × AI Agent
          </p>
          
          <div className="mt-6 flex flex-wrap justify-center gap-4 md:justify-start">
            <a href="mailto:your.email@example.com" className="flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700">
              <Mail className="h-4 w-4" />
              Email
            </a>
            <a href="https://github.com/Ringhu" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700">
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700">
              <Twitter className="h-4 w-4" />
              Twitter
            </a>
            <Link href="/cv" className="flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700">
              <FileText className="h-4 w-4" />
              CV
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <HeroCard />
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/50">
          <h3 className="text-xl font-semibold">Quick Links</h3>
          <div className="mt-4 space-y-3 text-sm">
            <Link href="/blog" className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">
              <span>Read latest blog posts</span><ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/projects" className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">
              <span>View research projects</span><ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/publications" className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">
              <span>See publications</span><ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="mt-16 md:mt-24">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">About Me</h2>
        <div className="prose prose-slate mt-6 max-w-none text-slate-600 dark:prose-invert dark:text-slate-400">
          <p>
            Hi! I am a PhD student researching the intersection of <strong>Time Series Analysis</strong>, <strong>Large Language Models (LLMs)</strong>, and <strong>AI Agents</strong>. My goal is to develop foundation models and intelligent agents capable of understanding and reasoning over complex temporal data.
          </p>
          <p>
            Recently, my work focuses on building closed-loop AI agents that can autonomously formulate hypotheses, execute experiments, and synthesize research findings in the time series domain.
          </p>
          <p>
            <i>(You can replace this intro by editing `app/page.js`)</i>
          </p>
        </div>
      </section>

      {/* Recent News / Highlights */}
      <section className="mt-16 md:mt-24">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Recent Updates</h2>
        <ul className="mt-6 space-y-4">
          <li className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4">
            <span className="shrink-0 text-sm font-medium text-slate-500 w-28">Mar 2026</span>
            <span className="text-slate-700 dark:text-slate-300">
              Launched my personal homepage and automated research blog pipeline! 🎉
            </span>
          </li>
          <li className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4">
            <span className="shrink-0 text-sm font-medium text-slate-500 w-28">Feb 2026</span>
            <span className="text-slate-700 dark:text-slate-300">
              Deployed a fully autonomous Kanban board for tracking my daily research progress and TS + LLM paper reading.
            </span>
          </li>
        </ul>
      </section>
    </div>
  )
}
