import { Sparkles } from 'lucide-react'

export default function HeroCard() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-blue-200/60 bg-gradient-to-br from-blue-50 via-indigo-50 to-slate-50 p-6 shadow-sm dark:border-blue-900/40 dark:from-slate-800 dark:via-slate-900 dark:to-slate-900">
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-300/20 blur-2xl dark:bg-blue-500/20" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-indigo-300/20 blur-2xl dark:bg-indigo-500/20" />
      <div className="relative">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-blue-700 dark:bg-slate-800/60 dark:text-blue-300">
          <Sparkles className="h-3.5 w-3.5" />
          Research Focus
        </div>
        <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Time Series × LLM × AI Agent</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
          目标是构建可推理、可验证、可闭环迭代的时序智能体系统，把“读文献→提假设→做实验→写结论”做成自动化流水线。
        </p>
      </div>
    </div>
  )
}
