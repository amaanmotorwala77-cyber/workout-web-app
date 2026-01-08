/**
 * Workout Card Component
 * 
 * Displays a workout with:
 * - Workout name
 * - Exercise count
 * - Estimated duration
 * - Start button
 * 
 * TODO: Accept workout data as props
 * TODO: Add workout image/thumbnail
 * TODO: Add workout ID prop to navigate to specific workout
 * TODO: Style based on workout type
 */

import Link from 'next/link'
import { colors } from '@/styles/theme'

export default function WorkoutCard() {
  return (
    <div style={{
      backgroundColor: colors.text.primary,
      borderRadius: '12px',
      padding: '20px',
      border: `2px solid ${colors.text.secondary}`,
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>
      <h3 style={{
        color: colors.primary,
        fontSize: '20px',
        fontWeight: 'bold',
        marginBottom: '8px'
      }}>
        Workout Name Placeholder
      </h3>
      <p style={{
        color: colors.text.secondary,
        fontSize: '14px',
        marginBottom: '12px'
      }}>
        5 exercises • ~45 minutes
      </p>
      <Link href="/workout/player" style={{ textDecoration: 'none' }}>
        <button style={{
          width: '100%',
          padding: '12px',
          backgroundColor: colors.accent,
          color: colors.text.primary,
          border: 'none',
          borderRadius: '8px',
          fontSize: '16px',
          fontWeight: '600',
          cursor: 'pointer'
        }}>
          Start Workout
        </button>
      </Link>
    </div>
  )
}

