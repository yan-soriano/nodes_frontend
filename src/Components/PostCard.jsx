import React, { useState } from "react";
import { FaRegHeart, FaRegComment, FaShareAlt } from "react-icons/fa";
import { useSelector } from "react-redux";
import "../Styles/PostCard.css";

const PostCard = ({ post, onEdit, onDelete }) => {
  const currentUser = useSelector((state) => state.auth.user); // Получаем текущего пользователя из Redux

  // Логируем данные для отладки
  console.log("Текущий пользователь:", currentUser);
  console.log("Пост:", post);

  // Сравниваем имя текущего пользователя с автором поста
  const isPostOwner = currentUser && post.authorName === currentUser.name;

  // Состояние для редактирования контента
  const [isEditing, setIsEditing] = useState(false);
  const [updatedContent, setUpdatedContent] = useState(post.content);

  // Состояние для лайков
  const [likesCount, setLikesCount] = useState(post.likesCount);

  // Переключить режим редактирования
  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  // Обновить контент поста
  const handleUpdateContent = () => {
    if (currentUser) {
      console.log(`Передаем на редактирование: ID поста ${post.postId}, новый контент: ${updatedContent}`);
      onEdit(post.postId, updatedContent, currentUser.id); // Передаем ID пользователя и новый контент
    }
    setIsEditing(false);
  };

  // Обработчик лайков
  const handleLike = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/posts/${post.postId}/like`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json", // Убираем токен
        },
      });

      if (response.ok) {
        setLikesCount(likesCount + 1); // Увеличиваем количество лайков локально
      } else {
        console.error("Ошибка при обновлении лайков");
      }
    } catch (error) {
      console.error("Ошибка при обновлении лайков:", error);
    }
  };

  return (
    <div className="post-card">
      <div className="post-header">
        <img
          src={post.avatar || "https://abrakadabra.fun/uploads/posts/2021-12/1640528661_1-abrakadabra-fun-p-serii-chelovek-na-avu-1.png"}
          alt="avatar"
        />
        <div>
          <div className="post-author">{post.authorName || "Автор неизвестен"}</div>
          <div className="post-date">{new Date(post.createdAt).toLocaleDateString()}</div>
        </div>
      </div>

      {isEditing ? (
        <div className="post-content">
          <textarea
            value={updatedContent}
            onChange={(e) => setUpdatedContent(e.target.value)}
          />
          <button onClick={handleUpdateContent}>Сохранить</button>
          <button onClick={handleEditToggle}>Отменить</button>
        </div>
      ) : (
        <div className="post-content">{post.content}</div>
      )}

      <div className="post-actions">
        <FaRegHeart className="like-icon" onClick={handleLike} />
        <span>{likesCount}</span> {/* Показываем количество лайков */}
        <FaRegComment className="comment-icon" />
        <FaShareAlt className="share-icon" />
      </div>

      {/* Отображаем кнопки редактирования и удаления только если currentUser существует и текущий пользователь является автором поста */}
      {isPostOwner && !isEditing && (
        <div className="post-actions-buttons">
          <button className="edit-btn" onClick={handleEditToggle}>Редактировать</button>
          <button className="delete-btn" onClick={() => onDelete(post.postId)}>Удалить</button>
        </div>
      )}
    </div>
  );
};

export default PostCard;
