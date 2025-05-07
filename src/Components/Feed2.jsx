import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import PostCard from "./PostCard";
import "../Styles/Main.css";

const API = "http://localhost:8080";

export default function Feed2() {
  const currentUser = useSelector((state) => state.auth.user);  // Получаем текущего пользователя
  const [posts, setPosts] = useState([]);  // Состояние для хранения постов
  const [filteredPosts, setFilteredPosts] = useState([]);  // Состояние для фильтрованных постов
  const [error, setError] = useState(null);  // Состояние для ошибки
  const [loading, setLoading] = useState(true);  // Состояние загрузки

  /* ---------- загрузка постов ---------- */
  useEffect(() => {
    const fetchPosts = async () => {
        if (!currentUser) return;  // Если нет текущего пользователя, не делаем запрос
      
        try {
          const userId = currentUser.id;  // Получаем userId текущего пользователя
          console.log("Sending request with userId:", userId);  // Логируем перед запросом
      
          const response = await fetch(`${API}/api/posts?userId=${userId}`);  // Добавляем параметр userId в запрос
          if (!response.ok) throw new Error("Сервер вернул ошибку");
      
          const data = await response.json();
          console.log("Полученные данные:", data);  // Логируем полученные данные
      
          setPosts(data);
          setFilteredPosts(data.filter(post => post.authorId === currentUser.id));  // Фильтруем на клиенте
          setError(null);  // Очищаем ошибку
        } catch (err) {
          setError("Не удалось загрузить посты. Попробуйте позже.");
          console.error("Ошибка при загрузке постов:", err);
        } finally {
          setLoading(false);  // Убираем индикатор загрузки
        }
    };

    fetchPosts();  // Вызываем функцию загрузки постов
  }, [currentUser]);  // Перезагружаем посты, когда currentUser изменяется

  /* ---------- редактирование поста ---------- */
  const handleEditPost = async (postId, updatedContent, authorId) => {
    try {
      const response = await fetch(`${API}/api/posts/${postId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ authorId, content: updatedContent }),
      });

      if (response.ok) {
        setFilteredPosts((prev) =>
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

  /* ---------- удаление поста ---------- */
  const handleDeletePost = async (postId) => {
    try {
      const response = await fetch(`${API}/api/posts/${postId}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });

      if (response.ok) {
        setFilteredPosts((prev) => prev.filter((p) => p.postId !== postId));  // Удаляем пост из фильтрованных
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
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <PostCard
              key={post.postId}
              post={post}
              onEdit={handleEditPost}
              onDelete={handleDeletePost}
            />
          ))
        ) : (
          <div>Нет постов для отображения.</div>
        )}
      </div>

      <div className="fixed-scrollbar" />
    </div>
  );
}
