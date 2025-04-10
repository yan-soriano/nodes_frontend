import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import Comment from "./Comment"; // Импортируем новый компонент для комментариев
import "../Styles/Comments.css"; // Импортируем CSS файл для комментариев

const Comments = ({ postId }) => {
  const currentUser = useSelector((state) => state.auth.user); // Получаем данные о текущем пользователе из Redux
  const [newComment, setNewComment] = useState(""); // Состояние для нового комментария
  const [comments, setComments] = useState([]); // Состояние для списка комментариев
  const [isCommenting, setIsCommenting] = useState(false); // Состояние для отображения формы комментариев

  // Загружаем комментарии при монтировании компонента
  useEffect(() => {
    const fetchComments = async () => {
      try {
        const response = await fetch(`http://localhost:8080/api/comments/post/${postId}`);
        if (response.ok) {
          const data = await response.json();
  
          // Добавляем currentUser.id в каждый комментарий как user_id
          const commentsWithUserId = data.map(comment => ({
            ...comment,
            currentUserId: currentUser.id, // Используем currentUser.id
          }));
  
          setComments(commentsWithUserId); // Обновляем состояние
        } else {
          console.error("Ошибка при загрузке комментариев:", response.statusText);
        }
      } catch (error) {
        console.error("Ошибка при загрузке комментариев:", error);
      }
    };
  
    fetchComments();
  }, [postId, currentUser.id]);
   // Зависимости: postId и currentUser.id

  // Функция для отправки нового комментария
  const handleAddComment = async () => {
    if (!newComment.trim()) return; // Проверка на пустой комментарий

    try {
      console.log(`Добавляем новый комментарий: ${newComment}`);
      const response = await fetch(`http://localhost:8080/api/comments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content: newComment, // Текст комментария
          postId, // Идентификатор поста
          userId: currentUser.id, // Идентификатор пользователя (из Redux)
        }),
      });

      if (response.ok) {
        const addedComment = await response.json(); // Получаем добавленный комментарий
        console.log("Добавлен новый комментарий:", addedComment);
        setComments((prevComments) => [
          ...prevComments,
          { ...addedComment, currentUserId: currentUser.id }, // Добавляем currentUserId
        ]);
        setNewComment(""); // Очищаем поле ввода
        setIsCommenting(false); // Скрываем форму комментариев
      } else {
        console.error("Ошибка при добавлении комментария:", response.statusText);
      }
    } catch (error) {
      console.error("Ошибка при добавлении комментария:", error);
    }
  };

  // Функция для редактирования комментария
  const handleEditComment = async (commentId, updatedContent) => {
    console.log(`Редактируем комментарий ID: ${commentId}, новый контент: ${updatedContent}`);
    try {
      const response = await fetch(`http://localhost:8080/api/comments/${commentId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content: updatedContent, // Обновленный текст комментария
        }),
      });

      if (response.ok) {
        const updatedComment = await response.json();
        console.log("Комментарий обновлен:", updatedComment);
        setComments((prevComments) =>
          prevComments.map((comment) =>
            comment.commentId === commentId ? updatedComment : comment
          )
        );
      } else {
        console.error("Ошибка при редактировании комментария:", response.statusText);
      }
    } catch (error) {
      console.error("Ошибка при редактировании комментария:", error);
    }
  };

  // Функция для удаления комментария
  const handleDeleteComment = async (commentId) => {
    console.log(`Удаляем комментарий ID: ${commentId}`);
    try {
      const response = await fetch(`http://localhost:8080/api/comments/${commentId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setComments((prevComments) =>
          prevComments.filter((comment) => comment.commentId !== commentId)
        );
        console.log(`Комментарий с ID: ${commentId} удален`);
      } else {
        console.error("Ошибка при удалении комментария:", response.statusText);
      }
    } catch (error) {
      console.error("Ошибка при удалении комментария:", error);
    }
  };

  return (
    <div className="comments-section">
      <div className="post-actions">
        <button onClick={() => setIsCommenting(!isCommenting)}>Добавить комментарий</button>
      </div>

      {/* Форма добавления комментариев */}
      {isCommenting && (
        <div className="add-comment">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)} // Обновление текста комментария
            placeholder="Напишите комментарий..."
          />
          <button onClick={handleAddComment}>Отправить</button>
        </div>
      )}

      {/* Отображение комментариев с использованием компонента Comment */}
      {comments.length > 0 ? (
        comments.map((comment) => (
          <Comment
            key={comment.commentId}
            comment={comment}
            currentUser={currentUser}
            handleEditComment={handleEditComment}
            handleDeleteComment={handleDeleteComment}
          />
        ))
      ) : (
        <p>Комментариев нет.</p>
      )}
    </div>
  );
};

export default Comments;
