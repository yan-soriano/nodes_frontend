import React, { useEffect, useState } from "react";
import { MdDeleteOutline, MdOutlineEdit, MdOutlineSaveAlt, MdOutlineCancel } from "react-icons/md";
import '../Styles/Comments.css';

const Comment = ({ comment, currentUser, handleEditComment, handleDeleteComment }) => {
  const [authorName, setAuthorName] = useState("Загрузка...");
  const [avatarPath, setAvatarPath] = useState(null);
  const [isEditing, setIsEditing] = useState(false); // Стейт для редактирования
  const [updatedContent, setUpdatedContent] = useState(comment.content); // Стейт для нового текста комментария

  useEffect(() => {
    const userId = comment.user?.id || comment.userId;

    const fetchAuthorData = async () => {
      try {
        const response = await fetch(`http://localhost:8080/api/users/${userId}`);
        if (!response.ok) throw new Error("Ошибка при получении пользователя");

        const userData = await response.json();
        setAuthorName(userData.name);
        setAvatarPath(userData.avatarPath);
      } catch (error) {
        console.error("Ошибка при загрузке данных автора комментария:", error);
        setAuthorName("Неизвестный пользователь");
      }
    };

    if (userId) {
      fetchAuthorData();
    }
  }, [comment.user?.id, comment.userId]);

  const avatarUrl = avatarPath
    ? `http://localhost:8080${avatarPath}`
    : "https://abrakadabra.fun/uploads/posts/2021-12/1640528661_1-abrakadabra-fun-p-serii-chelovek-na-avu-1.png";

  const handleSaveEdit = () => {
    handleEditComment(comment.commentId, updatedContent); // Отправляем обновленный контент на сервер
    setIsEditing(false); // Закрываем режим редактирования
  };

  return (
    <div className="comment-cnt-section">
      <div className="author-container">
        <img src={avatarUrl} alt="avatar" />
        <div className="comment-author">
          {authorName}
        </div>
      </div>
      <div key={comment.commentId} className="comment">
        {isEditing ? (
          <div className="comment-edit">
            <textarea
              value={updatedContent}
              onChange={(e) => setUpdatedContent(e.target.value)} // Обновляем текст
              rows={4}
            />
            <button onClick={handleSaveEdit}><MdOutlineSaveAlt /></button>
            <button onClick={() => setIsEditing(false)}><MdOutlineCancel /></button>
          </div>
        ) : (
          <div className="comment-content">{comment.content}</div> // Когда не в режиме редактирования
        )}
        <div className="comment-date">
          {new Date(comment.createdAt).toLocaleDateString()}
        </div>
        {currentUser?.id === (comment.user?.id || comment.userId) && (
          <div className="comment-actions">
            <button className="comment-actions-btn" onClick={() => setIsEditing(true)}>
              <MdOutlineEdit size={16} />
            </button>
            <button className="comment-actions-btn" onClick={() => handleDeleteComment(comment.commentId)}>
              <MdDeleteOutline size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Comment;
