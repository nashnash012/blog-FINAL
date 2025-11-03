import { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { 
  collection, 
  addDoc, 
  query, 
  where, 
  onSnapshot,
  serverTimestamp,
  doc,
  updateDoc,
  arrayUnion,
  arrayRemove,
  deleteDoc
} from 'firebase/firestore';

export default function CommentSection({ postId, user }) {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const q = query(
      collection(db, 'comments'),
      where('postId', '==', postId)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const commentsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        likes: doc.data().likes || [],
        dislikes: doc.data().dislikes || []
      }));
      
      // Sort by createdAt on client side to avoid composite index
      commentsData.sort((a, b) => {
        if (!a.createdAt || !b.createdAt) return 0;
        return a.createdAt.seconds - b.createdAt.seconds;
      });
      
      setComments(commentsData);
    });

    return () => unsubscribe();
  }, [postId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!newComment.trim()) {
      setError('Please enter a comment');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      await addDoc(collection(db, 'comments'), {
        postId,
        text: newComment.trim(),
        authorName: user.displayName || user.email,
        authorId: user.uid,
        authorPhoto: user.photoURL || null,
        createdAt: serverTimestamp(),
        likes: [],
        dislikes: []
      });
      
      setNewComment('');
    } catch (err) {
      console.error('Error adding comment:', err);
      setError('Failed to post comment. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLikeComment = async (comment, e) => {
    e.stopPropagation();
    if (!user) return;

    const commentRef = doc(db, 'comments', comment.id);
    const hasLiked = comment.likes?.includes(user.uid);
    const hasDisliked = comment.dislikes?.includes(user.uid);

    try {
      if (hasLiked) {
        await updateDoc(commentRef, {
          likes: arrayRemove(user.uid)
        });
      } else {
        await updateDoc(commentRef, {
          likes: arrayUnion(user.uid),
          ...(hasDisliked && { dislikes: arrayRemove(user.uid) })
        });
      }
    } catch (err) {
      console.error('Error updating like:', err);
    }
  };

  const handleDislikeComment = async (comment, e) => {
    e.stopPropagation();
    if (!user) return;

    const commentRef = doc(db, 'comments', comment.id);
    const hasLiked = comment.likes?.includes(user.uid);
    const hasDisliked = comment.dislikes?.includes(user.uid);

    try {
      if (hasDisliked) {
        await updateDoc(commentRef, {
          dislikes: arrayRemove(user.uid)
        });
      } else {
        await updateDoc(commentRef, {
          dislikes: arrayUnion(user.uid),
          ...(hasLiked && { likes: arrayRemove(user.uid) })
        });
      }
    } catch (err) {
      console.error('Error updating dislike:', err);
    }
  };

  const handleDeleteComment = async (commentId, e) => {
    e.stopPropagation();
    
    if (!window.confirm('Are you sure you want to delete this comment?')) {
      return;
    }

    try {
      await deleteDoc(doc(db, 'comments', commentId));
    } catch (err) {
      console.error('Error deleting comment:', err);
      setError('Failed to delete comment. Please try again.');
    }
  };

  return (
    <div className="comment-section">
      <h3>Comments ({comments.length})</h3>

      {comments.length === 0 && !user && (
        <p className="empty-comment-message">No comments yet. Sign in to be the first!</p>
      )}

      {comments.length === 0 && user && (
        <p className="empty-comment-message">No comments yet. Be the first to comment!</p>
      )}

      {comments.map(comment => {
        const hasLiked = comment.likes?.includes(user?.uid);
        const hasDisliked = comment.dislikes?.includes(user?.uid);
        const likeCount = comment.likes?.length || 0;
        const dislikeCount = comment.dislikes?.length || 0;

        return (
          <div key={comment.id} className="comment">
            <div className="comment-header">
              <img 
                src={comment.authorPhoto || `https://ui-avatars.com/api/?name=${encodeURIComponent(comment.authorName)}&background=1877f2&color=fff&size=80`}
                alt={comment.authorName}
                className="comment-avatar"
              />
              <div className="comment-content-wrapper">
                <div className="comment-bubble">
                  <div className="comment-author">{comment.authorName}</div>
                  <div className="comment-text">{comment.text}</div>
                </div>
                <div className="comment-engagement">
                  <button 
                    className={`engagement-btn small ${hasLiked ? 'active-like' : ''}`}
                    onClick={(e) => handleLikeComment(comment, e)}
                    disabled={!user}
                  >
                    👍 {likeCount}
                  </button>
                  <button 
                    className={`engagement-btn small ${hasDisliked ? 'active-dislike' : ''}`}
                    onClick={(e) => handleDislikeComment(comment, e)}
                    disabled={!user}
                  >
                    👎 {dislikeCount}
                  </button>
                  {user && user.uid === comment.authorId && (
                    <button 
                      className="engagement-btn small delete-btn"
                      onClick={(e) => handleDeleteComment(comment.id, e)}
                    >
                      🗑️ Delete
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {user && (
        <form className="comment-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Write a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            disabled={submitting}
          />
          <button type="submit" disabled={submitting}>
            {submitting ? 'Posting...' : 'Post'}
          </button>
        </form>
      )}

      {error && <p className="error" style={{ marginTop: '8px' }}>{error}</p>}

      {!user && (
        <p className="auth-required-message">Sign in to leave a comment</p>
      )}
    </div>
  );
}
