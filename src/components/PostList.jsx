import { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { 
  collection, 
  query, 
  orderBy, 
  onSnapshot, 
  deleteDoc, 
  doc,
  updateDoc,
  arrayUnion,
  arrayRemove,
  where,
  getCountFromServer
} from 'firebase/firestore';

export default function PostList({ user, onSelectPost, onEditPost }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commentCounts, setCommentCounts] = useState({});

  useEffect(() => {
    const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(q, async (snapshot) => {
      const postsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        likes: doc.data().likes || [],
        dislikes: doc.data().dislikes || [],
        authorPhoto: doc.data().authorPhoto || null
      }));
      setPosts(postsData);
      setLoading(false);

      // Get comment counts for all posts
      const counts = {};
      for (const post of postsData) {
        const commentsQuery = query(
          collection(db, 'comments'),
          where('postId', '==', post.id)
        );
        const snapshot = await getCountFromServer(commentsQuery);
        counts[post.id] = snapshot.data().count;
      }
      setCommentCounts(counts);
    });

    return () => unsubscribe();
  }, []);

  const handleDelete = async (postId, e) => {
    e.stopPropagation();
    
    if (!window.confirm('Are you sure you want to delete this post?')) {
      return;
    }

    try {
      await deleteDoc(doc(db, 'posts', postId));
    } catch (err) {
      console.error('Error deleting post:', err);
    }
  };

  const handleLike = async (post, e) => {
    e.stopPropagation();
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

  const handleDislike = async (post, e) => {
    e.stopPropagation();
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

  const formatDate = (timestamp) => {
    if (!timestamp) return '';
    const date = timestamp.toDate();
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  if (loading) {
    return <div className="loading">Loading posts...</div>;
  }

  if (posts.length === 0) {
    return (
      <div className="empty-state">
        <h3>No posts yet</h3>
        <p>Be the first to share something!</p>
      </div>
    );
  }

  return (
    <div>
      {posts.map(post => {
        const hasLiked = post.likes?.includes(user?.uid);
        const hasDisliked = post.dislikes?.includes(user?.uid);
        const likeCount = post.likes?.length || 0;
        const dislikeCount = post.dislikes?.length || 0;
        const commentCount = commentCounts[post.id] || 0;

        return (
          <div 
            key={post.id} 
            className="post-card"
            onClick={() => onSelectPost(post)}
          >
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
            
            <h3 className="post-title">{post.title}</h3>
            <p className="post-content">
              {post.content.substring(0, 150)}
              {post.content.length > 150 && '...'}
            </p>

            <div className="post-engagement">
              <button 
                className={`engagement-btn ${hasLiked ? 'active-like' : ''}`}
                onClick={(e) => handleLike(post, e)}
                disabled={!user}
              >
                👍 {likeCount}
              </button>
              <button 
                className={`engagement-btn ${hasDisliked ? 'active-dislike' : ''}`}
                onClick={(e) => handleDislike(post, e)}
                disabled={!user}
              >
                👎 {dislikeCount}
              </button>
              <button 
                className="engagement-btn"
                onClick={() => onSelectPost(post)}
              >
                💬 {commentCount}
              </button>
            </div>

            {user && user.uid === post.authorId && (
              <div className="post-actions">
                <button 
                  className="action-btn edit-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEditPost(post);
                  }}
                >
                  ✏️ Edit
                </button>
                <button 
                  className="action-btn delete-btn"
                  onClick={(e) => handleDelete(post.id, e)}
                >
                  🗑️ Delete
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
