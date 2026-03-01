/** @type {import('next').NextConfig} */
import { withContentlayer } from 'next-contentlayer2'

const nextConfig = {
  output: 'standalone',
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
}

export default withContentlayer(nextConfig)
