import React, { useState, useEffect } from 'react';
import "../Styles/ModeratorPage.css"

const PostList = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Загрузка данных с сервера
    fetch('http://localhost:8080/api/posts')  // Здесь замените на ваш URL API
      .then(response => {
        if (!response.ok) {
          throw new Error('Ошибка при загрузке данных');
        }
        return response.json();
      })
      .then(data => {
        setPosts(data);
        setLoading(false);
      })
      .catch(error => {
        setError(error);
        setLoading(false);
      });
  }, []);  // Зависимость пустая, чтобы запрос выполнялся только один раз при монтировании

  const handleDelete = (postId) => {
    if (window.confirm('Вы уверены, что хотите удалить этот пост?')) {
      fetch(`http://localhost:8080/api/posts/${postId}`, {
        method: 'DELETE',
      })
        .then(response => {
          if (!response.ok) {
            throw new Error('Ошибка при удалении поста');
          }
          setPosts(posts.filter(post => post.postId !== postId));  // Убираем удаленный пост из списка
        })
        .catch(error => {
          console.error('Ошибка при удалении:', error);
        });
    }
  };

  if (loading) return <div>Загрузка...</div>;
  if (error) return <div>Ошибка: {error.message}</div>;

  return (
    <div>
      <h1>Посты</h1>
      <ul>
        {posts.map(post => (
          <li key={post.post_id}>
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
};

export default PostList;
