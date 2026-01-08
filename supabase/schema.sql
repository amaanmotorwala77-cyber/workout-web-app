-- RepRoute Database Schema
-- 
-- HOW TO USE:
-- 1. Go to your Supabase dashboard: https://supabase.com/dashboard
-- 2. Click on your project
-- 3. Click "SQL Editor" in the left sidebar
-- 4. Click "New Query"
-- 5. Copy and paste all the SQL below
-- 6. Click "Run" (or press Ctrl+Enter)
-- 7. Done! Your tables are created!
--
-- Note: Supabase automatically creates a "users" table for authentication,
-- so we'll reference it but not create it here.

-- Enable UUID extension (for generating unique IDs)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- EXERCISES TABLE
-- Stores all available exercises in your library
-- ============================================
CREATE TABLE IF NOT EXISTS exercises (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  muscle_groups TEXT[], -- Array of muscle groups (e.g., ['chest', 'triceps'])
  equipment TEXT[], -- Array of equipment needed (e.g., ['barbell', 'bench'])
  instructions TEXT,
  image_url TEXT, -- URL to exercise image
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- WORKOUTS TABLE
-- Stores custom workout templates created by users
-- ============================================
CREATE TABLE IF NOT EXISTS workouts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE, -- Links to Supabase auth user
  name TEXT NOT NULL,
  description TEXT,
  exercises JSONB, -- Stores array of exercises with sets/reps info
  -- Example: [{"exercise_id": "uuid", "sets": 3, "reps": 10, "weight": 135}]
  estimated_duration INTEGER, -- Duration in minutes
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- WORKOUT_LOGS TABLE
-- Stores completed workout sessions
-- ============================================
CREATE TABLE IF NOT EXISTS workout_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  workout_id UUID REFERENCES workouts(id) ON DELETE SET NULL, -- Optional: link to a workout template
  workout_name TEXT NOT NULL, -- Name of the workout performed
  exercises_data JSONB NOT NULL, -- Actual sets/reps/weights performed
  -- Example: [{"exercise_id": "uuid", "exercise_name": "Bench Press", "sets": [{"set": 1, "reps": 10, "weight": 135}, ...]}]
  duration_minutes INTEGER, -- How long the workout took
  notes TEXT, -- Optional notes about the workout
  completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() -- When workout was finished
);

-- ============================================
-- PROGRESS TABLE (Personal Records)
-- Stores personal records and achievements
-- ============================================
CREATE TABLE IF NOT EXISTS progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  exercise_id UUID REFERENCES exercises(id) ON DELETE CASCADE,
  exercise_name TEXT NOT NULL, -- Keep name in case exercise is deleted
  max_weight DECIMAL(10, 2), -- Personal record weight
  max_reps INTEGER, -- Personal record reps
  max_volume DECIMAL(10, 2), -- Personal record volume (weight × reps × sets)
  achieved_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(), -- When PR was achieved
  workout_log_id UUID REFERENCES workout_logs(id) ON DELETE SET NULL -- Link to workout where PR was set
);

-- ============================================
-- USER_PROFILES TABLE
-- Additional user information beyond authentication
-- ============================================
CREATE TABLE IF NOT EXISTS user_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  full_name TEXT,
  fitness_goals TEXT[], -- Array of goals (e.g., ['build_muscle', 'lose_weight'])
  experience_level TEXT, -- 'beginner', 'intermediate', 'advanced'
  available_equipment TEXT[], -- What equipment the user has access to
  workout_days_per_week INTEGER, -- How many days per week they want to workout
  onboarding_completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- INDEXES (Makes queries faster)
-- ============================================
-- Index on user_id for faster user-specific queries
CREATE INDEX IF NOT EXISTS idx_workouts_user_id ON workouts(user_id);
CREATE INDEX IF NOT EXISTS idx_workout_logs_user_id ON workout_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_workout_logs_completed_at ON workout_logs(completed_at);
CREATE INDEX IF NOT EXISTS idx_progress_user_id ON progress(user_id);
CREATE INDEX IF NOT EXISTS idx_progress_exercise_id ON progress(exercise_id);
CREATE INDEX IF NOT EXISTS idx_user_profiles_user_id ON user_profiles(user_id);

-- ============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- These ensure users can only see/modify their own data
-- ============================================

-- Enable RLS on all tables
ALTER TABLE workouts ENABLE ROW LEVEL SECURITY;
ALTER TABLE workout_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

-- Exercises are public (everyone can read, only authenticated users can create/edit)
ALTER TABLE exercises ENABLE ROW LEVEL SECURITY;

-- Policy: Users can read all exercises (public)
CREATE POLICY "Exercises are viewable by everyone"
  ON exercises FOR SELECT
  USING (true);

-- Policy: Only authenticated users can insert exercises
CREATE POLICY "Users can insert exercises"
  ON exercises FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Policy: Users can only see their own workouts
CREATE POLICY "Users can view own workouts"
  ON workouts FOR SELECT
  USING (auth.uid() = user_id);

-- Policy: Users can insert their own workouts
CREATE POLICY "Users can insert own workouts"
  ON workouts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Policy: Users can update their own workouts
CREATE POLICY "Users can update own workouts"
  ON workouts FOR UPDATE
  USING (auth.uid() = user_id);

-- Policy: Users can delete their own workouts
CREATE POLICY "Users can delete own workouts"
  ON workouts FOR DELETE
  USING (auth.uid() = user_id);

-- Policy: Users can only see their own workout logs
CREATE POLICY "Users can view own workout logs"
  ON workout_logs FOR SELECT
  USING (auth.uid() = user_id);

-- Policy: Users can insert their own workout logs
CREATE POLICY "Users can insert own workout logs"
  ON workout_logs FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Policy: Users can update their own workout logs
CREATE POLICY "Users can update own workout logs"
  ON workout_logs FOR UPDATE
  USING (auth.uid() = user_id);

-- Policy: Users can delete their own workout logs
CREATE POLICY "Users can delete own workout logs"
  ON workout_logs FOR DELETE
  USING (auth.uid() = user_id);

-- Policy: Users can only see their own progress
CREATE POLICY "Users can view own progress"
  ON progress FOR SELECT
  USING (auth.uid() = user_id);

-- Policy: Users can insert their own progress
CREATE POLICY "Users can insert own progress"
  ON progress FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Policy: Users can only see their own profile
CREATE POLICY "Users can view own profile"
  ON user_profiles FOR SELECT
  USING (auth.uid() = user_id);

-- Policy: Users can insert their own profile
CREATE POLICY "Users can insert own profile"
  ON user_profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Policy: Users can update their own profile
CREATE POLICY "Users can update own profile"
  ON user_profiles FOR UPDATE
  USING (auth.uid() = user_id);

-- ============================================
-- SUCCESS MESSAGE
-- ============================================
-- If you see this without errors, all tables were created successfully! ✅





