import { useState } from 'react';
import { auth, db } from '../firebase/config';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  updateProfile
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [photoURL, setPhotoURL] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const defaultPhoto = photoURL.trim() || `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=1877f2&color=fff&size=200`;
        
        await updateProfile(userCredential.user, { 
          displayName,
          photoURL: defaultPhoto
        });

        // Store user data in Firestore
        await setDoc(doc(db, 'users', userCredential.user.uid), {
          displayName,
          photoURL: defaultPhoto,
          email,
          createdAt: new Date()
        });
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-logo">
        <svg width="80" height="80" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="38" fill="#1877f2" stroke="#fff" strokeWidth="3"/>
          <text x="40" y="56" fontSize="48" fontWeight="bold" fill="#fff" textAnchor="middle" fontFamily="Arial, sans-serif">B</text>
        </svg>
      </div>
      
      <h2>{isLogin ? 'Sign In to Blogsters' : 'Create Account'}</h2>
      
      <form className="auth-form" onSubmit={handleSubmit}>
        {!isLogin && (
          <>
            <input
              type="text"
              placeholder="Full Name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              required
            />
            <input
              type="url"
              placeholder="Profile Picture URL (optional)"
              value={photoURL}
              onChange={(e) => setPhotoURL(e.target.value)}
            />
            <p className="input-hint">Leave blank for a default avatar with your initials</p>
          </>
        )}
        
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        
        <button type="submit">
          {isLogin ? 'Sign In' : 'Sign Up'}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      <div className="auth-toggle">
        {isLogin ? "Don't have an account? " : "Already have an account? "}
        <button onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? 'Sign Up' : 'Sign In'}
        </button>
      </div>
    </div>
  );
}
