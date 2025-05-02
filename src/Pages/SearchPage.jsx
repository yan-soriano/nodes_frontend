import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import "../Styles/SearchPage.css";

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [recommendedUsers, setRecommendedUsers] = useState([]);
  const [foundUsers, setFoundUsers] = useState([]);
  const [foundPosts, setFoundPosts] = useState([]);
  const userId = useSelector((state) => state.auth.user?.id); // текущий пользователь

  useEffect(() => {
    fetch("http://localhost:8080/api/users")
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setRecommendedUsers(data);
        } else {
          console.error("Ожидался массив пользователей:", data);
        }
      })
      .catch(err => console.error("Ошибка загрузки пользователей", err));
  }, []);

  useEffect(() => {
    if (searchTerm.trim().length > 0) {
      // Поиск пользователей
      fetch(`http://localhost:8080/api/users/search?query=${searchTerm}`)
        .then(res => res.json())
        .then(data => {
          if (Array.isArray(data)) {
            setFoundUsers(data);
          } else {
            console.error("Ожидался массив найденных пользователей:", data);
          }
        })
        .catch(err => console.error("Ошибка поиска пользователей", err));

      // Поиск постов
      fetch(`http://localhost:8080/api/posts/search?query=${searchTerm}`)
        .then(res => res.json())
        .then(data => {
          if (Array.isArray(data)) {
            setFoundPosts(data);
          } else {
            console.error("Ожидался массив постов:", data);
          }
        })
        .catch(err => console.error("Ошибка поиска постов", err));
    } else {
      setFoundUsers([]);
      setFoundPosts([]);
    }
  }, [searchTerm]);

  const handleAddChat = async (user2Id) => {
    if (!userId || !user2Id || userId === user2Id) return;

    try {
      const response = await fetch("http://localhost:8080/api/conversations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user1Id: userId,
          user2Id: user2Id,
        }),
      });

      if (!response.ok) {
        throw new Error("Ошибка создания чата");
      }

      alert("Чат успешно создан!");
    } catch (error) {
      console.error("Ошибка при создании чата:", error);
      alert("Ошибка создания чата");
    }
  };

  const displayedUsers = Array.isArray(searchTerm ? foundUsers : recommendedUsers)
    ? (searchTerm ? foundUsers : recommendedUsers)
    : [];

  return (
    <div className="search-page">
      <div className="search-box">
        <h2>Поиск</h2>
        <input
          type="text"
          placeholder="Поиск"
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        {!searchTerm && <p className="section-title">Рекомендуемые аккаунты</p>}
        {searchTerm && (
          <p className="section-title">
            Результаты по: <strong>{searchTerm}</strong>
          </p>
        )}

        {displayedUsers.map((user) => (
          <div key={user.id} className="user-card">
            <img
              src={
                user.avatarPath
                  ? `http://localhost:8080${user.avatarPath}`
                  : "https://www.shutterstock.com/image-vector/default-avatar-profile-icon-social-600nw-1677509740.jpg"
              }
              alt="avatar"
              className="user-avatar"
            />

            <div className="user-info">
              <div className="username">{user.email}</div>
              <div className="name">{user.name}</div>
            </div>

            <button className="follow-btn">Подписаться</button>
            <button
              className="follow-btn"
              onClick={() => handleAddChat(user.id)}
            >
              Добавить чат
            </button>
          </div>
        ))}

        {searchTerm && foundPosts.length > 0 && (
          <>
            <p className="section-title">Посты</p>
            {foundPosts.map((post) => (
              <div key={post.postId} className="post-card">
                <div className="post-author">{post.authorName}</div>
                <div className="post-content">{post.content}</div>
                <div className="post-date">
                  {new Date(post.createdAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
