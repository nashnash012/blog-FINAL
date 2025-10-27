import { useState, useEffect } from 'react';
import { auth } from './firebase/config';
import { onAuthStateChanged } from 'firebase/auth';
import Navbar from './components/Navbar';
import Auth from './components/Auth';
import PostList from './components/PostList';
import PostForm from './components/PostForm';
import PostDetail from './components/PostDetail';
import UserProfile from './components/UserProfile';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);
  const [showProfile, setShowProfile] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleNewPost = () => {
    setShowForm(true);
    setEditingPost(null);
    setSelectedPost(null);
  };

  const handleEditPost = (post) => {
    setEditingPost(post);
    setShowForm(true);
    setSelectedPost(null);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingPost(null);
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingPost(null);
  };

  const handleSelectPost = (post) => {
    setSelectedPost(post);
    setShowForm(false);
  };

  const handleBackToList = () => {
    setSelectedPost(null);
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!user) {
    return <Auth />;
  }

  return (
    <div>
      <Navbar user={user} onNewPost={handleNewPost} onProfileClick={() => setShowProfile(true)} />
      
      <div className="container">
        {showForm && (
          <PostForm
            user={user}
            editingPost={editingPost}
            onCancel={handleCancelForm}
            onSuccess={handleFormSuccess}
          />
        )}

        {selectedPost ? (
          <PostDetail
            post={selectedPost}
            user={user}
            onBack={handleBackToList}
          />
        ) : (
          !showForm && (
            <PostList
              user={user}
              onSelectPost={handleSelectPost}
              onEditPost={handleEditPost}
            />
          )
        )}
      </div>

      {showProfile && (
        <UserProfile
          user={user}
          onClose={() => setShowProfile(false)}
        />
      )}
    </div>
  );
}

export default App;
