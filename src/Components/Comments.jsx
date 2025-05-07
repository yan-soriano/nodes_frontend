import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom";
import { useSelector } from "react-redux";
import Comment from "./Comment";
import { FaRegComment } from "react-icons/fa";
import { FaArrowUp } from "react-icons/fa";
import { toast } from "react-toastify";
import "../Styles/Comments.css";

const Comments = ({ postId }) => {
  const currentUser = useSelector((state) => state.auth.user);
  const [newComment, setNewComment] = useState("");
  const [comments, setComments] = useState([]);
  const [isCommenting, setIsCommenting] = useState(false); // Показывать/скрывать поле для нового комментария
  const [showComments, setShowComments] = useState(false); // Показывать/скрывать все комментарии

  const [commentToDelete, setCommentToDelete] = useState(null);

  // Загружаем комментарии
  useEffect(() => {
    const fetchComments = async () => {
      try {
        const response = await fetch(`http://localhost:8080/api/comments/post/${postId}`);
        if (response.ok) {
          const data = await response.json();
          const commentsWithUserId = data.map((comment) => ({
            ...comment,
            currentUserId: currentUser.id,
          }));
          setComments(commentsWithUserId);
        } else {
          console.error("Ошибка при загрузке комментариев:", response.statusText);
        }
      } catch (error) {
        console.error("Ошибка при загрузке комментариев:", error);
      }
    };

    fetchComments();
  }, [postId, currentUser.id]);

  const handleAddComment = async () => {
    if (!newComment.trim()) return;

    try {
      const response = await fetch(`http://localhost:8080/api/comments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content: newComment,
          postId,
          userId: currentUser.id,
        }),
      });

      if (response.ok) {
        const addedComment = await response.json();
        setComments((prevComments) => [
          ...prevComments,
          { ...addedComment, currentUserId: currentUser.id },
        ]);
        setNewComment("");
        setIsCommenting(false);
      } else {
        console.error("Ошибка при добавлении комментария:", response.statusText);
      }
    } catch (error) {
      console.error("Ошибка при добавлении комментария:", error);
    }
  };

  const handleEditComment = async (commentId, updatedContent) => {
    try {
      const response = await fetch(`http://localhost:8080/api/comments/${commentId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ content: updatedContent }),
      });

      if (response.ok) {
        const updatedComment = await response.json();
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

  const confirmDeleteComment = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/comments/${commentToDelete}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setComments((prevComments) =>
          prevComments.filter((comment) => comment.commentId !== commentToDelete)
        );
        toast.success("Комментарий успешно удален");
      } else {
        toast.error("Ошибка при удалении комментария");
      }
    } catch (error) {
      toast.error("Не удалось удалить комментарий");
    } finally {
      setCommentToDelete(null);
    }
  };

  // Функция для переключения видимости комментариев и поля ввода
  const handleToggleComments = () => {
    setShowComments(!showComments);
    setIsCommenting(!isCommenting);  // Показываем поле для нового комментария вместе с комментариями
  };

  return (
    <div className="comments-section">
      <div className="post-actions">
        <button className="post-buttons" type="comment" onClick={handleToggleComments}>
          <FaRegComment size={25} color="#fff" />
        </button>
      </div>

      {showComments && comments.length > 0 && (
        <div className="comments-list">
          {comments.map((comment) => (
            <Comment
              key={comment.commentId}
              comment={comment}
              currentUser={currentUser}
              handleEditComment={handleEditComment}
              handleDeleteComment={() => setCommentToDelete(comment.commentId)} // [Изменено]
            />
          ))}
        </div>
      )}

      {isCommenting && (
        <div className="add-comment">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Напишите комментарий..."
          />
          <button type="add-comment-btn" onClick={handleAddComment}>
            <FaArrowUp size={25} color="#fff" />
          </button>
        </div>
      )}

      {commentToDelete &&
        ReactDOM.createPortal(
          <div className="comment-modal-overlay">
            <div className="comment-modal-content">
              <p className="comment-modal-text">
                Вы уверены, что <br /> хотите удалить этот комментарий?
              </p>
              <div className="comment-modal-buttons">
                <button onClick={confirmDeleteComment}>Да</button>
                <button onClick={() => setCommentToDelete(null)}>Нет</button>
              </div>
            </div>
          </div>,
          document.getElementById("modal-root")
        )}
    </div>
  );
};

export default Comments;
