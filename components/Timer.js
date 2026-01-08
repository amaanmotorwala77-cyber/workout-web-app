/**
 * Timer Component
 * 
 * Rest timer that counts down from a set time.
 * Used during workouts between sets.
 * 
 * TODO: Add countdown logic
 * TODO: Add start/pause/reset buttons
 * TODO: Add sound notification when timer ends
 * TODO: Make it customizable (set custom time)
 */

import { colors } from '@/styles/theme'

export default function Timer() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '16px'
    }}>
      <div style={{
        fontSize: '48px',
        fontWeight: 'bold',
        color: colors.text.primary
      }}>
        00:00
      </div>
      <div style={{
        display: 'flex',
        gap: '8px'
      }}>
        <button style={{
          padding: '8px 16px',
          backgroundColor: colors.accent,
          color: colors.text.primary,
          border: 'none',
          borderRadius: '6px',
          fontSize: '14px'
        }}>
          Start
        </button>
        <button style={{
          padding: '8px 16px',
          backgroundColor: colors.text.secondary,
          color: colors.text.primary,
          border: 'none',
          borderRadius: '6px',
          fontSize: '14px'
        }}>
          Reset
        </button>
      </div>
    </div>
  )
}

