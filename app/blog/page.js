import Link from 'next/link'
import { allBlogs } from 'contentlayer/generated'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default function BlogIndex() {
  const posts = [...allBlogs].sort((a, b) => new Date(b.date) - new Date(a.date))
  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="text-3xl font-bold">Blog</h1>
      <p className="mt-2 text-slate-500">一些研究记录与随笔。</p>

      <div className="mt-8 space-y-6">
        {posts.map((p) => (
          <article key={p.slug} className="border-b pb-6">
            <h2 className="text-xl font-semibold">
              <Link href={`/blog/${p.slug}`}>{p.title}</Link>
            </h2>
            <div className="mt-1 text-sm text-slate-500">{String(p.date).slice(0, 10)}</div>
            <p className="mt-2 text-slate-700">{p.summary}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {(p.tags || []).map((t) => (
                <span key={t} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700">{t}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}
