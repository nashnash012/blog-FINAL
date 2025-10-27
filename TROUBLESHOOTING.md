# Troubleshooting Guide

## Common Issues and Solutions

### Comments Not Showing Up

If you post a comment but it doesn't appear:

#### Solution 1: Check Browser Console
1. Press F12 to open browser developer tools
2. Go to the "Console" tab
3. Look for any error messages in red
4. If you see "Missing or insufficient permissions" → Check Firestore rules

#### Solution 2: Verify Firestore Rules
1. Go to Firebase Console → Firestore Database → Rules
2. Make sure your rules match the `firestore.rules` file
3. Click "Publish" after updating
4. Wait 1-2 minutes for rules to propagate

#### Solution 3: Check Authentication
1. Make sure you're logged in
2. Try signing out and signing back in
3. Check that your user has a display name set

#### Solution 4: Composite Index (If Needed)
If you see an error like "The query requires an index":
1. Click the link in the error message
2. It will open Firebase Console and create the index automatically
3. Wait 2-5 minutes for the index to build
4. Try again

**Note**: The updated code should NOT require a composite index, but if you had the old version, you may need to clear your cache.

### Like/Dislike Not Working

#### Check Authentication
- Only logged-in users can like/dislike
- Make sure you're signed in

#### Check Firestore Rules
The rules must allow updates to `likes` and `dislikes` fields:
```
allow update: if request.auth != null 
  && (request.auth.uid == resource.data.authorId 
      || (request.resource.data.diff(resource.data).affectedKeys().hasOnly(['likes', 'dislikes'])));
```

### Comment Count Shows 0 But Comments Exist

This can happen if:
1. **Comments are in pending state**: Wait a few seconds for Firestore to sync
2. **Cache issue**: Refresh the page (Ctrl+F5 or Cmd+Shift+R)
3. **Index still building**: If you just deployed, give it a minute

### Posts Not Loading

#### Check Firebase Configuration
1. Open `.env` file
2. Verify all Firebase credentials are correct
3. Remove any quotes around the values
4. Restart the dev server: `Ctrl+C` then `npm run dev`

#### Check Firebase Console
1. Go to Firebase Console → Firestore Database
2. Make sure database is created
3. Check if there are any posts in the `posts` collection

### "Permission Denied" Error

This means Firestore security rules are blocking the operation:

1. **Reading posts/comments**: Anyone should be able to read
2. **Creating posts/comments**: Must be logged in
3. **Editing/deleting**: Can only edit your own content
4. **Liking/disliking**: Must be logged in

**Fix**: Update your Firestore rules with the content from `firestore.rules`

### Build Errors

#### "Module not found"
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

#### Firebase import errors
```bash
# Make sure Firebase is installed
npm install firebase
```

#### Vite errors
```bash
# Clear Vite cache
rm -rf node_modules/.vite
npm run dev
```

### Deployment Issues

#### Firebase Hosting: "Error: HTTP Error: 404"
1. Make sure you've run `firebase login`
2. Run `firebase init` and select your project
3. Set public directory to `dist`
4. Run `npm run build` before `firebase deploy`

#### Build fails
```bash
# Check for TypeScript errors
npm run build

# If errors, fix them in your code
# Common issue: unused imports
```

### Performance Issues

#### Slow Loading
1. **Too many posts**: Consider adding pagination
2. **Large images**: Resize before uploading
3. **Slow internet**: This is expected, Firebase is fast once loaded

#### Memory Issues
1. **Old browser**: Update your browser
2. **Too many tabs**: Close unused tabs
3. **Extensions**: Disable browser extensions temporarily

## Debug Mode

To enable detailed logging:

1. Open browser console (F12)
2. Add this to your browser console:
```javascript
localStorage.setItem('debug', '*');
```
3. Refresh the page
4. You'll see detailed Firebase logs

To disable:
```javascript
localStorage.removeItem('debug');
```

## Firebase Console Quick Links

- **Authentication**: Check users and sign-in methods
- **Firestore Database**: View all data and rules
- **Usage**: Check quotas and limits
- **Settings**: Get your config values

## Getting More Help

If you're still stuck:

1. **Check the error message carefully** - It usually tells you what's wrong
2. **Search the error** - Copy/paste the error into Google
3. **Firebase Documentation** - https://firebase.google.com/docs
4. **Stack Overflow** - Tag your question with `firebase` and `react`
5. **GitHub Issues** - Search for similar issues

## Preventive Measures

To avoid issues:

1. ✅ Always commit your code before major changes
2. ✅ Test in the dev environment before deploying
3. ✅ Keep your Firebase and React versions updated
4. ✅ Monitor Firebase usage to avoid quota limits
5. ✅ Back up your Firestore data regularly

## Quick Commands Reference

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build

# Firebase
firebase login       # Login to Firebase
firebase init        # Initialize Firebase
firebase deploy      # Deploy to Firebase Hosting
firebase use         # Switch Firebase project

# Debugging
npm run dev          # Check terminal for errors
# F12 in browser     # Check browser console for errors

# Clean install
rm -rf node_modules
rm package-lock.json
npm install
```

## Still Having Issues?

If none of these solutions work:

1. **Clear everything and start fresh**:
```bash
rm -rf node_modules
rm package-lock.json
rm -rf .firebase
npm install
npm run dev
```

2. **Check Firebase status**: https://status.firebase.google.com/

3. **Verify your Firebase plan** - Make sure you haven't exceeded free tier limits

---

**Remember**: Most issues are configuration-related. Double-check your:
- Firebase credentials in `.env`
- Firestore security rules
- Authentication settings
- Network connectivity

Good luck! 🚀
