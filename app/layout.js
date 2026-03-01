import './globals.css'
import Script from 'next/script'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'me · 大圣',
  description: 'Personal homepage: Time Series × LLM × Agent',
}

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <head>
        {/* Cloudflare Web Analytics */}
        <Script
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "14cc39ca62dc4683a2d76121052c610c"}'
          strategy="afterInteractive"
        />
        {/* End Cloudflare Web Analytics */}
      </head>
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900 antialiased selection:bg-blue-200 dark:bg-slate-900 dark:text-slate-100 dark:selection:bg-blue-900">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
