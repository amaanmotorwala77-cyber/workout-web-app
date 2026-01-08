/**
 * Home Page (Landing/Redirect)
 * 
 * This is the main page of your app.
 * For now, it's a simple placeholder that redirects to the dashboard.
 * Later, you might want to add a landing page here or redirect to /home.
 */

import Link from 'next/link'
import { colors, brand } from '@/styles/theme'

export default function HomePage() {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: colors.background,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <h1 style={{
        color: colors.primary,
        fontSize: '48px',
        fontWeight: 'bold',
        marginBottom: '16px'
      }}>
        {brand.name}
      </h1>
      <p style={{
        color: colors.text.secondary,
        fontSize: '20px',
        marginBottom: '32px'
      }}>
        {brand.tagline}
      </p>
      <Link href="/home" style={{
        padding: '16px 32px',
        backgroundColor: colors.accent,
        color: colors.text.primary,
        borderRadius: '8px',
        fontSize: '18px',
        fontWeight: '600',
        textDecoration: 'none'
      }}>
        Go to Dashboard →
      </Link>
    </div>
  )
}

