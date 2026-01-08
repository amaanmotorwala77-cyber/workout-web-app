/**
 * RepRoute Theme Configuration
 * 
 * This file contains all the brand colors and styling constants for RepRoute.
 * You can use these values throughout your app by importing them.
 * 
 * Example:
 *   import { colors } from '@/styles/theme';
 *   <div style={{ backgroundColor: colors.primary }}>
 */

export const colors = {
  // Primary brand color - dark navy blue
  primary: '#0A0F1F',
  
  // Accent color - bright orange
  accent: '#FF6B00',
  
  // Background color - light gray
  background: '#F7F7F7',
  
  // Text colors
  text: {
    primary: '#FFFFFF',
    secondary: '#9CA3AF', // gray
    dark: '#0A0F1F',
  },
  
  // Additional utility colors (you can add more later)
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
};

export const typography = {
  // Font families - you can customize these later
  fontFamily: {
    primary: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    heading: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  
  // Font sizes (in pixels)
  fontSize: {
    xs: '12px',
    sm: '14px',
    base: '16px',
    lg: '18px',
    xl: '20px',
    '2xl': '24px',
    '3xl': '30px',
    '4xl': '36px',
  },
  
  // Font weights
  fontWeight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
};

export const spacing = {
  // Standard spacing values (in pixels)
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  '2xl': '48px',
  '3xl': '64px',
};

/**
 * Brand Information
 */
export const brand = {
  name: 'RepRoute',
  tagline: 'Track your reps. Own your route.',
};

