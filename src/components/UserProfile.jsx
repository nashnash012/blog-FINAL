import { useState } from 'react';
import { auth, db } from '../firebase/config';
import { updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

export default function UserProfile({ user, onClose }) {
  const [displayName, setDisplayName] = useState(user.displayName || '');
  const [photoURL, setPhotoURL] = useState(user.photoURL || '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess(false);

    try {
      const newPhotoURL = photoURL.trim() || `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=1877f2&color=fff&size=200`;

      await updateProfile(auth.currentUser, {
        displayName: displayName.trim(),
        photoURL: newPhotoURL
      });

      // Use setDoc with merge to create or update the user document
      await setDoc(doc(db, 'users', user.uid), {
        displayName: displayName.trim(),
        photoURL: newPhotoURL,
        email: user.email
      }, { merge: true });

      setSuccess(true);
      setTimeout(() => {
        onClose();
        window.location.reload(); // Reload to show updated profile
      }, 1500);
    } catch (err) {
      setError('Failed to update profile. Please try again.');
      console.error('Profile update error:', err);
    } finally {
      setSaving(false);
    }
  };

  const previewURL = photoURL.trim() || `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=1877f2&color=fff&size=200`;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content profile-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Edit Profile</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit} className="profile-form">
          <div className="profile-preview">
            <img 
              src={previewURL} 
              alt="Profile preview"
              className="profile-preview-img"
            />
          </div>

          <div className="form-group">
            <label>Display Name</label>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Profile Picture URL</label>
            <input
              type="url"
              placeholder="https://example.com/your-image.jpg"
              value={photoURL}
              onChange={(e) => setPhotoURL(e.target.value)}
            />
            <p className="input-hint">
              Leave blank for a default avatar with your initials
            </p>
          </div>

          <div className="profile-suggestions">
            <p className="input-hint">Free image sources:</p>
            <ul className="image-sources">
              <li><a href="https://unsplash.com" target="_blank" rel="noopener noreferrer">Unsplash</a></li>
              <li><a href="https://pravatar.cc" target="_blank" rel="noopener noreferrer">Pravatar</a></li>
              <li><a href="https://i.pravatar.cc/300" target="_blank" rel="noopener noreferrer">Random Avatar</a></li>
            </ul>
          </div>

          {error && <p className="error">{error}</p>}
          {success && <p className="success">Profile updated successfully!</p>}

          <div className="form-actions">
            <button type="submit" disabled={saving}>
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
            <button type="button" className="secondary" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
