/**
 * Workout Builder Page
 * 
 * Create custom workouts by:
 * - Adding exercises from library
 * - Reordering exercises
 * - Setting sets and reps for each exercise
 * - Saving the workout
 * 
 * TODO: Add exercise selection from library
 * TODO: Add drag-and-drop reordering
 * TODO: Add sets/reps input for each exercise
 * TODO: Add save workout functionality
 * TODO: Add workout name input
 */

import Header from '@/components/Header'
import ExerciseCard from '@/components/ExerciseCard'
import { colors } from '@/styles/theme'

export default function WorkoutBuilderPage() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: colors.background 
    }}>
      <Header />
      
      <main style={{ padding: '20px' }}>
        <h1 style={{ 
          color: colors.primary, 
          marginBottom: '24px',
          fontSize: '28px',
          fontWeight: 'bold'
        }}>
          Build Workout
        </h1>
        
        {/* Workout Name Input Placeholder */}
        <div style={{ marginBottom: '24px' }}>
          <input 
            type="text" 
            placeholder="Workout name (e.g., 'Push Day')"
            style={{
              width: '100%',
              padding: '12px 16px',
              fontSize: '16px',
              border: `2px solid ${colors.text.secondary}`,
              borderRadius: '8px',
              backgroundColor: colors.text.primary
            }}
          />
        </div>
        
        {/* Add Exercise Button */}
        <div style={{ marginBottom: '24px' }}>
          <button style={{
            padding: '12px 24px',
            backgroundColor: colors.accent,
            color: colors.text.primary,
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: '600'
          }}>
            + Add Exercise
          </button>
        </div>
        
        {/* Exercise List Placeholder */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}>
          <div style={{
            padding: '16px',
            backgroundColor: colors.text.primary,
            borderRadius: '8px',
            border: `2px solid ${colors.text.secondary}`
          }}>
            <p style={{ color: colors.primary, marginBottom: '8px' }}>
              Exercise list will appear here. Drag to reorder.
            </p>
            <ExerciseCard />
          </div>
        </div>
        
        {/* Save Button */}
        <div style={{ marginTop: '32px' }}>
          <button style={{
            width: '100%',
            padding: '16px',
            backgroundColor: colors.accent,
            color: colors.text.primary,
            border: 'none',
            borderRadius: '8px',
            fontSize: '18px',
            fontWeight: '600'
          }}>
            Save Workout
          </button>
        </div>
      </main>
    </div>
  )
}

