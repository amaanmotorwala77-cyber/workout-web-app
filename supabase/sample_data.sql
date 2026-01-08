-- Sample Data for RepRoute
-- 
-- HOW TO USE:
-- 1. First, run the schema.sql file to create tables
-- 2. Then run this file to add some sample exercises
-- 3. Go to SQL Editor in Supabase dashboard
-- 4. Copy and paste this SQL
-- 5. Click "Run"
--
-- This adds some common exercises to get you started!

-- Insert sample exercises
INSERT INTO exercises (name, description, muscle_groups, equipment, instructions) VALUES
-- Chest Exercises
('Bench Press', 'Classic chest exercise performed on a flat bench', ARRAY['chest', 'triceps', 'shoulders'], ARRAY['barbell', 'bench'], 'Lie on bench, lower barbell to chest, press up'),
('Push-ups', 'Bodyweight chest exercise', ARRAY['chest', 'triceps', 'shoulders'], ARRAY['none'], 'Keep body straight, lower chest to floor, push up'),
('Incline Dumbbell Press', 'Chest exercise on inclined bench', ARRAY['chest', 'shoulders', 'triceps'], ARRAY['dumbbells', 'bench'], 'Lie on inclined bench, press dumbbells up'),
('Chest Flyes', 'Isolation exercise for chest', ARRAY['chest'], ARRAY['dumbbells', 'bench'], 'Lie on bench, open arms wide, bring dumbbells together'),

-- Back Exercises
('Pull-ups', 'Upper body pulling exercise', ARRAY['back', 'biceps'], ARRAY['pull-up bar'], 'Hang from bar, pull body up until chin over bar'),
('Bent-Over Row', 'Back and biceps exercise', ARRAY['back', 'biceps'], ARRAY['barbell', 'dumbbells'], 'Bend over, pull weight to lower chest'),
('Lat Pulldown', 'Machine exercise for back', ARRAY['back', 'biceps'], ARRAY['cable machine'], 'Pull bar down to upper chest'),
('Deadlift', 'Full body compound exercise', ARRAY['back', 'legs', 'glutes'], ARRAY['barbell'], 'Lift barbell from floor to standing position'),

-- Leg Exercises
('Squats', 'Primary leg exercise', ARRAY['legs', 'glutes'], ARRAY['barbell', 'none'], 'Lower body until thighs parallel to floor, stand up'),
('Leg Press', 'Machine leg exercise', ARRAY['legs', 'glutes'], ARRAY['leg press machine'], 'Press weight with legs'),
('Lunges', 'Single leg exercise', ARRAY['legs', 'glutes'], ARRAY['dumbbells', 'none'], 'Step forward, lower back knee, return to start'),
('Leg Curls', 'Hamstring isolation', ARRAY['hamstrings'], ARRAY['leg curl machine'], 'Curl heels toward glutes'),

-- Shoulder Exercises
('Shoulder Press', 'Overhead pressing movement', ARRAY['shoulders', 'triceps'], ARRAY['dumbbells', 'barbell'], 'Press weight overhead'),
('Lateral Raises', 'Side deltoid exercise', ARRAY['shoulders'], ARRAY['dumbbells'], 'Raise dumbbells to sides'),
('Front Raises', 'Front deltoid exercise', ARRAY['shoulders'], ARRAY['dumbbells'], 'Raise dumbbells in front'),

-- Arm Exercises
('Bicep Curls', 'Bicep isolation exercise', ARRAY['biceps'], ARRAY['dumbbells', 'barbell'], 'Curl weight to shoulders'),
('Tricep Extensions', 'Tricep isolation exercise', ARRAY['triceps'], ARRAY['dumbbells'], 'Extend arms overhead'),
('Hammer Curls', 'Bicep variation', ARRAY['biceps'], ARRAY['dumbbells'], 'Curl with neutral grip'),

-- Core Exercises
('Plank', 'Core strengthening exercise', ARRAY['core'], ARRAY['none'], 'Hold body in straight line'),
('Crunches', 'Abdominal exercise', ARRAY['core'], ARRAY['none'], 'Curl upper body toward knees'),
('Russian Twists', 'Rotational core exercise', ARRAY['core'], ARRAY['none', 'medicine ball'], 'Rotate torso side to side'),

-- Cardio (optional)
('Running', 'Cardiovascular exercise', ARRAY['cardio', 'legs'], ARRAY['none'], 'Run at steady or interval pace'),
('Cycling', 'Low-impact cardio', ARRAY['cardio', 'legs'], ARRAY['bike'], 'Pedal at steady pace');

-- Success! Sample exercises added. ✅
-- You can now see these in your Supabase Table Editor under the "exercises" table.





