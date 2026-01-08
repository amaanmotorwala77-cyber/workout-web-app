/**
 * Navigation Bar Component
 * 
 * Bottom navigation bar for easy access to main sections.
 * Appears on: Home, Exercises, Progress, Profile pages.
 * 
 * TODO: Add active state styling
 * TODO: Add navigation logic (use Next.js Link component)
 * TODO: Add icons for each nav item
 */

import { colors } from '@/styles/theme'

export default function NavBar() {
  return (
    <nav style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: colors.primary,
      color: colors.text.primary,
      padding: '12px 0',
      display: 'flex',
      justifyContent: 'space-around',
      alignItems: 'center',
      borderTop: `1px solid ${colors.text.secondary}`
    }}>
      <a href="/home" style={{
        color: colors.text.primary,
        textDecoration: 'none',
        fontSize: '14px',
        textAlign: 'center'
      }}>
        <div>🏠</div>
        <div>Home</div>
      </a>
      <a href="/exercises" style={{
        color: colors.text.primary,
        textDecoration: 'none',
        fontSize: '14px',
        textAlign: 'center'
      }}>
        <div>💪</div>
        <div>Exercises</div>
      </a>
      <a href="/progress" style={{
        color: colors.text.primary,
        textDecoration: 'none',
        fontSize: '14px',
        textAlign: 'center'
      }}>
        <div>📊</div>
        <div>Progress</div>
      </a>
      <a href="/profile" style={{
        color: colors.text.primary,
        textDecoration: 'none',
        fontSize: '14px',
        textAlign: 'center'
      }}>
        <div>👤</div>
        <div>Profile</div>
      </a>
    </nav>
  )
}

