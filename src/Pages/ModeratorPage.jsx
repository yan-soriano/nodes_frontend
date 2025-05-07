import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../Styles/ModeratorPage.css";

export default function ModeratorPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Загрузка постов с использованием userId
  useEffect(() => {
    const userId = 42;  // Измените на актуальный userId
    fetch(`http://localhost:8080/api/posts?userId=${userId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Ошибка при загрузке данных");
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
  }, []);

  // Удаление поста
  const handleDelete = (postId) => {
    if (!window.confirm("Вы уверены, что хотите удалить этот пост?")) return;
    fetch(`http://localhost:8080/api/posts/${postId}`, { method: "DELETE" })
      .then((res) => {
        if (!res.ok) throw new Error("Ошибка при удалении поста");
        setPosts((prev) => prev.filter((p) => p.postId !== postId));
      })
      .catch((err) => {
        setError(err);
        console.error("Ошибка при удалении:", err);
      });
  };

  // Рендеринг
  if (loading) return <div>Загрузка...</div>;
  if (error) return <div>Ошибка: {error.message}</div>;

  return (
    <div>
      <h1>Посты</h1>

      {/* Две кнопки-ссылки */}
      <div className="button-container">
        <Link to="/main" className="button-link home-link">
          На главную
        </Link>

        <Link to="/bad-words" className="button-link">
          Управление запрещёнными словами
        </Link>
      </div>

      <ul>
        {posts.map((post) => (
          <li key={post.postId}>
            <h2>{post.title}</h2>
            <p>Содержимое: {post.content}</p>
            <small>Автор: {post.authorName}</small>
            <div>
              <button onClick={() => handleDelete(post.postId)}>Удалить</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
