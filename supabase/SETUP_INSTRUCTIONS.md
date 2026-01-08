# Supabase Database Setup - Copy & Paste Guide

This guide will help you set up your database tables quickly using SQL.

---

## ⚡ Quick Setup (3 Steps)

### Step 1: Open SQL Editor in Supabase

1. Go to **https://supabase.com/dashboard**
2. Click on your project (the one with URL ending in `supabase.co`)
3. In the left sidebar, click **"SQL Editor"**
4. Click the **"New Query"** button (top right)

---

### Step 2: Create Tables (Copy & Paste)

1. Open the file `supabase/schema.sql` in this project
2. **Select ALL the text** (Ctrl+A or Cmd+A)
3. **Copy it** (Ctrl+C or Cmd+C)
4. **Paste it** into the SQL Editor in Supabase
5. Click **"Run"** (or press Ctrl+Enter / Cmd+Enter)
6. You should see: ✅ "Success. No rows returned" or similar

**🎉 Your tables are now created!**

---

### Step 3: Add Sample Data (Optional but Recommended)

This adds some common exercises to get you started:

1. Click **"New Query"** again in SQL Editor
2. Open the file `supabase/sample_data.sql` in this project
3. **Copy ALL the text**
4. **Paste it** into the SQL Editor
5. Click **"Run"**
6. You should see: ✅ "Success. 25 rows inserted" or similar

**🎉 You now have sample exercises in your database!**

---

## ✅ Verify It Worked

1. In Supabase dashboard, click **"Table Editor"** (left sidebar)
2. You should see these tables:
   - ✅ `exercises` (with 25+ sample exercises if you ran sample_data.sql)
   - ✅ `workouts`
   - ✅ `workout_logs`
   - ✅ `progress`
   - ✅ `user_profiles`

---

## 📊 What Each Table Does

### `exercises`
- Stores all available exercises (Bench Press, Squats, etc.)
- Contains muscle groups, equipment needed, instructions

### `workouts`
- Stores workout templates created by users
- Example: "Push Day", "Leg Day"

### `workout_logs`
- Stores completed workout sessions
- Records what exercises were done, sets, reps, weights

### `progress`
- Stores personal records (PRs)
- Tracks best lifts, max reps, etc.

### `user_profiles`
- Additional user information
- Goals, experience level, equipment available

---

## 🔒 Security Note

The SQL includes **Row Level Security (RLS)** policies, which means:
- ✅ Users can only see their own data
- ✅ Users can only modify their own data
- ✅ Exercises are public (everyone can see them)
- 🔒 Very secure!

---

## 🐛 Troubleshooting

### "Error: relation already exists"
- Tables already exist - this is fine!
- You can safely ignore or delete existing tables first

### "Error: permission denied"
- Make sure you're logged into the correct Supabase project
- Make sure you have admin access

### "Error: extension does not exist"
- This is rare, but if you see it, the UUID extension should auto-create
- Try running just the extension line separately if needed

---

## 🎯 Next Steps

After creating tables:
1. Your app can now connect to the database!
2. Start using the hooks (`useWorkoutLog`, etc.) to save data
3. View your data in Supabase Table Editor
4. Add more exercises or create workouts

---

**That's it! Your database is ready! 🚀**





