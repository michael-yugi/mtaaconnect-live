import { useState } from "react";
import "../styles/CreatePost.css";

export default function CreatePost({ onPostCreated }) {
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
    <form className="create-post" onSubmit={handleSubmit}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Post title..." required />
      <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="What's happening in the community?" required />
      <button type="submit">Post</button>
    </form>
  );
}