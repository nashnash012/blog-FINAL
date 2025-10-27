# Detailed Setup Guide

This guide will walk you through setting up your blog app from scratch, even if you're new to web development.

## Part 1: Install Required Software

### Step 1: Install Node.js

1. Go to [nodejs.org](https://nodejs.org/)
2. Download the LTS (Long Term Support) version
3. Run the installer and follow the prompts
4. Verify installation by opening a terminal and typing:
   ```bash
   node --version
   npm --version
   ```
   You should see version numbers for both.

### Step 2: Install a Code Editor (Optional but Recommended)

Download [Visual Studio Code](https://code.visualstudio.com/) - it's free and great for web development.

## Part 2: Set Up Firebase

### Step 1: Create a Firebase Account

1. Go to [firebase.google.com](https://firebase.google.com)
2. Click "Get started" and sign in with your Google account

### Step 2: Create a New Firebase Project

1. Click "Create a project"
2. Enter a project name (e.g., "my-blog-app")
3. You can disable Google Analytics for now (not needed)
4. Click "Create project" and wait for it to finish

### Step 3: Register Your Web App

1. In your Firebase project, click the web icon `</>` (it says "Add app")
2. Give your app a nickname (e.g., "Blog Web App")
3. Don't check "Firebase Hosting" yet
4. Click "Register app"
5. **IMPORTANT**: Copy the configuration object that looks like this:
   ```javascript
   const firebaseConfig = {
     apiKey: "AIza...",
     authDomain: "my-blog.firebaseapp.com",
     projectId: "my-blog",
     storageBucket: "my-blog.appspot.com",
     messagingSenderId: "1234567890",
     appId: "1:1234567890:web:abc123"
   };
   ```
6. Keep this information handy - you'll need it soon

### Step 4: Enable Authentication

1. In the left sidebar, click "Authentication"
2. Click "Get started"
3. Click on "Email/Password"
4. Enable the first option (Email/Password)
5. Click "Save"

### Step 5: Create Firestore Database

1. In the left sidebar, click "Firestore Database"
2. Click "Create database"
3. Select "Start in production mode"
4. Choose a location (pick one closest to your users)
5. Click "Enable"

### Step 6: Set Up Security Rules

1. Once the database is created, click on the "Rules" tab
2. You'll see some default rules - we'll replace these later
3. Leave this tab open for now

## Part 3: Set Up Your Project

### Step 1: Open Terminal

- **Windows**: Press `Win + R`, type `cmd`, press Enter
- **Mac**: Press `Cmd + Space`, type "Terminal", press Enter
- **VS Code**: Click Terminal → New Terminal

### Step 2: Navigate to Your Project

```bash
cd path/to/blog-app
```

Replace `path/to/blog-app` with the actual location of your blog-app folder.

### Step 3: Install Dependencies

```bash
npm install
```

This will take a few minutes. You'll see a lot of text scrolling - that's normal!

### Step 4: Create Environment File

1. In the blog-app folder, create a new file called `.env` (note the dot at the start)
2. Copy the content from `.env.example`
3. Replace the placeholder values with your Firebase config from earlier:

```
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=my-blog.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=my-blog
VITE_FIREBASE_STORAGE_BUCKET=my-blog.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=1234567890
VITE_FIREBASE_APP_ID=1:1234567890:web:abc123
```

**Important**: Remove any quotes around the values!

### Step 5: Update Firestore Security Rules

1. Go back to your Firebase Console
2. Click on "Firestore Database" → "Rules"
3. Delete everything in the editor
4. Copy the content from your project's `firestore.rules` file
5. Paste it into the Firebase console
6. Click "Publish"

## Part 4: Run Your App

### Step 1: Start the Development Server

In your terminal, type:

```bash
npm run dev
```

You should see something like:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
```

### Step 2: Open in Browser

1. Open your web browser
2. Go to `http://localhost:3000`
3. You should see your blog app!

### Step 3: Create Your First Account

1. Click "Sign Up"
2. Enter your name, email, and password
3. Click "Sign Up"
4. You're now logged in!

### Step 4: Create Your First Post

1. Click "New Post"
2. Enter a title and content
3. Click "Publish"
4. Your post appears on the home page!

## Part 5: Deploy to the Internet (Optional)

### Step 1: Install Firebase Tools

In your terminal:

```bash
npm install -g firebase-tools
```

### Step 2: Login to Firebase

```bash
firebase login
```

A browser window will open - sign in with your Google account.

### Step 3: Initialize Firebase

```bash
firebase init
```

You'll be asked several questions:
1. "Which Firebase features?" → Use arrow keys to select "Hosting", press Space, then Enter
2. "Select a default Firebase project" → Choose your project
3. "What do you want to use as your public directory?" → Type: `dist`
4. "Configure as a single-page app?" → Type: `y` (yes)
5. "Set up automatic builds?" → Type: `n` (no)
6. "File dist/index.html already exists. Overwrite?" → Type: `n` (no)

### Step 4: Build Your App

```bash
npm run build
```

This creates an optimized version of your app.

### Step 5: Deploy!

```bash
firebase deploy
```

After a minute, you'll see:
```
✔  Deploy complete!

Hosting URL: https://my-blog-xxxxx.web.app
```

Click that URL - your blog is now live on the internet! 🎉

## Troubleshooting

### "Command not found: npm"
- Node.js isn't installed correctly. Reinstall Node.js and restart your terminal.

### "Firebase: Error (auth/configuration-not-found)"
- Check your `.env` file has the correct values from Firebase
- Make sure there are no quotes around the values
- Restart the dev server (`Ctrl+C` then `npm run dev` again)

### "Missing or insufficient permissions"
- Go to Firebase Console → Firestore Database → Rules
- Make sure you've published the security rules from `firestore.rules`

### App shows blank page
- Check the browser console (Press F12)
- Look for error messages in red
- Most common issue: incorrect Firebase configuration in `.env`

### Posts not saving
- Verify Firestore Database is created in Firebase Console
- Check that you're logged in
- Check browser console for errors

## Tips for Success

1. **Keep Firebase Console Open**: While developing, keep the Firebase Console open in a tab. It's helpful for checking authentication, database contents, and any errors.

2. **Check Browser Console**: Press F12 in your browser to open developer tools. The Console tab shows helpful error messages.

3. **Make Changes Gradually**: If you want to customize the app, make small changes and test frequently.

4. **Save Often**: The dev server automatically reloads when you save files. If something breaks, you can undo (Ctrl+Z).

5. **Read Error Messages**: Error messages often tell you exactly what's wrong. Take time to read them carefully.

## Next Steps

Now that your app is running:

1. **Customize the Design**: Edit `src/App.css` to change colors and styles
2. **Add Features**: Look at the component files in `src/components/` to understand how things work
3. **Share with Friends**: Send them your deployed URL!

## Getting Help

If you get stuck:

1. Check this guide again carefully
2. Read the error message in your browser console
3. Search for the error message online
4. Check the [Firebase Documentation](https://firebase.google.com/docs)
5. Ask on [Stack Overflow](https://stackoverflow.com) with the tag `firebase`

Good luck with your blog! 🚀
