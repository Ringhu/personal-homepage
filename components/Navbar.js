'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import ThemeToggle from '@/components/ThemeToggle'

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/blog', label: 'Blog' },
  { path: '/publications', label: 'Publications' },
  { path: '/projects', label: 'Projects' },
  { path: '/cv', label: 'CV' },
]

export default function Navbar() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/50 bg-slate-50/80 backdrop-blur-md dark:border-slate-800/50 dark:bg-slate-900/80">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          大圣
        </Link>
        <div className="flex items-center gap-4">
          <nav className="flex items-center gap-6 overflow-x-auto text-sm font-medium text-slate-600 dark:text-slate-400">
            {navItems.map(({ path, label }) => {
              const isActive = pathname === path || (path !== '/' && pathname?.startsWith(path))
              return (
                <Link
                  key={path}
                  href={path}
                  className={`transition-colors hover:text-slate-900 dark:hover:text-slate-100 ${
                    isActive ? 'text-blue-600 dark:text-blue-400' : ''
                  }`}
                >
                  {label}
                </Link>
              )
            })}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
