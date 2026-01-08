/**
 * Root Layout Component
 * 
 * This is the main layout file for your entire app.
 * Everything you put here will appear on every page.
 * 
 * In Next.js 13+, the app directory uses this layout.js file
 * to wrap all your pages.
 */

import '@/styles/globals.css'
import { brand } from '@/styles/theme'

export const metadata = {
  title: brand.name,
  description: brand.tagline,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

