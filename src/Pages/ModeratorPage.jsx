import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import "../Styles/ModeratorPage.css";

export default function ModeratorPage() {
  const user = useSelector((state) => state.auth.user);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user?.id) {
      setLoading(false);
      setError(new Error("No user session"));
      return;
    }

    setLoading(true);
    fetch(`http://localhost:8080/api/posts?userId=${user.id}`, {
      credentials: "include",
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch posts");
        return res.json();
      })
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err);
        setLoading(false);
      });
  }, [user?.id]);

  const handleDelete = (postId) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    fetch(`http://localhost:8080/api/posts/${postId}`, {
      method: "DELETE",
      credentials: "include",
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to delete post");
        setPosts((prev) => prev.filter((p) => p.postId !== postId));
      })
      .catch((err) => {
        setError(err);
        console.error("Failed to delete post:", err);
      });
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      <h1>Moderation</h1>

      <div className="button-container">
        <Link to="/main" className="button-link home-link">
          Back to main
        </Link>

        <Link to="/bad-words" className="button-link">
          Manage banned words
        </Link>
      </div>

      <ul>
        {posts.map((post) => (
          <li key={post.postId}>
            <h2>{post.title}</h2>
            <p>Content: {post.content}</p>
            <small>Author: {post.authorName}</small>
            <div>
              <button onClick={() => handleDelete(post.postId)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
