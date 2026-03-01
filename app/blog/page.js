import Link from 'next/link'
import { allBlogs } from 'contentlayer/generated'
import { Calendar, Tag } from 'lucide-react'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default function BlogIndex() {
  const posts = [...allBlogs].sort((a, b) => new Date(b.date) - new Date(a.date))
  return (
    <div className="mx-auto max-w-4xl px-6 py-12 md:py-20">
      <header className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-5xl">
          Blog
        </h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
          Research notes, paper reviews, and engineering logs.
        </p>
      </header>

      <div className="space-y-10">
        {posts.map((p) => (
          <article key={p.slug} className="group relative flex flex-col items-start justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900/50">
            <div className="flex items-center gap-x-4 text-xs text-slate-500 dark:text-slate-400">
              <time dateTime={p.date} className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                {String(p.date).slice(0, 10)}
              </time>
              {p.tags?.length > 0 && (
                <div className="flex items-center gap-1.5">
                  <Tag className="h-3.5 w-3.5" />
                  {p.tags[0]}
                </div>
              )}
            </div>
            
            <div className="group relative mt-4">
              <h2 className="text-2xl font-semibold text-slate-900 transition-colors group-hover:text-blue-600 dark:text-slate-100 dark:group-hover:text-blue-400">
                <Link href={`/blog/${p.slug}`}>
                  <span className="absolute inset-0" />
                  {p.title}
                </Link>
              </h2>
              <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {p.summary}
              </p>
            </div>
            
            <div className="mt-6 flex items-center gap-x-4">
              <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                Read article &rarr;
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
