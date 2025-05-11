import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import "../Styles/SearchPage.css";

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [recommendedUsers, setRecommendedUsers] = useState([]);
  const [foundUsers, setFoundUsers]   = useState([]);
  const [foundPosts, setFoundPosts]   = useState([]);
  const [existingChats, setExistingChats] = useState({});   // { otherUserId: true }
  const userId = useSelector((s) => s.auth.user?.id);       // текущий пользователь

  /* ---------- 1. рекомендации ---------- */
  useEffect(() => {
    fetch("http://localhost:8080/api/users")
      .then(r => r.json())
      .then(arr => Array.isArray(arr) ? setRecommendedUsers(arr)
                                      : console.error("users[] expected", arr))
      .catch(e => console.error("Ошибка загрузки пользователей", e));
  }, []);

  /* ---------- 2. все беседы пользователя ---------- */
  useEffect(() => {
    if (!userId) return;
    fetch(`http://localhost:8080/api/conversations/user/${userId}`)
      .then(r => {
        if (!r.ok) throw new Error("conversations fetch failed");
        return r.json();
      })
      .then(convos => {
        // convos: [{user1:{id:…}, user2:{id:…}, …}]  или user1Id/user2Id
        const map = {};
        convos.forEach(c => {
          const u1 = c.user1?.id ?? c.user1Id;
          const u2 = c.user2?.id ?? c.user2Id;
          const other = u1 === userId ? u2 : u1;
          if (other != null) map[other] = true;
        });
        setExistingChats(map);
      })
      .catch(e => console.error("Ошибка загрузки бесед", e));
  }, [userId]);

  /* ---------- 3. поиск ---------- */
  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFoundUsers([]);
      setFoundPosts([]);
      return;
    }
    const q = encodeURIComponent(searchTerm);

    fetch(`http://localhost:8080/api/users/search?query=${q}`)
      .then(r => r.json())
      .then(arr => Array.isArray(arr) ? setFoundUsers(arr)
                                      : console.error("users[] expected", arr))
      .catch(e => console.error("Ошибка поиска пользователей", e));

    fetch(`http://localhost:8080/api/posts/search?query=${q}`)
      .then(r => r.json())
      .then(arr => Array.isArray(arr) ? setFoundPosts(arr)
                                      : console.error("posts[] expected", arr))
      .catch(e => console.error("Ошибка поиска постов", e));
  }, [searchTerm]);

  /* ---------- 4. создать чат ---------- */
  const handleAddChat = async (otherId) => {
    if (!userId || otherId === userId) return;
    try {
      const res = await fetch("http://localhost:8080/api/conversations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user1Id: userId, user2Id: otherId }),
      });
      if (!res.ok) throw new Error();
      setExistingChats(prev => ({ ...prev, [otherId]: true }));
      alert("Чат успешно создан!");
    } catch {
      alert("Не удалось создать чат");
    }
  };

  const displayedUsers = searchTerm ? foundUsers : recommendedUsers;

  /* ---------- 5. UI ---------- */
  return (
    <div className="search-page">
      <div className="search-box">
        <h2>Поиск</h2>
        <input
          className="search-input"
          placeholder="Поиск"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />

        {searchTerm
          ? <p className="section-title">Результаты по: <strong>{searchTerm}</strong></p>
          : <p className="section-title">Рекомендуемые аккаунты</p>
        }

        {displayedUsers.map(u => (
          <div key={u.id} className="user-card">
            <img
              className="user-avatar"
              alt="avatar"
              src={
                u.avatarPath
                  ? `http://localhost:8080${u.avatarPath}`
                  : "https://www.shutterstock.com/image-vector/default-avatar-profile-icon-social-600nw-1677509740.jpg"
              }
            />
            <div className="user-info">
              <div className="username">{u.email}</div>
              <div className="name">{u.name}</div>
            </div>

            {u.id !== userId && (
              existingChats[u.id]
                ? <button className="follow-btn" disabled>Чат есть</button>
                : <button className="follow-btn" onClick={() => handleAddChat(u.id)}>Добавить чат</button>
            )}
          </div>
        ))}

        {searchTerm && foundPosts.length > 0 && (
          <>
            <p className="section-title">Посты</p>
            {foundPosts.map(p => (
              <div key={p.postId} className="post-card">
                <div className="post-author">{p.authorName}</div>
                <div className="post-content">{p.content}</div>
                <div className="post-date">{new Date(p.createdAt).toLocaleDateString()}</div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
