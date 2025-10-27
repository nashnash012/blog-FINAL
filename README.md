# Blogsters

A minimalist blog application built with React and Firebase. Features user authentication, post creation/editing, and real-time comments.

## Features

- User registration and authentication
- Create, edit, and delete blog posts
- Real-time post updates
- Comment system on posts
- Like and dislike posts
- Like and dislike comments
- Comment count display on posts
- Responsive design with Facebook-inspired styling
- Secure Firebase backend

## Tech Stack

- **Frontend**: React 18, Vite
- **Backend**: Firebase (Authentication, Firestore)
- **Styling**: Custom CSS with minimalist design

## Prerequisites

Before you begin, make sure you have:

- Node.js (v16 or higher)
- npm or yarn
- A Firebase account

## Setup Instructions

### 1. Clone or Download the Project

Download this project and navigate to the folder:

```bash
cd blogsters
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" and follow the setup wizard
3. Once created, click on the web icon (</>) to add a web app
4. Register your app (you can name it "Blogsters")
5. Copy the Firebase configuration object

### 4. Enable Firebase Services

#### Enable Authentication:
1. In Firebase Console, go to "Authentication"
2. Click "Get Started"
3. Enable "Email/Password" sign-in method

#### Enable Firestore Database:
1. In Firebase Console, go to "Firestore Database"
2. Click "Create database"
3. Start in **production mode**
4. Choose a location close to your users

#### Set Up Security Rules:
1. In Firestore Database, go to "Rules" tab
2. Replace the default rules with the content from `firestore.rules`
3. Click "Publish"

### 5. Configure Environment Variables

1. Copy the example environment file:
```bash
cp .env.example .env
```

2. Open `.env` and fill in your Firebase credentials:
```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef
```

### 6. Run the Development Server

```bash
npm run dev
```

The app will open at `http://localhost:3000`

## Usage Guide

### First Time Setup

1. **Create an Account**: Click "Sign Up" and enter your email, password, and full name
2. **Sign In**: Use your credentials to log in

### Creating Posts

1. Click the "New Post" button in the navigation bar
2. Enter a title and content for your post
3. Click "Publish" to create the post

### Managing Posts

- **View Posts**: All posts appear on the home page, newest first
- **Read Full Post**: Click on any post card to view details and comments
- **Edit Post**: Click "Edit" on your own posts to modify them
- **Delete Post**: Click "Delete" on your own posts (confirmation required)

### Comments

1. Click on a post to view its details
2. Scroll to the comments section
3. Type your comment and click "Post"

### Engagement (Likes & Dislikes)

- **On Posts**: Click the 👍 or 👎 buttons to like or dislike a post
- **On Comments**: Each comment also has like/dislike buttons
- **Toggle**: Click again to remove your reaction
- **Counts**: See how many likes and dislikes each post/comment has
- **Comment Count**: Posts show the number of comments they have

## Project Structure

```
blog-app/
├── src/
│   ├── components/
│   │   ├── Auth.jsx           # Login/Registration
│   │   ├── Navbar.jsx         # Navigation bar
│   │   ├── PostForm.jsx       # Create/Edit posts
│   │   ├── PostList.jsx       # Display all posts
│   │   ├── PostDetail.jsx     # Single post view
│   │   └── CommentSection.jsx # Comments
│   ├── firebase/
│   │   └── config.js          # Firebase setup
│   ├── App.jsx                # Main component
│   ├── App.css                # Styles
│   └── main.jsx               # Entry point
├── public/
├── index.html
├── package.json
├── vite.config.js
├── firebase.json              # Firebase hosting config
├── firestore.rules            # Database security rules
└── .env                       # Your credentials (not in git)
```

## Deployment

### Deploy to Firebase Hosting

1. Install Firebase CLI:
```bash
npm install -g firebase-tools
```

2. Login to Firebase:
```bash
firebase login
```

3. Initialize Firebase in your project:
```bash
firebase init
```
- Select "Hosting"
- Choose your Firebase project
- Set public directory to "dist"
- Configure as single-page app: Yes
- Don't overwrite index.html

4. Build your app:
```bash
npm run build
```

5. Deploy:
```bash
firebase deploy
```

Your app will be live at: `https://your-project-id.web.app`

## Security Notes

- Never commit your `.env` file to version control
- The included `firestore.rules` ensures:
  - Anyone can read posts and comments
  - Only authenticated users can create content
  - Users can only edit/delete their own content
  - Anyone can like/dislike posts and comments (authentication required)

## Troubleshooting

**Issue**: Comments not appearing after posting
- **Solution**: Check `TROUBLESHOOTING.md` for detailed solutions
- Most common: Firestore rules not updated or browser cache

**Issue**: "Firebase: Error (auth/..."
- Make sure Email/Password authentication is enabled in Firebase Console

**Issue**: "Missing or insufficient permissions"
- Check that your Firestore security rules are properly deployed
- Verify you're signed in

**Issue**: Posts not appearing
- Check browser console for errors
- Verify Firebase configuration in `.env`
- Make sure Firestore database is created

**For complete troubleshooting guide**, see `TROUBLESHOOTING.md`

## Customization

### Change Colors

Edit `src/App.css` and modify the CSS variables:

```css
:root {
  --fb-blue: #1877f2;        /* Primary color */
  --text-primary: #050505;   /* Main text */
  --background: #f0f2f5;     /* Page background */
  --surface: #ffffff;        /* Card background */
}
```

### Modify Layout

The main layout is in `src/App.css`. Key classes:
- `.container` - Main content width
- `.post-card` - Individual post styling
- `.navbar` - Top navigation

## License

MIT License - feel free to use this project however you'd like!

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review Firebase documentation
3. Check browser console for error messages
