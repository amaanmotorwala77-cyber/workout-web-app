/**
 * Exercise Card Component
 * 
 * Displays exercise information:
 * - Exercise name
 * - Muscle groups
 * - Equipment needed
 * - Thumbnail image (placeholder)
 * 
 * TODO: Accept exercise data as props
 * TODO: Add exercise image
 * TODO: Add click handler to view details
 * TODO: Add favorite/bookmark button
 */

import { colors } from '@/styles/theme'

export default function ExerciseCard() {
  return (
    <div style={{
      backgroundColor: colors.text.primary,
      borderRadius: '12px',
      padding: '16px',
      border: `1px solid ${colors.text.secondary}`,
      cursor: 'pointer',
      transition: 'transform 0.2s'
    }}>
      {/* Exercise Image Placeholder */}
      <div style={{
        width: '100%',
        height: '150px',
        backgroundColor: colors.text.secondary,
        borderRadius: '8px',
        marginBottom: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: colors.text.primary,
        fontSize: '48px'
      }}>
        💪
      </div>
      
      <h3 style={{
        color: colors.primary,
        fontSize: '18px',
        fontWeight: 'bold',
        marginBottom: '4px'
      }}>
        Exercise Name Placeholder
      </h3>
      <p style={{
        color: colors.text.secondary,
        fontSize: '14px',
        marginBottom: '4px'
      }}>
        Muscle Group: Chest, Triceps
      </p>
      <p style={{
        color: colors.text.secondary,
        fontSize: '12px'
      }}>
        Equipment: Barbell
      </p>
    </div>
  )
}

