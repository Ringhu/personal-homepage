import './globals.css'

export const metadata = {
  title: 'me · 大圣',
  description: 'Personal homepage: Time Series × LLM × Agent',
}

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">{children}</body>
    </html>
  )
}
