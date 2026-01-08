/**
 * Home/Dashboard Page
 * 
 * This is where users will see:
 * - Today's workout
 * - Their current streak
 * - Quick action buttons
 * 
 * TODO: Add logic to fetch and display today's workout
 * TODO: Add logic to calculate and display streak
 * TODO: Add quick action buttons (Start Workout, View Progress, etc.)
 */

import Link from 'next/link'
import Header from '@/components/Header'
import NavBar from '@/components/NavBar'
import WorkoutCard from '@/components/WorkoutCard'
import StreakBadge from '@/components/StreakBadge'
import { colors, brand } from '@/styles/theme'

export default function HomePage() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: colors.background 
    }}>
      <Header />
      
      <main style={{ padding: '20px' }}>
        <h1 style={{ 
          color: colors.primary, 
          marginBottom: '20px',
          fontSize: '28px',
          fontWeight: 'bold'
        }}>
          Welcome back! 👋
        </h1>
        
        {/* Streak Badge Placeholder */}
        <div style={{ marginBottom: '24px' }}>
          <StreakBadge />
        </div>
        
        {/* Today's Workout Card Placeholder */}
        <div style={{ marginBottom: '24px' }}>
          <h2 style={{ 
            color: colors.primary, 
            marginBottom: '12px',
            fontSize: '20px'
          }}>
            Today's Workout
          </h2>
          <WorkoutCard />
        </div>
        
        {/* Quick Actions Placeholder */}
        <div>
          <h2 style={{ 
            color: colors.primary, 
            marginBottom: '12px',
            fontSize: '20px'
          }}>
            Quick Actions
          </h2>
          <div style={{ 
            display: 'flex', 
            gap: '12px',
            flexWrap: 'wrap'
          }}>
            <Link href="/workout/player" style={{ textDecoration: 'none' }}>
              <button style={{
                padding: '16px 24px',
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
            <Link href="/workout/builder" style={{ textDecoration: 'none' }}>
              <button style={{
                padding: '16px 24px',
                backgroundColor: colors.primary,
                color: colors.text.primary,
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer'
              }}>
                Build Workout
              </button>
            </Link>
          </div>
        </div>
      </main>
      
      <NavBar />
    </div>
  )
}

