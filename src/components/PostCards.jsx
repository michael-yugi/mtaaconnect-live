import "../styles/PostCard.css";

export default function PostCard({ post }) {
  return (
    <div className="post-card">
      <h3>{post.title}</h3>
      <p>{post.content}</p>
      <small>By {post.author} • {new Date(post.createdAt).toLocaleString()}</small>
    </div>
  );
}