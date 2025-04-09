// src/Components/Feed.js
import React, { useEffect, useState } from "react";
import PostCard from "./PostCard"; // Импортируем компонент PostCard

export default function Feed() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/posts");
        const data = await response.json();
        setPosts(data);
        console.log("✅ Посты загружены:", data);
      } catch (error) {
        console.error("❌ Ошибка при загрузке постов:", error);
      }
    };

    fetchPosts();
  }, []);

  return (
    <div className="feed-container">
      {/* Контейнер для постов */}
      <div className="posts-container">
        {posts.map((post) => (
          <PostCard key={post.post_id} post={post} />
        ))}
      </div>

      {/* Фиксированный скроллбар */}
      <div className="fixed-scrollbar"></div>
    </div>
  );
}
