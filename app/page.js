import Link from 'next/link'

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="text-3xl font-bold">大圣</h1>
      <p className="mt-3 text-slate-700">
        博士生 · Time Series × LLM × Agent
      </p>

      <div className="mt-6 flex gap-4">
        <Link className="underline" href="/projects">Projects</Link>
        <Link className="underline" href="/publications">Publications</Link>
        <Link className="underline" href="/blog">Blog</Link>
        <Link className="underline" href="/cv">CV</Link>
      </div>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">About</h2>
        <p className="mt-2 text-slate-700">
          这里放你的个人简介、研究方向、以及近期在做的工作。后续我可以把科研看板/论文流水线的产出自动同步成博客条目。
        </p>
      </section>
    </main>
  )
}
