# RepRoute - Workout Tracking Web App

**Track your reps. Own your route.**

RepRoute is a modern workout tracking web application built with Next.js. This project provides a complete structure with placeholder components, ready for you to add functionality step by step.

---

## 🎨 Brand Colors

- **Primary**: #0A0F1F (Dark Navy)
- **Accent**: #FF6B00 (Bright Orange)
- **Background**: #F7F7F7 (Light Gray)
- **Text**: White or Gray

---

## 📁 Project Structure

```
workout web app/
├── app/                    # Next.js app directory (pages)
│   ├── home/              # Dashboard/Home page
│   ├── onboarding/        # First-time user setup
│   ├── workout/
│   │   ├── player/        # Active workout screen
│   │   └── builder/       # Create custom workouts
│   ├── exercises/         # Exercise library
│   ├── progress/          # Progress tracking
│   └── profile/           # User profile & settings
├── components/            # Reusable UI components
│   ├── Header.js
│   ├── NavBar.js
│   ├── WorkoutCard.js
│   ├── ExerciseCard.js
│   ├── Timer.js
│   ├── SetLogger.js
│   ├── ProgressChart.js
│   ├── StreakBadge.js
│   └── OnboardingStep.js
├── hooks/                 # Custom React hooks
│   ├── useWorkoutLog.js
│   ├── useProgress.js
│   └── useStreak.js
├── lib/                   # Utility files
│   └── supabaseClient.js  # Supabase configuration
├── styles/                # Styling files
│   ├── theme.js          # Brand colors & typography
│   └── globals.css       # Global styles
├── public/
│   └── assets/           # Images and static files
│       ├── exercises/    # Exercise images
│       ├── workouts/     # Workout images
│       └── icons/        # App icons
└── supabase/
    └── config.md         # Supabase setup instructions
```

---

## 🚀 Getting Started

### Prerequisites

Before you begin, make sure you have:
- **Node.js** installed (version 18 or higher)
  - Download from: https://nodejs.org/
  - Verify by running: `node --version` in terminal
- **A code editor** (VS Code recommended)
- **A web browser** (Chrome, Firefox, or Safari)

### Step 1: Install Dependencies

Open your terminal, navigate to the project folder, and run:

```bash
npm install
```

This installs all the packages your project needs (like Next.js and React).

**What this does**: Downloads and installs all the code libraries your app needs to run.

### Step 2: Start the Development Server

Run this command:

```bash
npm run dev
```

You should see a message like:
```
✓ Ready on http://localhost:3000
```

### Step 3: Open in Browser

Open your web browser and go to:
```
http://localhost:3000
```

**🎉 Congratulations!** Your app is running locally on your computer.

---

## 📝 What's Included

### Pages (Placeholders)

All pages have basic structure and styling, but no functionality yet:

- **Home** (`/home`) - Dashboard with today's workout and streak
- **Onboarding** (`/onboarding`) - First-time user setup flow
- **Workout Player** (`/workout/player`) - Active workout screen
- **Workout Builder** (`/workout/builder`) - Create custom workouts
- **Exercise Library** (`/exercises`) - Browse and search exercises
- **Progress** (`/progress`) - View progress charts and PRs
- **Profile** (`/profile`) - User settings and profile

### Components (Placeholders)

Reusable UI components ready for you to add logic:

- `Header` - App header with logo
- `NavBar` - Bottom navigation bar
- `WorkoutCard` - Display workout information
- `ExerciseCard` - Display exercise details
- `Timer` - Rest timer countdown
- `SetLogger` - Log sets, reps, and weight
- `ProgressChart` - Visual progress graphs
- `StreakBadge` - Workout streak display
- `OnboardingStep` - Onboarding flow steps

### Hooks (Placeholders)

Custom React hooks with TODO comments for you to implement:

- `useWorkoutLog` - Manage workout logs
- `useProgress` - Track progress and PRs
- `useStreak` - Calculate workout streaks

---

## 🔐 Setting Up Supabase (Later)

When you're ready to add a database:

1. Read the detailed guide in `supabase/config.md`
2. Follow the step-by-step instructions
3. Create your Supabase account and project
4. Add your API keys to `.env.local`
5. Install the Supabase client: `npm install @supabase/supabase-js`
6. Uncomment the code in `lib/supabaseClient.js`

**Don't worry about this now** - focus on building the UI first!

---

## 📚 Next Steps for Beginners

### Immediate Next Steps:

1. **Explore the code**
   - Open different page files in `app/` folder
   - See how components are used
   - Notice the styling with brand colors

2. **Make small changes**
   - Change text in a component
   - Adjust colors in `styles/theme.js`
   - Add your own styling

3. **Learn React basics** (if needed)
   - Components
   - Props
   - State (useState)
   - Effects (useEffect)

4. **Learn Next.js basics**
   - Pages and routing
   - File-based routing
   - Layouts

### When Ready for Functionality:

1. **Start with one feature**
   - Pick something simple (like a button that shows an alert)
   - Add basic interactivity

2. **Add state management**
   - Use React's `useState` hook
   - Store simple data in components

3. **Connect to Supabase**
   - Follow `supabase/config.md`
   - Start saving data to database

4. **Build features one at a time**
   - Workout logging
   - Exercise library
   - Progress tracking
   - etc.

### Learning Resources:

- **Next.js Docs**: https://nextjs.org/docs
- **React Docs**: https://react.dev
- **JavaScript Basics**: https://javascript.info
- **CSS Styling**: https://developer.mozilla.org/en-US/docs/Web/CSS

---

## 🛠️ Available Scripts

- `npm run dev` - Start development server (for coding)
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Check for code errors

---

## 📦 Important Files

- **`package.json`** - Project dependencies and scripts
- **`next.config.js`** - Next.js configuration
- **`.gitignore`** - Files to exclude from Git
- **`styles/theme.js`** - Brand colors and styling constants
- **`.env.local`** - Environment variables (create this when setting up Supabase)

---

## 🎯 Development Tips for Beginners

1. **Save often** - Your changes appear instantly in the browser (hot reload)

2. **Check the terminal** - Error messages appear here if something breaks

3. **Check the browser console** - Press F12 to see JavaScript errors

4. **Start small** - Don't try to build everything at once

5. **Use TODO comments** - They're in the code to guide you

6. **Ask for help** - Stack Overflow, Discord, Reddit r/webdev

---

## 🐛 Troubleshooting

### "Command not found" errors
- Make sure you've run `npm install` first
- Make sure you're in the project folder

### Port 3000 already in use
- Stop other development servers
- Or use a different port: `npm run dev -- -p 3001`

### Changes not appearing
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- Check the terminal for errors

---

## 📄 License

This is a learning project. Feel free to use it however you'd like!

---

## 🤝 Getting Help

- Check the TODO comments in code files
- Read Next.js and React documentation
- Join developer communities online
- Take breaks - coding can be overwhelming at first!

---

**Happy coding! You've got this! 💪**

Remember: Every expert was once a beginner. Take it one step at a time.

