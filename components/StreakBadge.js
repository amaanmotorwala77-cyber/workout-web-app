/**
 * Streak Badge Component
 * 
 * Displays the user's current workout streak.
 * Shows:
 * - Number of consecutive days
 * - Fire emoji for visual appeal
 * - Encouragement message
 * 
 * TODO: Add streak calculation logic
 * TODO: Fetch streak data from backend
 * TODO: Add animations for streak milestones
 * TODO: Add share streak functionality
 */

import { colors } from '@/styles/theme'

export default function StreakBadge() {
  return (
    <div style={{
      backgroundColor: colors.accent,
      borderRadius: '12px',
      padding: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: '0 2px 8px rgba(255, 107, 0, 0.3)'
    }}>
      <div>
        <p style={{
          color: colors.text.primary,
          fontSize: '14px',
          marginBottom: '4px'
        }}>
          Current Streak
        </p>
        <p style={{
          color: colors.text.primary,
          fontSize: '32px',
          fontWeight: 'bold',
          margin: 0
        }}>
          0 🔥
        </p>
      </div>
      <div style={{
        fontSize: '48px'
      }}>
        🔥
      </div>
    </div>
  )
}

