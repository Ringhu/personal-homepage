export default function CV() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="text-3xl font-bold">CV</h1>
      <p className="mt-3 text-slate-700">把你的 CV PDF 放到 public/cv.pdf，然后这里给一个下载链接。</p>
      <a className="mt-6 inline-block underline" href="/cv.pdf">Download CV</a>
    </main>
  )
}
