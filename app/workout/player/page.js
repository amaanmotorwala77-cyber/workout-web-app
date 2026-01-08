/**
 * Workout Player Page
 * 
 * This is where users actively perform their workout.
 * It shows:
 * - Current exercise name and details
 * - Sets and reps tracker
 * - Rest timer
 * - Next/Previous exercise buttons
 * 
 * TODO: Add exercise display logic
 * TODO: Add set/rep logging functionality
 * TODO: Add rest timer countdown
 * TODO: Add navigation between exercises
 * TODO: Save workout progress
 */

import Header from '@/components/Header'
import ExerciseCard from '@/components/ExerciseCard'
import SetLogger from '@/components/SetLogger'
import Timer from '@/components/Timer'
import { colors } from '@/styles/theme'

export default function WorkoutPlayerPage() {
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
          fontSize: '24px',
          fontWeight: 'bold'
        }}>
          Workout in Progress
        </h1>
        
        {/* Exercise Display Placeholder */}
        <div style={{ marginBottom: '24px' }}>
          <ExerciseCard />
        </div>
        
        {/* Sets/Reps Logger Placeholder */}
        <div style={{ marginBottom: '24px' }}>
          <SetLogger />
        </div>
        
        {/* Rest Timer Placeholder */}
        <div style={{ 
          marginBottom: '24px',
          padding: '20px',
          backgroundColor: colors.primary,
          borderRadius: '12px',
          textAlign: 'center'
        }}>
          <h3 style={{ 
            color: colors.text.primary,
            marginBottom: '12px',
            fontSize: '18px'
          }}>
            Rest Timer
          </h3>
          <Timer />
        </div>
        
        {/* Navigation Buttons */}
        <div style={{ 
          display: 'flex', 
          gap: '12px',
          justifyContent: 'space-between'
        }}>
          <button style={{
            padding: '16px 24px',
            backgroundColor: colors.text.secondary,
            color: colors.text.primary,
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            flex: 1
          }}>
            Previous Exercise
          </button>
          <button style={{
            padding: '16px 24px',
            backgroundColor: colors.accent,
            color: colors.text.primary,
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            flex: 1,
            fontWeight: '600'
          }}>
            Next Exercise
          </button>
        </div>
      </main>
    </div>
  )
}

