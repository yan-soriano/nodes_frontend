import React, { useEffect, useState } from "react";
import PostCard from "./PostCard"; // Импортируем компонент PostCard

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null); // Состояние для ошибок

  // Запрос на получение постов
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/posts");
        const data = await response.json();
        setPosts(data);
        console.log("✅ Посты загружены:", data);
      } catch (error) {
        setError("Не удалось загрузить посты. Попробуйте снова позже.");
        console.error("❌ Ошибка при загрузке постов:", error);
      }
    };

    fetchPosts();
  }, []);

  // Функция для редактирования поста
  const handleEditPost = async (postId, updatedContent, authorId) => {
    console.log(`Редактирование поста с ID: ${postId}, Новый контент: ${updatedContent}, Автор ID: ${authorId}`);

    try {
      const response = await fetch(`http://localhost:8080/api/posts/${postId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          authorId: authorId,  // Используем ID авторизованного пользователя из Redux
          content: updatedContent,
        }),
      });

      if (response.ok) {
        console.log("✅ Пост обновлен успешно");
        // Обновить пост в UI
        setPosts(posts.map(post => post.postId === postId ? { ...post, content: updatedContent } : post));
      } else {
        console.error("❌ Ошибка при обновлении поста");
      }
    } catch (error) {
      console.error("Ошибка при обновлении поста:", error);
    }
  };

  // Функция для удаления поста
  const handleDeletePost = async (postId) => {
    console.log(`Удаление поста с ID: ${postId}`);

    try {
      const response = await fetch(`http://localhost:8080/api/posts/${postId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        console.log("✅ Пост удален успешно");
        // Удалить пост из UI
        setPosts(posts.filter(post => post.postId !== postId));
      } else {
        console.error("❌ Ошибка при удалении поста");
      }
    } catch (error) {
      console.error("Ошибка при удалении поста:", error);
    }
  };

  return (
    <div className="feed-container">
      {/* Если есть ошибка, показываем сообщение */}
      {error && <div className="error-message">{error}</div>}

      {/* Контейнер для постов */}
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

      {/* Фиксированный скроллбар */}
      <div className="fixed-scrollbar"></div>
    </div>
  );
}
