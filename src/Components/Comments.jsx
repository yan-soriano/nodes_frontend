import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import Comment from "./Comment"; 
import "../Styles/Comments.css"; 
import {FaRegComment} from "react-icons/fa";
import { FaArrowUp } from "react-icons/fa";

const Comments = ({ postId }) => {
  const currentUser = useSelector((state) => state.auth.user); 
  const [newComment, setNewComment] = useState(""); 
  const [comments, setComments] = useState([]); 
  const [isCommenting, setIsCommenting] = useState(false); 

  
  useEffect(() => {
    const fetchComments = async () => {
      try {
        const response = await fetch(`http://localhost:8080/api/comments/post/${postId}`);
        if (response.ok) {
          const data = await response.json();
  
          
          const commentsWithUserId = data.map(comment => ({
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
      console.log(`Добавляем новый комментарий: ${newComment}`);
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
        console.log("Добавлен новый комментарий:", addedComment);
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
          content: updatedContent, 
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
        <button className="post-buttons" type="comment" onClick={() => setIsCommenting(!isCommenting)}><FaRegComment size={25} color="#fff"/></button>
      </div>

      {/* Форма добавления комментариев */}
      {isCommenting && (
        <div className="add-comment">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)} 
            placeholder="Напишите комментарий..."
          />
          <button type="add-comment-btn"onClick={handleAddComment}><FaArrowUp size={25} color="#fff" /></button>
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
