import { notFound } from 'next/navigation'
import { allBlogs } from 'contentlayer/generated'
import { useMDXComponent } from 'next-contentlayer2/hooks'
import Link from 'next/link'
import { ArrowLeft, Calendar, Tag } from 'lucide-react'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default function BlogPost({ params }) {
  const post = allBlogs.find((p) => p.slug === params.slug)
  if (!post) return notFound()

  const MDXContent = useMDXComponent(post.body.code)

  return (
    <article className="mx-auto max-w-3xl px-6 py-12 md:py-20">
      <Link 
        href="/blog" 
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to blog
      </Link>
      
      <header className="mt-8 mb-12">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl md:text-5xl md:leading-tight">
          {post.title}
        </h1>
        <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
          <time dateTime={post.date} className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            {String(post.date).slice(0, 10)}
          </time>
          {post.tags?.length > 0 && (
            <div className="flex items-center gap-1.5">
              <Tag className="h-4 w-4" />
              {post.tags.join(', ')}
            </div>
          )}
        </div>
      </header>

      <div className="prose prose-slate prose-lg max-w-none dark:prose-invert">
        <MDXContent />
      </div>
    </article>
  )
}
