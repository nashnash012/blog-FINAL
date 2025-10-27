import { signOut } from 'firebase/auth';
import { auth } from '../firebase/config';

export default function Navbar({ user, onNewPost, onProfileClick }) {
  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error('Sign out error:', err);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="navbar-brand">
          <svg width="36" height="36" viewBox="0 0 80 80" style={{ marginRight: '8px' }}>
            <circle cx="40" cy="40" r="38" fill="#1877f2"/>
            <text x="40" y="56" fontSize="48" fontWeight="bold" fill="#fff" textAnchor="middle" fontFamily="Arial, sans-serif">B</text>
          </svg>
          <h1>Blogsters</h1>
        </div>
        
        {user && (
          <div className="navbar-actions">
            <button onClick={onNewPost} className="new-post-btn">
              <span className="plus-icon">+</span> Create Post
            </button>
            <button className="profile-btn" onClick={onProfileClick}>
              <img 
                src={user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || user.email)}&background=1877f2&color=fff&size=40`} 
                alt={user.displayName || user.email}
                className="navbar-avatar"
              />
            </button>
            <button className="secondary" onClick={handleSignOut}>
              Sign Out
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
