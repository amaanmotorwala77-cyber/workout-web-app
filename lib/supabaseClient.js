/**
 * Supabase Client Configuration
 * 
 * This file contains the Supabase client setup.
 * Supabase is a backend-as-a-service that provides:
 * - Database (PostgreSQL)
 * - Authentication
 * - Real-time subscriptions
 * - Storage
 * 
 * ✅ Setup Complete!
 * - Supabase package installed
 * - Environment variables configured in .env.local
 * - Client initialized and ready to use
 * 
 * Usage example:
 *   import { supabase } from '@/lib/supabaseClient'
 *   const { data, error } = await supabase.from('workouts').select()
 */

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Please check your .env.local file.')
}

// Create and export the Supabase client
// This client can now be imported and used throughout your app
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

