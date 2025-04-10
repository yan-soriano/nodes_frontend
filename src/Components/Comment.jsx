import React from "react";

const Comment = ({ comment, currentUser, handleEditComment, handleDeleteComment }) => {
  console.log(`Проверка данных комментария:`, comment);

  return (
    <div key={comment.commentId} className="comment">
      <div className="comment-author">
        {/* Имя пользователя */}
        {comment.authorName || currentUser.name}

        {/* Кнопки редактирования и удаления */}
        {comment.user.id === currentUser.id && (
          <div className="comment-actions">
            <button onClick={() => handleEditComment(comment.commentId, prompt("Edit comment:", comment.content))}>
              Редактировать
            </button>
            <button onClick={() => handleDeleteComment(comment.commentId)}>
              Удалить
            </button>
          </div>
        )}
      </div>
      <div className="comment-content">{comment.content}</div>
      <div className="comment-date">{new Date(comment.createdAt).toLocaleDateString()}</div>
    </div>
  );
};

export default Comment;
