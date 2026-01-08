/**
 * Onboarding Step Component
 * 
 * Reusable component for each step in the onboarding flow.
 * Steps include:
 * - Goals selection
 * - Experience level
 * - Equipment available
 * - Days per week
 * - Summary/review
 * 
 * TODO: Add step prop to show different content
 * TODO: Add form validation
 * TODO: Add progress indicator
 * TODO: Store user selections
 */

import { colors } from '@/styles/theme'

export default function OnboardingStep() {
  return (
    <div style={{
      backgroundColor: colors.text.primary,
      borderRadius: '12px',
      padding: '24px',
      minHeight: '300px'
    }}>
      <h2 style={{
        color: colors.primary,
        fontSize: '22px',
        fontWeight: 'bold',
        marginBottom: '16px'
      }}>
        Step 1: What are your fitness goals?
      </h2>
      <p style={{
        color: colors.text.secondary,
        marginBottom: '20px'
      }}>
        Select all that apply
      </p>
      
      {/* Options Placeholder */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}>
        <button style={{
          padding: '16px',
          backgroundColor: colors.background,
          color: colors.primary,
          border: `2px solid ${colors.text.secondary}`,
          borderRadius: '8px',
          fontSize: '16px',
          textAlign: 'left',
          cursor: 'pointer'
        }}>
          Build Muscle 💪
        </button>
        <button style={{
          padding: '16px',
          backgroundColor: colors.background,
          color: colors.primary,
          border: `2px solid ${colors.text.secondary}`,
          borderRadius: '8px',
          fontSize: '16px',
          textAlign: 'left',
          cursor: 'pointer'
        }}>
          Lose Weight 🏃
        </button>
        <button style={{
          padding: '16px',
          backgroundColor: colors.background,
          color: colors.primary,
          border: `2px solid ${colors.text.secondary}`,
          borderRadius: '8px',
          fontSize: '16px',
          textAlign: 'left',
          cursor: 'pointer'
        }}>
          Increase Strength 💥
        </button>
        <button style={{
          padding: '16px',
          backgroundColor: colors.background,
          color: colors.primary,
          border: `2px solid ${colors.text.secondary}`,
          borderRadius: '8px',
          fontSize: '16px',
          textAlign: 'left',
          cursor: 'pointer'
        }}>
          Improve Endurance 🚴
        </button>
      </div>
    </div>
  )
}

