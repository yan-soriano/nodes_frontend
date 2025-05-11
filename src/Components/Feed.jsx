import React, { useEffect, useState, useCallback } from "react";
import { useSelector } from "react-redux";
import PostCard from "./PostCard";
import "../Styles/Main.css";

const API = "http://localhost:8080";

export default function Feed() {
  const currentUser = useSelector((state) => state.auth.user);
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  // Вынесли fetchPosts в отдельную функцию
  const fetchPosts = useCallback(async () => {
    if (!currentUser) return;
    setLoading(true);
    try {
      const response = await fetch(
        `${API}/api/posts?userId=${currentUser.id}`
      );
      if (!response.ok) throw new Error("Сервер вернул ошибку");
      let data = await response.json();
      data.sort(
        (a, b) => new Date(b.publishedAt) - new Date(a.publishedAt)
      );
      setPosts(data);
      setError(null);
    } catch (err) {
      setError("Не удалось загрузить посты. Попробуйте позже.");
      console.error("Ошибка при загрузке постов:", err);
    } finally {
      setLoading(false);
    }
  }, [currentUser]);

  // Монтируем: загружаем посты и подписываемся на событие
  useEffect(() => {
    fetchPosts();

    const handleNewPost = () => {
      fetchPosts();
    };

    window.addEventListener("postCreated", handleNewPost);
    return () => {
      window.removeEventListener("postCreated", handleNewPost);
    };
  }, [fetchPosts]);

  /* ---------- редактирование ---------- */
  const handleEditPost = async (postId, updatedContent, authorId) => {
    try {
      const response = await fetch(`${API}/api/posts/${postId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ authorId, content: updatedContent }),
      });

      if (response.ok) {
        setPosts((prev) =>
          prev.map((p) =>
            p.postId === postId ? { ...p, content: updatedContent } : p
          )
        );
      } else {
        console.error("Ошибка при обновлении поста");
      }
    } catch (err) {
      console.error("Ошибка сети при обновлении поста:", err);
    }
  };

  /* ---------- удаление ---------- */
  const handleDeletePost = async (postId) => {
    try {
      const response = await fetch(`${API}/api/posts/${postId}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });

      if (response.ok) {
        setPosts((prev) => prev.filter((p) => p.postId !== postId));
      } else {
        console.error("Ошибка при удалении поста");
      }
    } catch (err) {
      console.error("Ошибка сети при удалении поста:", err);
    }
  };

  /* ---------- UI ---------- */
  if (loading) return <div className="feed-container">Загрузка…</div>;

  return (
    <div className="feed-container">
      {error && <div className="error-message">{error}</div>}

      <div className="posts-container">
        {posts.map((post) => (
          <PostCard
            key={post.postId}
            post={post}
            onEdit={handleEditPost}
            onDelete={handleDeletePost}
          />
        ))}
      </div>

      <div className="fixed-scrollbar" />
    </div>
  );
}
