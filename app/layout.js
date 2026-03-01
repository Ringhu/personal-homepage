import './globals.css'
import Script from 'next/script'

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
      <body className="antialiased">{children}</body>
    </html>
  )
}
