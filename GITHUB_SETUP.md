# GitHub Setup Guide for Beginners

This guide will walk you through saving your RepRoute project on GitHub step-by-step. GitHub is like a cloud backup for your code that also lets you share your project with others!

---

## What is GitHub?

Think of GitHub as:
- **Cloud storage** for your code (like Google Drive, but for code)
- **Version control** - tracks all changes you make
- **Backup** - never lose your code
- **Portfolio** - show your projects to employers/others
- **Collaboration** - work with others on the same code

**Don't worry if this seems complex** - we'll do it step by step!

---

## Prerequisites

Before starting, make sure you have:
1. A GitHub account (we'll create one if needed)
2. Git installed on your computer (we'll check this)
3. Your RepRoute project folder ready

---

## Step 1: Check if Git is Installed

Git is a tool that tracks changes in your code. Let's check if you have it:

1. Open your **Terminal** (Mac) or **Command Prompt** (Windows)
   - Mac: Press `Cmd + Space`, type "Terminal", press Enter
   - Windows: Press `Win + R`, type "cmd", press Enter

2. Type this command and press Enter:
   ```bash
   git --version
   ```

3. **If you see a version number** (like `git version 2.39.0`):
   - ✅ Great! Git is installed. Skip to Step 2.

4. **If you see an error**:
   - Download Git from: https://git-scm.com/downloads
   - Install it (just click "Next" through the installer)
   - Restart your terminal and check again with `git --version`

---

## Step 2: Create a GitHub Account

1. Go to **https://github.com** in your web browser
2. Click the **"Sign up"** button (top right)
3. Enter your details:
   - Username (choose something professional - you can't change this easily!)
   - Email address
   - Password
4. Verify your email address (check your inbox)
5. Complete the setup questions (or skip them)

**🎉 You now have a GitHub account!**

---

## Step 3: Create a New Repository on GitHub

A "repository" (or "repo") is like a folder for your project on GitHub.

1. Log into GitHub
2. Click the **"+" icon** in the top right corner
3. Click **"New repository"**

4. Fill in the repository details:
   - **Repository name**: `reprote` (or `workout-tracker` - keep it simple, lowercase, no spaces)
   - **Description**: "Workout tracking web app built with Next.js"
   - **Visibility**: 
     - Choose **Public** if you want others to see it (good for learning/portfolio)
     - Choose **Private** if you want to keep it secret
   - **DO NOT** check "Add a README file" (we already have one!)
   - **DO NOT** check "Add .gitignore" (we already have one!)
   - **DO NOT** choose a license yet

5. Click the green **"Create repository"** button

**✅ Your empty repository is created!**

You'll see a page with setup instructions. **Don't follow those yet** - we'll do it step by step below.

---

## Step 4: Initialize Git in Your Project

Now we'll connect your local project folder to Git:

1. Open your terminal/command prompt
2. Navigate to your project folder:
   ```bash
   cd "/Users/amaanmotorwala/Documents/workout web app"
   ```
   
   **Note**: If your project is in a different location, adjust the path.

3. Initialize Git in your project:
   ```bash
   git init
   ```
   
   You should see: `Initialized empty Git repository...`

**✅ Git is now tracking your project!**

---

## Step 5: Configure Git (First Time Only)

If this is your first time using Git on this computer, set your name and email:

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

Replace with your actual name and the email you used for GitHub.

---

## Step 6: Add All Files to Git

Tell Git to track all your project files:

```bash
git add .
```

The `.` means "all files in this folder".

**💡 Tip**: The `.gitignore` file we created will automatically exclude files like `node_modules` that shouldn't be uploaded.

---

## Step 7: Create Your First Commit

A "commit" is like saving a snapshot of your code with a message:

```bash
git commit -m "Initial commit: RepRoute project structure"
```

The `-m` flag lets you add a message describing what this commit contains.

**✅ Your code is now saved in Git (locally on your computer)!**

---

## Step 8: Connect to GitHub

Now we'll link your local project to your GitHub repository:

1. Go back to your GitHub repository page (the one you created in Step 3)
2. You should see a section that says "Quick setup"
3. Copy the repository URL - it looks like:
   ```
   https://github.com/YOUR_USERNAME/reprote.git
   ```
   
   Or if you're using SSH (we'll use HTTPS for beginners):
   ```
   https://github.com/YOUR_USERNAME/reprote.git
   ```

4. In your terminal, run this command (replace with YOUR URL):
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/reprote.git
   ```
   
   **Example**:
   ```bash
   git remote add origin https://github.com/johnsmith/reprote.git
   ```

**"origin"** is just a nickname for your GitHub repository.

---

## Step 9: Push Your Code to GitHub

Now upload your code to GitHub:

```bash
git push -u origin main
```

If you see an error about "main" vs "master", try:
```bash
git push -u origin master
```

**If you're asked for login credentials:**
- Username: Your GitHub username
- Password: You'll need a **Personal Access Token** (see Step 10)

---

## Step 10: Create a Personal Access Token (if needed)

GitHub no longer accepts regular passwords. You need a "token":

1. Go to GitHub.com
2. Click your profile picture (top right) → **Settings**
3. Scroll down and click **"Developer settings"** (left sidebar)
4. Click **"Personal access tokens"** → **"Tokens (classic)"**
5. Click **"Generate new token"** → **"Generate new token (classic)"**
6. Give it a name: "RepRoute Project"
7. Select scopes: Check **"repo"** (this gives full access to repositories)
8. Click **"Generate token"** at the bottom
9. **COPY THE TOKEN IMMEDIATELY** (you won't see it again!)
10. Use this token as your password when pushing to GitHub

**💡 Tip**: Save this token somewhere safe. You can use it for future projects too.

---

## Step 11: Verify It Worked

1. Go back to your GitHub repository page in your browser
2. Refresh the page (F5 or Cmd+R)
3. **You should see all your project files!** 🎉

If you see your files, **congratulations!** Your code is now on GitHub!

---

## Step 12: Making Future Updates

Whenever you make changes to your code and want to save them to GitHub:

1. **Add your changes**:
   ```bash
   git add .
   ```

2. **Commit with a message**:
   ```bash
   git commit -m "Describe what you changed"
   ```
   
   Examples:
   - `git commit -m "Added workout logging functionality"`
   - `git commit -m "Fixed timer bug"`
   - `git commit -m "Updated styling on home page"`

3. **Push to GitHub**:
   ```bash
   git push
   ```

That's it! Your changes are now saved on GitHub.

---

## Common Git Commands Cheat Sheet

```bash
# See what files have changed
git status

# See the history of commits
git log

# Pull latest changes from GitHub (if working on multiple computers)
git pull

# See differences in your code
git diff
```

---

## Troubleshooting

### "fatal: not a git repository"
- Make sure you're in your project folder
- Run `git init` first

### "fatal: remote origin already exists"
- Your repository is already connected
- Skip Step 8 and go to Step 9

### "error: failed to push"
- Make sure you're connected to the internet
- Check that your GitHub repository URL is correct
- Make sure you're using a Personal Access Token, not your password

### "Your branch is ahead of origin"
- Just means you have local commits that aren't on GitHub yet
- Run `git push` to upload them

---

## Best Practices

1. **Commit often** - Save your work frequently with descriptive messages
2. **Write good commit messages** - Describe what changed, not just "update"
3. **Don't commit sensitive info** - Never commit passwords or API keys (use `.env.local`)
4. **Pull before push** - If working with others, run `git pull` first

---

## Next Steps

- Learn about branches (for working on features separately)
- Learn about pull requests (for code review)
- Explore GitHub's interface and features
- Share your repository with others!

---

**You did it! 🎉 Your code is now safely backed up on GitHub!**

Remember: Git might seem confusing at first, but with practice it becomes second nature. Don't hesitate to refer back to this guide whenever you need it!

