import { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { 
  doc, 
  updateDoc, 
  arrayUnion, 
  arrayRemove,
  onSnapshot,
  deleteDoc
} from 'firebase/firestore';
import CommentSection from './CommentSection';

export default function PostDetail({ post: initialPost, user, onBack }) {
  const [post, setPost] = useState(initialPost);

  useEffect(() => {
    const postRef = doc(db, 'posts', initialPost.id);
    const unsubscribe = onSnapshot(postRef, (doc) => {
      if (doc.exists()) {
        setPost({
          id: doc.id,
          ...doc.data(),
          likes: doc.data().likes || [],
          dislikes: doc.data().dislikes || []
        });
      }
    });

    return () => unsubscribe();
  }, [initialPost.id]);

  const handleLike = async () => {
    if (!user) return;

    const postRef = doc(db, 'posts', post.id);
    const hasLiked = post.likes?.includes(user.uid);
    const hasDisliked = post.dislikes?.includes(user.uid);

    try {
      if (hasLiked) {
        await updateDoc(postRef, {
          likes: arrayRemove(user.uid)
        });
      } else {
        await updateDoc(postRef, {
          likes: arrayUnion(user.uid),
          ...(hasDisliked && { dislikes: arrayRemove(user.uid) })
        });
      }
    } catch (err) {
      console.error('Error updating like:', err);
    }
  };

  const handleDislike = async () => {
    if (!user) return;

    const postRef = doc(db, 'posts', post.id);
    const hasLiked = post.likes?.includes(user.uid);
    const hasDisliked = post.dislikes?.includes(user.uid);

    try {
      if (hasDisliked) {
        await updateDoc(postRef, {
          dislikes: arrayRemove(user.uid)
        });
      } else {
        await updateDoc(postRef, {
          dislikes: arrayUnion(user.uid),
          ...(hasLiked && { likes: arrayRemove(user.uid) })
        });
      }
    } catch (err) {
      console.error('Error updating dislike:', err);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post? This action cannot be undone.')) {
      return;
    }

    try {
      await deleteDoc(doc(db, 'posts', post.id));
      onBack(); // Go back to post list after deletion
    } catch (err) {
      console.error('Error deleting post:', err);
      alert('Failed to delete post. Please try again.');
    }
  };
  const formatDate = (timestamp) => {
    if (!timestamp) return '';
    const date = timestamp.toDate();
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const hasLiked = post.likes?.includes(user?.uid);
  const hasDisliked = post.dislikes?.includes(user?.uid);
  const likeCount = post.likes?.length || 0;
  const dislikeCount = post.dislikes?.length || 0;

  return (
    <div>
      <button className="secondary" onClick={onBack}>
        ← Back to Posts
      </button>

      <div className="post-card" style={{ marginTop: '16px', cursor: 'default' }}>
        <div className="post-header">
          <div className="post-author-info">
            <img 
              src={post.authorPhoto || `https://ui-avatars.com/api/?name=${encodeURIComponent(post.authorName)}&background=1877f2&color=fff&size=80`}
              alt={post.authorName}
              className="post-avatar"
            />
            <div>
              <div className="post-author">{post.authorName}</div>
              <div className="post-date">{formatDate(post.createdAt)}</div>
            </div>
          </div>
        </div>
        
        <h2 className="post-title">{post.title}</h2>
        <div className="post-content" style={{ whiteSpace: 'pre-wrap' }}>
          {post.content}
        </div>

        <div className="post-engagement">
          <button 
            className={`engagement-btn ${hasLiked ? 'active-like' : ''}`}
            onClick={handleLike}
            disabled={!user}
          >
            👍 {likeCount}
          </button>
          <button 
            className={`engagement-btn ${hasDisliked ? 'active-dislike' : ''}`}
            onClick={handleDislike}
            disabled={!user}
          >
            👎 {dislikeCount}
          </button>
        </div>

        {user && user.uid === post.authorId && (
          <div className="post-actions" style={{ marginTop: '12px' }}>
            <button 
              className="action-btn delete-btn"
              onClick={handleDelete}
            >
              🗑️ Delete Post
            </button>
          </div>
        )}
      </div>

      <CommentSection postId={post.id} user={user} />
    </div>
  );
}
