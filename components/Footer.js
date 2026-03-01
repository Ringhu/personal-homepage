export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 py-10 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
      <div className="mx-auto max-w-4xl px-6">
        <p>© {new Date().getFullYear()} 大圣. All rights reserved.</p>
        <p className="mt-2">Built with Next.js, Contentlayer & Tailwind CSS.</p>
      </div>
    </footer>
  )
}
