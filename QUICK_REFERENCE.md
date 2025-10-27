# Blog App - Quick Reference

## 🎨 Design
- **Style**: Minimalist
- **Color Scheme**: Facebook-inspired (#1877f2 blue, white backgrounds)
- **Responsive**: Works on mobile and desktop

## ⚡ Tech Stack
- **Frontend**: React 18 + Vite
- **Backend**: Firebase (Auth + Firestore)
- **Styling**: Custom CSS

## 📁 Project Structure

```
blog-app/
├── src/
│   ├── components/       # React components
│   │   ├── Auth.jsx           # Login/Register
│   │   ├── Navbar.jsx         # Top navigation
│   │   ├── PostForm.jsx       # Create/Edit posts
│   │   ├── PostList.jsx       # All posts display
│   │   ├── PostDetail.jsx     # Single post + comments
│   │   └── CommentSection.jsx # Comment functionality
│   ├── firebase/
│   │   └── config.js          # Firebase setup
│   ├── App.jsx                # Main app logic
│   ├── App.css                # All styles
│   └── main.jsx               # Entry point
├── public/
├── index.html
├── package.json
├── vite.config.js
├── firebase.json
├── firestore.rules
├── .env.example
├── .gitignore
├── README.md                  # Standard documentation
└── SETUP_GUIDE.md             # Detailed beginner guide
```

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Create .env file with your Firebase credentials
cp .env.example .env

# 3. Update .env with your Firebase config

# 4. Run development server
npm run dev

# 5. Open http://localhost:3000
```

## 🔥 Firebase Setup Checklist

- [ ] Create Firebase project
- [ ] Enable Email/Password authentication
- [ ] Create Firestore database
- [ ] Deploy security rules from firestore.rules
- [ ] Copy config to .env file

## ✨ Features

✅ User authentication (email/password)
✅ Create posts with title and content
✅ Edit your own posts
✅ Delete your own posts
✅ View all posts in list
✅ Click post to see details
✅ Add comments to posts
✅ Real-time updates
✅ Responsive design
✅ Secure (users can only edit their own content)

## 🎨 Customization

### Change Colors
Edit `src/App.css`:
```css
:root {
  --fb-blue: #1877f2;      /* Your primary color */
  --background: #f0f2f5;   /* Page background */
  --surface: #ffffff;      /* Cards */
}
```

### Change Layout
Modify these CSS classes in `App.css`:
- `.container` - Content width (default: 680px)
- `.post-card` - Post styling
- `.navbar` - Top bar

## 📝 Common Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
firebase deploy  # Deploy to Firebase Hosting
```

## 🐛 Quick Troubleshooting

**App won't start**
→ Check `.env` file has correct Firebase config

**Can't login**
→ Verify Email/Password auth enabled in Firebase Console

**Posts not saving**
→ Check Firestore security rules are deployed

**Blank page**
→ Open browser console (F12) for error details

## 📚 Documentation Files

- **README.md** - Complete documentation and deployment guide
- **SETUP_GUIDE.md** - Step-by-step beginner-friendly guide
- **THIS FILE** - Quick reference for experienced developers

## 🔒 Security

The app includes proper security rules (`firestore.rules`):
- Anyone can read posts/comments
- Only authenticated users can create content
- Users can only edit/delete their own content

## 🌐 Deployment

Build and deploy to Firebase Hosting:
```bash
npm run build
firebase deploy
```

Your site will be at: `https://your-project-id.web.app`

---

**Made with React + Firebase**
**Style: Minimalist | Colors: Facebook-inspired**
