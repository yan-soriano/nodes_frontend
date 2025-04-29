import React, { useEffect, useState } from "react";

const Comment = ({ comment, currentUser, handleEditComment, handleDeleteComment }) => {
  const [authorName, setAuthorName] = useState("Загрузка...");

  useEffect(() => {
    
    const userId = comment.user?.id || comment.userId;

    const fetchAuthorName = async () => {
      try {
        const response = await fetch(`http://localhost:8080/api/users/${userId}`);
        if (!response.ok) throw new Error("Ошибка при получении имени пользователя");
        const userData = await response.json();
        setAuthorName(userData.name);
      } catch (error) {
        console.error("Ошибка при загрузке имени автора комментария:", error);
        setAuthorName("Неизвестный пользователь");
      }
    };

    if (userId) {
      fetchAuthorName();
    }
  }, [comment.user?.id, comment.userId]);

  return (
    <div className="comment-cnt-section">
      <div className="author-container">
          <img
              src={"https://abrakadabra.fun/uploads/posts/2021-12/1640528661_1-abrakadabra-fun-p-serii-chelovek-na-avu-1.png"}
              alt="avatar"
          />
          <div className="comment-author">
              
              {authorName}

              {/* Кнопки редактирования и удаления */}
              {currentUser?.id === (comment.user?.id || comment.userId) && (
                <div className="comment-actions">
                  <button
                    onClick={() =>
                      handleEditComment(
                        comment.commentId,
                        prompt("Edit comment:", comment.content)
                      )
                    }
                  >
                    Редактировать
                  </button>
                  <button onClick={() => handleDeleteComment(comment.commentId)}>
                    Удалить
                  </button>
                </div>
              )}
            </div>
        </div>
      <div key={comment.commentId} className="comment">
        <div className="comment-content">{comment.content}</div>
        <div className="comment-date">
          {new Date(comment.createdAt).toLocaleDateString()}
        </div>
      </div>
    </div>
  );
};

export default Comment;
