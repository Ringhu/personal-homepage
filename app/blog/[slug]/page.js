import { notFound } from 'next/navigation'
import { allBlogs } from 'contentlayer/generated'
import { useMDXComponent } from 'next-contentlayer2/hooks'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default function BlogPost({ params }) {
  const post = allBlogs.find((p) => p.slug === params.slug)
  if (!post) return notFound()

  const MDXContent = useMDXComponent(post.body.code)

  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <a className="text-sm text-slate-500 hover:underline" href="/blog">← Back</a>
      <h1 className="mt-4 text-3xl font-bold">{post.title}</h1>
      <div className="mt-2 text-sm text-slate-500">{String(post.date).slice(0, 10)}</div>
      <div className="prose prose-slate mt-8 max-w-none">
        <MDXContent />
      </div>
    </main>
  )
}
