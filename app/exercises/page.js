/**
 * Exercise Library Page
 * 
 * Browse and search through available exercises.
 * Features:
 * - Search bar
 * - Filter by muscle group, equipment, etc.
 * - Exercise cards with details
 * - Click to view exercise details
 * 
 * TODO: Add search functionality
 * TODO: Add filter options
 * TODO: Add exercise data fetching
 * TODO: Create exercise detail modal/page
 */

import Header from '@/components/Header'
import NavBar from '@/components/NavBar'
import ExerciseCard from '@/components/ExerciseCard'
import { colors } from '@/styles/theme'

export default function ExerciseLibraryPage() {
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
          Exercise Library
        </h1>
        
        {/* Search Bar Placeholder */}
        <div style={{ marginBottom: '24px' }}>
          <input 
            type="text" 
            placeholder="Search exercises..."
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
        
        {/* Filter Buttons Placeholder */}
        <div style={{ 
          marginBottom: '24px',
          display: 'flex',
          gap: '8px',
          flexWrap: 'wrap'
        }}>
          <button style={{
            padding: '8px 16px',
            backgroundColor: colors.accent,
            color: colors.text.primary,
            border: 'none',
            borderRadius: '20px',
            fontSize: '14px'
          }}>
            All
          </button>
          <button style={{
            padding: '8px 16px',
            backgroundColor: colors.text.secondary,
            color: colors.text.primary,
            border: 'none',
            borderRadius: '20px',
            fontSize: '14px'
          }}>
            Chest
          </button>
          <button style={{
            padding: '8px 16px',
            backgroundColor: colors.text.secondary,
            color: colors.text.primary,
            border: 'none',
            borderRadius: '20px',
            fontSize: '14px'
          }}>
            Back
          </button>
          <button style={{
            padding: '8px 16px',
            backgroundColor: colors.text.secondary,
            color: colors.text.primary,
            border: 'none',
            borderRadius: '20px',
            fontSize: '14px'
          }}>
            Legs
          </button>
        </div>
        
        {/* Exercise Cards Grid Placeholder */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '16px'
        }}>
          <ExerciseCard />
          <ExerciseCard />
          <ExerciseCard />
        </div>
      </main>
      
      <NavBar />
    </div>
  )
}

