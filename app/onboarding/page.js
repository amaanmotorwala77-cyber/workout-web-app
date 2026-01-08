/**
 * Onboarding Page
 * 
 * This is the first-time user experience flow.
 * Users will set up:
 * - Their fitness goals
 * - Their experience level
 * - Available equipment
 * - Days per week they want to workout
 * - Summary/review before starting
 * 
 * TODO: Create multi-step form logic
 * TODO: Store user preferences
 * TODO: Navigate to home after completion
 */

import Header from '@/components/Header'
import OnboardingStep from '@/components/OnboardingStep'
import { colors, brand } from '@/styles/theme'

export default function OnboardingPage() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: colors.background 
    }}>
      <Header />
      
      <main style={{ 
        padding: '20px',
        maxWidth: '600px',
        margin: '0 auto'
      }}>
        <div style={{ 
          textAlign: 'center',
          marginBottom: '32px'
        }}>
          <h1 style={{ 
            color: colors.primary, 
            fontSize: '32px',
            fontWeight: 'bold',
            marginBottom: '8px'
          }}>
            Welcome to {brand.name}
          </h1>
          <p style={{ 
            color: colors.text.secondary,
            fontSize: '18px'
          }}>
            {brand.tagline}
          </p>
        </div>
        
        {/* Onboarding Steps Placeholder */}
        <OnboardingStep />
        
        {/* Navigation buttons placeholder */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between',
          marginTop: '32px'
        }}>
          <button style={{
            padding: '12px 24px',
            backgroundColor: colors.text.secondary,
            color: colors.text.primary,
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px'
          }}>
            Previous
          </button>
          <button style={{
            padding: '12px 24px',
            backgroundColor: colors.accent,
            color: colors.text.primary,
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: '600'
          }}>
            Next
          </button>
        </div>
      </main>
    </div>
  )
}

