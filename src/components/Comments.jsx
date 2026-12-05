import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { commentApi } from '../services/api';

export default function Comments({ postId }) {
  const { user } = useAuth();
  const [comments, setComments] = useState([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await commentApi.getComments(postId);
        setComments(data.comments || data || []);
      } catch {
        // Fallback: backend not live yet - demo still works
        const saved = JSON.parse(localStorage.getItem(`comments-${postId}`) || '[]');
        setComments(saved);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [postId]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    const newComment = {
      _id: Date.now().toString(),
      postId,
      authorName: user?.fullName || user?.email || 'Community Member',
      text: text.trim(),
      createdAt: new Date().toISOString(),
    };
    try {
      const saved = await commentApi.createComment(postId, text.trim());
      setComments((prev) => [...prev, saved.comment || saved || newComment]);
    } catch {
      const updated = [...comments, newComment];
      setComments(updated);
      localStorage.setItem(`comments-${postId}`, JSON.stringify(updated));
    }
    setText('');
  }

  if (loading) return <p>Loading comments...</p>;

  return (
    <div className="comments-section">
      <h4>Comments ({comments.length})</h4>
      {comments.length === 0 && <p>No comments yet — be the first!</p>}
      {comments.map((c) => (
        <div key={c._id || c.id} className="comment">
          <strong>{c.authorName || c.author || 'Member'}</strong>
          <p>{c.text || c.content}</p>
          <small>{c.createdAt ? new Date(c.createdAt).toLocaleString() : ''}</small>
        </div>
      ))}
      <form onSubmit={handleSubmit} className="comment-form">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a comment..."
          rows="2"
        />
        <button type="submit" className="primary-btn">Post Comment</button>
      </form>
    </div>
  );
}