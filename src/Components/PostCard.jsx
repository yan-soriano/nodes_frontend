import React, { useState, useEffect } from "react";
import { FaRegHeart, FaRegComment, FaShareAlt } from "react-icons/fa";
import { useSelector } from "react-redux";
import "../Styles/PostCard.css";

const PostCard = ({ post, onEdit, onDelete }) => {
  const currentUser = useSelector((state) => state.auth.user);

  const [isEditing, setIsEditing] = useState(false);
  const [updatedContent, setUpdatedContent] = useState(post.content);
  const [likesCount, setLikesCount] = useState(post.likesCount);
  const [newComment, setNewComment] = useState("");
  const [comments, setComments] = useState(post.comments || []); // Начальные комментарии из пропсов
  const [isCommenting, setIsCommenting] = useState(false); // Состояние для отображения поля ввода комментария

  useEffect(() => {
    if (!post.comments) {
      // Если комментарии не переданы через props, загружаем их с сервера
      fetch(`http://localhost:8080/api/posts/${post.postId}/comments`)
        .then((response) => response.json())
        .then((data) => setComments(data))
        .catch((error) => console.error("Ошибка при загрузке комментариев:", error));
    }
  }, [post.postId]);

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const handleUpdateContent = () => {
    if (currentUser) {
      console.log(`Передаем на редактирование: ID поста ${post.postId}, новый контент: ${updatedContent}`);
      onEdit(post.postId, updatedContent, currentUser.id);
    }
    setIsEditing(false);
  };

  const handleLike = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/posts/${post.postId}/like`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        setLikesCount(likesCount + 1);
      } else {
        console.error("Ошибка при обновлении лайков");
      }
    } catch (error) {
      console.error("Ошибка при обновлении лайков:", error);
    }
  };

  const handleAddComment = async () => {
    if (!newComment) return; // Не отправлять пустой комментарий

    try {
      const response = await fetch(`http://localhost:8080/api/posts/${post.postId}/comments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content: newComment,  // Отправляем только content, commentId будет генерироваться на сервере
          postId: post.postId,  // Привязываем комментарий к посту
          userId: currentUser.id,
        }),
      });

      if (response.ok) {
        const addedComment = await response.json();
        setComments((prevComments) => [...prevComments, addedComment]); // Обновляем комментарии
        setNewComment(""); // Очистить поле ввода
        setIsCommenting(false); // Скрыть поле ввода после отправки
      } else {
        console.error("Ошибка при добавлении комментария");
      }
    } catch (error) {
      console.error("Ошибка при добавлении комментария:", error);
    }
  };

  const isPostOwner = currentUser && post.authorName === currentUser.name;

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
        <span>{likesCount}</span>
        <FaRegComment className="comment-icon" onClick={() => setIsCommenting(!isCommenting)} />
        <FaShareAlt className="share-icon" />
      </div>

      {/* Форма добавления комментариев */}
      {isCommenting && (
        <div className="add-comment">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Напишите комментарий..."
          />
          <button onClick={handleAddComment}>Отправить</button>
        </div>
      )}

      {/* Отображение комментариев */}
      <div className="comments-section">
        {Array.isArray(comments) && comments.length > 0 ? (
          comments.map((comment) => (
            <div key={comment.commentId} className="comment">
              <div className="comment-author">{comment.authorName}</div>
              <div className="comment-content">{comment.content}</div>
              <div className="comment-date">{new Date(comment.createdAt).toLocaleDateString()}</div>
            </div>
          ))
        ) : (
          <p>Комментариев нет.</p>
        )}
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
