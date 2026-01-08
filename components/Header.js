/**
 * Header Component
 * 
 * The main header that appears at the top of most pages.
 * Displays the RepRoute logo and navigation.
 * 
 * TODO: Add logo image
 * TODO: Add navigation menu (if needed)
 * TODO: Add user profile icon/link
 */

import { brand, colors } from '@/styles/theme'

export default function Header() {
  return (
    <header style={{
      backgroundColor: colors.primary,
      color: colors.text.primary,
      padding: '16px 20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <h1 style={{
        fontSize: '24px',
        fontWeight: 'bold',
        margin: 0
      }}>
        {brand.name}
      </h1>
      <p style={{
        fontSize: '12px',
        color: colors.text.secondary,
        margin: 0
      }}>
        {brand.tagline}
      </p>
    </header>
  )
}

