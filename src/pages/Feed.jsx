import { useEffect, useState } from "react";
import Comments from "../components/Comments";

function CreatePost({ onPostCreated }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    const newPost = {
      id: Date.now(),
      title,
      content,
      author: "Kevin",
      createdAt: new Date().toISOString(),
    };
    const existing = JSON.parse(localStorage.getItem("posts") || "[]");
    const updated = [newPost, ...existing];
    localStorage.setItem("posts", JSON.stringify(updated));
    onPostCreated(newPost);
    setTitle("");
    setContent("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#fff", padding: "16px", borderRadius: "12px", marginBottom: "20px" }}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Post title..." required style={{ padding: "10px" }} />
      <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="What's happening in the community?" required style={{ padding: "10px" }} />
      <button type="submit" style={{ padding: "10px", background: "#2563eb", color: "white", border: "none", borderRadius: "8px" }}>Post</button>
    </form>
  );
}

function PostCard({ post }) {
  return (
    <div style={{ background: "#fff", padding: "16px", borderRadius: "12px", marginBottom: "12px", border: "1px solid #eee" }}>
      <h3>{post.title}</h3>
      <p>{post.content}</p>
      <small>By {post.author} • {new Date(post.createdAt).toLocaleString()}</small>
      <Comments postId={post.id} />
    </div>
  );
}

export default function Feed() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("posts") || "[]");
    setPosts(saved);
  }, []);

  return (
    <div>
      <h2>Community Feed</h2>
      <CreatePost onPostCreated={(p) => setPosts((prev) => [p, ...prev])} />
      {posts.length === 0 ? <p>No posts yet. Be the first!</p> : posts.map((post) => <PostCard key={post.id} post={post} />)}
    </div>
  );
}
