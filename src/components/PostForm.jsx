import { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, addDoc, updateDoc, doc, serverTimestamp } from 'firebase/firestore';

export default function PostForm({ user, editingPost, onCancel, onSuccess }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingPost) {
      setTitle(editingPost.title);
      setContent(editingPost.content);
    }
  }, [editingPost]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!title.trim() || !content.trim()) {
      setError('Please fill in all fields');
      return;
    }

    try {
      if (editingPost) {
        const postRef = doc(db, 'posts', editingPost.id);
        await updateDoc(postRef, {
          title: title.trim(),
          content: content.trim(),
          updatedAt: serverTimestamp()
        });
      } else {
        await addDoc(collection(db, 'posts'), {
          title: title.trim(),
          content: content.trim(),
          authorId: user.uid,
          authorName: user.displayName || user.email,
          authorPhoto: user.photoURL || null,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
      }

      setTitle('');
      setContent('');
      onSuccess();
    } catch (err) {
      setError('Failed to save post. Please try again.');
      console.error('Error saving post:', err);
    }
  };

  return (
    <div className="post-form">
      <h2>{editingPost ? 'Edit Post' : 'Create New Post'}</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            placeholder="Post title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        
        <div className="form-group">
          <textarea
            placeholder="What's on your mind?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
        </div>

        {error && <p className="error">{error}</p>}

        <div className="form-actions">
          <button type="submit">
            {editingPost ? 'Update' : 'Publish'}
          </button>
          <button type="button" className="secondary" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
