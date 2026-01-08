/**
 * Progress Page
 * 
 * Track fitness progress over time.
 * Displays:
 * - Personal Records (PRs)
 * - Volume charts
 * - Workout history
 * 
 * TODO: Add PR tracking logic
 * TODO: Add chart rendering (using a library like Chart.js)
 * TODO: Add workout history list
 * TODO: Add date range filters
 */

import Header from '@/components/Header'
import NavBar from '@/components/NavBar'
import ProgressChart from '@/components/ProgressChart'
import { colors } from '@/styles/theme'

export default function ProgressPage() {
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
          Your Progress
        </h1>
        
        {/* Personal Records Section Placeholder */}
        <div style={{ marginBottom: '32px' }}>
          <h2 style={{ 
            color: colors.primary, 
            marginBottom: '16px',
            fontSize: '22px'
          }}>
            Personal Records 🏆
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: '16px'
          }}>
            <div style={{
              padding: '20px',
              backgroundColor: colors.text.primary,
              borderRadius: '8px',
              border: `2px solid ${colors.accent}`
            }}>
              <p style={{ color: colors.text.secondary, fontSize: '14px' }}>
                Exercise
              </p>
              <p style={{ color: colors.primary, fontSize: '24px', fontWeight: 'bold' }}>
                PR: -- lbs
              </p>
            </div>
            <div style={{
              padding: '20px',
              backgroundColor: colors.text.primary,
              borderRadius: '8px',
              border: `2px solid ${colors.accent}`
            }}>
              <p style={{ color: colors.text.secondary, fontSize: '14px' }}>
                Exercise
              </p>
              <p style={{ color: colors.primary, fontSize: '24px', fontWeight: 'bold' }}>
                PR: -- lbs
              </p>
            </div>
          </div>
        </div>
        
        {/* Volume Chart Placeholder */}
        <div style={{ marginBottom: '32px' }}>
          <h2 style={{ 
            color: colors.primary, 
            marginBottom: '16px',
            fontSize: '22px'
          }}>
            Volume Over Time
          </h2>
          <ProgressChart />
        </div>
        
        {/* Workout History Placeholder */}
        <div>
          <h2 style={{ 
            color: colors.primary, 
            marginBottom: '16px',
            fontSize: '22px'
          }}>
            Workout History
          </h2>
          <div style={{
            padding: '20px',
            backgroundColor: colors.text.primary,
            borderRadius: '8px'
          }}>
            <p style={{ color: colors.text.secondary }}>
              Your workout history will appear here once you start logging workouts.
            </p>
          </div>
        </div>
      </main>
      
      <NavBar />
    </div>
  )
}

