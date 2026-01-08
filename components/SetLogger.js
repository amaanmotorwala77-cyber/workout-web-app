/**
 * Set Logger Component
 * 
 * Allows users to log sets, reps, and weight for each exercise.
 * Shows:
 * - List of completed sets
 * - Input fields for weight and reps
 * - Add set button
 * - Edit/delete previous sets
 * 
 * TODO: Add state management for sets
 * TODO: Add input validation
 * TODO: Add set editing functionality
 * TODO: Add set deletion
 * TODO: Save sets to workout log
 */

import { colors } from '@/styles/theme'

export default function SetLogger() {
  return (
    <div style={{
      backgroundColor: colors.text.primary,
      borderRadius: '12px',
      padding: '20px'
    }}>
      <h3 style={{
        color: colors.primary,
        fontSize: '18px',
        fontWeight: 'bold',
        marginBottom: '16px'
      }}>
        Log Your Sets
      </h3>
      
      {/* Sets List Placeholder */}
      <div style={{
        marginBottom: '16px',
        padding: '12px',
        backgroundColor: colors.background,
        borderRadius: '8px',
        minHeight: '100px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: colors.text.secondary
      }}>
        Sets will appear here...
      </div>
      
      {/* Input Fields */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '12px',
        marginBottom: '12px'
      }}>
        <div>
          <label style={{
            color: colors.text.secondary,
            fontSize: '12px',
            display: 'block',
            marginBottom: '4px'
          }}>
            Weight (lbs)
          </label>
          <input 
            type="number"
            placeholder="0"
            style={{
              width: '100%',
              padding: '10px',
              fontSize: '16px',
              border: `1px solid ${colors.text.secondary}`,
              borderRadius: '6px'
            }}
          />
        </div>
        <div>
          <label style={{
            color: colors.text.secondary,
            fontSize: '12px',
            display: 'block',
            marginBottom: '4px'
          }}>
            Reps
          </label>
          <input 
            type="number"
            placeholder="0"
            style={{
              width: '100%',
              padding: '10px',
              fontSize: '16px',
              border: `1px solid ${colors.text.secondary}`,
              borderRadius: '6px'
            }}
          />
        </div>
      </div>
      
      {/* Add Set Button */}
      <button style={{
        width: '100%',
        padding: '12px',
        backgroundColor: colors.accent,
        color: colors.text.primary,
        border: 'none',
        borderRadius: '8px',
        fontSize: '16px',
        fontWeight: '600'
      }}>
        + Add Set
      </button>
    </div>
  )
}

