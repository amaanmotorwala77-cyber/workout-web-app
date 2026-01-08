/**
 * Profile/Settings Page
 * 
 * User profile and app settings.
 * Includes:
 * - Edit profile information
 * - Edit fitness goals
 * - Dark mode toggle (placeholder)
 * - Account settings
 * 
 * TODO: Add profile edit form
 * TODO: Add goals edit functionality
 * TODO: Implement dark mode toggle
 * TODO: Add account settings options
 */

import Header from '@/components/Header'
import NavBar from '@/components/NavBar'
import { colors } from '@/styles/theme'

export default function ProfilePage() {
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
          Profile & Settings
        </h1>
        
        {/* Profile Info Section */}
        <div style={{ 
          marginBottom: '32px',
          padding: '24px',
          backgroundColor: colors.text.primary,
          borderRadius: '12px'
        }}>
          <h2 style={{ 
            color: colors.primary, 
            marginBottom: '16px',
            fontSize: '20px'
          }}>
            Profile Information
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div>
              <label style={{ 
                color: colors.text.secondary, 
                fontSize: '14px',
                display: 'block',
                marginBottom: '4px'
              }}>
                Name
              </label>
              <input 
                type="text" 
                placeholder="Your name"
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  fontSize: '16px',
                  border: `1px solid ${colors.text.secondary}`,
                  borderRadius: '6px'
                }}
              />
            </div>
            <div>
              <label style={{ 
                color: colors.text.secondary, 
                fontSize: '14px',
                display: 'block',
                marginBottom: '4px'
              }}>
                Email
              </label>
              <input 
                type="email" 
                placeholder="your@email.com"
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  fontSize: '16px',
                  border: `1px solid ${colors.text.secondary}`,
                  borderRadius: '6px'
                }}
              />
            </div>
          </div>
        </div>
        
        {/* Goals Section */}
        <div style={{ 
          marginBottom: '32px',
          padding: '24px',
          backgroundColor: colors.text.primary,
          borderRadius: '12px'
        }}>
          <h2 style={{ 
            color: colors.primary, 
            marginBottom: '16px',
            fontSize: '20px'
          }}>
            Fitness Goals
          </h2>
          <p style={{ color: colors.text.secondary }}>
            Edit your goals placeholder. Full functionality coming soon.
          </p>
        </div>
        
        {/* Settings Section */}
        <div style={{ 
          marginBottom: '32px',
          padding: '24px',
          backgroundColor: colors.text.primary,
          borderRadius: '12px'
        }}>
          <h2 style={{ 
            color: colors.primary, 
            marginBottom: '16px',
            fontSize: '20px'
          }}>
            App Settings
          </h2>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '12px 0'
          }}>
            <span style={{ color: colors.primary }}>
              Dark Mode
            </span>
            <button style={{
              padding: '8px 16px',
              backgroundColor: colors.text.secondary,
              color: colors.text.primary,
              border: 'none',
              borderRadius: '6px',
              fontSize: '14px'
            }}>
              Coming Soon
            </button>
          </div>
        </div>
        
        {/* Save Button */}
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
          Save Changes
        </button>
      </main>
      
      <NavBar />
    </div>
  )
}

