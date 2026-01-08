# Supabase Setup Guide for Beginners

This guide will walk you through setting up Supabase for your RepRoute app. Supabase will be your database and backend service.

---

## What is Supabase?

Supabase is a free service that provides:
- **Database**: A place to store your workout data, user profiles, etc.
- **Authentication**: User login/signup functionality
- **Real-time**: Live updates when data changes
- **Storage**: Store exercise images and other files

Think of it as your app's "brain" - it remembers everything!

---

## Step 1: Create a Supabase Account

1. Go to **https://supabase.com** in your web browser
2. Click the **"Start your project"** or **"Sign up"** button
3. You can sign up with:
   - Your GitHub account (recommended - easiest)
   - Your email address
4. Verify your email if needed

**Congratulations!** You now have a Supabase account.

---

## Step 2: Create a New Project

1. After signing in, you'll see a dashboard
2. Click the **"New Project"** button (usually green, in the top right)
3. Fill in the project details:
   - **Name**: `reprote` (or any name you like)
   - **Database Password**: Choose a strong password (write it down somewhere safe!)
   - **Region**: Choose the closest region to you (this makes your app faster)
4. Click **"Create new project"**
5. Wait 1-2 minutes while Supabase sets up your project (you'll see a loading screen)

**Your project is being created!** This might take a couple of minutes.

---

## Step 3: Find Your API Keys

Once your project is ready, you need to get your API keys. These keys let your app talk to Supabase.

1. In your project dashboard, look at the left sidebar
2. Click on **"Settings"** (gear icon at the bottom)
3. Click on **"API"** in the settings menu
4. You'll see two important pieces of information:

   a. **Project URL**: Looks like `https://xxxxx.supabase.co`
   
   b. **anon public key**: A long string of letters and numbers (starts with `eyJ...`)

5. **Copy both of these values** - you'll need them next!

**💡 Tip**: Keep these keys safe. The `anon` key is safe to use in your frontend code, but never share your `service_role` key publicly.

---

## Step 4: Store Your Keys in Environment Variables

Environment variables are secret values stored outside your code. This keeps them safe!

### Create the .env.local file:

1. In your project folder (where `package.json` is), create a new file called `.env.local`
   - **Important**: The file name starts with a dot (`.`)
   - Make sure it's in the root folder (same level as `package.json`)

2. Open `.env.local` in a text editor and add these lines:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url-here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

3. Replace the values:
   - Replace `your-project-url-here` with your Project URL from Step 3
   - Replace `your-anon-key-here` with your anon public key from Step 3

**Example** (don't use these - use YOUR keys!):
```env
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

4. Save the file

**✅ Important**: The `.env.local` file is already in `.gitignore`, so your keys won't be uploaded to GitHub.

---

## Step 5: Install the Supabase Client

Now you need to install the Supabase JavaScript library so your app can talk to Supabase.

1. Open your terminal/command prompt
2. Make sure you're in your project folder
3. Run this command:

```bash
npm install @supabase/supabase-js
```

4. Wait for it to finish installing

**✅ Done!** The Supabase library is now installed.

---

## Step 6: Update the Supabase Client File

1. Open the file `lib/supabaseClient.js` in your project
2. Follow the instructions in that file to uncomment the code
3. The file will automatically use your environment variables from `.env.local`

---

## Basic Database Schema Ideas

Here are some ideas for what tables (data storage) you might need later. **Don't worry about this now** - this is just for future reference!

### Users Table
- Stores user profile information
- Created automatically by Supabase when you enable authentication

### Workouts Table
- `id`: Unique workout ID
- `user_id`: Which user created this workout
- `name`: Workout name (e.g., "Push Day")
- `exercises`: List of exercises in the workout
- `created_at`: When the workout was created

### Workout Logs Table
- `id`: Unique log ID
- `user_id`: Which user did this workout
- `workout_id`: Which workout was performed
- `completed_at`: When the workout was finished
- `exercises_data`: Details about sets, reps, weights used

### Exercises Table
- `id`: Unique exercise ID
- `name`: Exercise name (e.g., "Bench Press")
- `muscle_groups`: Which muscles it targets
- `equipment`: What equipment is needed
- `instructions`: How to do the exercise

### Progress/PRs Table
- `id`: Unique record ID
- `user_id`: Which user
- `exercise_id`: Which exercise
- `max_weight`: Personal record weight
- `date`: When the PR was achieved

**Note**: This is just brainstorming! You'll design your actual database structure later when you start building features.

---

## Testing Your Connection (Later)

Once you've completed all steps, you can test if everything works:

1. Start your development server: `npm run dev`
2. Check the browser console for any errors
3. Try using Supabase in one of your components

---

## Getting Help

- **Supabase Documentation**: https://supabase.com/docs
- **Supabase Discord**: https://discord.supabase.com (great community!)
- **Supabase GitHub**: https://github.com/supabase/supabase

---

## Security Notes

- ✅ The `anon` key is safe to use in your frontend code
- ❌ Never expose your `service_role` key in frontend code
- ✅ Your `.env.local` file is already in `.gitignore` (safe!)
- ✅ Always use `NEXT_PUBLIC_` prefix for variables used in browser code

---

## Next Steps

After setting up Supabase:
1. Uncomment the code in `lib/supabaseClient.js`
2. Start designing your database tables
3. Begin building features that save/load data from Supabase

**You're all set!** 🎉

