import React from "react";
import { useEffect, useState } from "react";
import { MdDeleteOutline, MdOutlineEdit } from "react-icons/md";
import '../Styles/Comments.css'

const Comment = ({ comment, currentUser, handleEditComment, handleDeleteComment }) => {
  const [authorName, setAuthorName] = useState("Загрузка...");
  const [avatarPath, setAvatarPath] = useState(null);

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

  return (
    <div className="comment-cnt-section">
      <div className="author-container">
        <img src={avatarUrl} alt="avatar" />
        <div className="comment-author">
          {authorName}
        </div>
      </div>
      <div key={comment.commentId} className="comment">
        <div className="comment-content">{comment.content}</div>
        <div className="comment-date">
          {new Date(comment.createdAt).toLocaleDateString()}
        </div>
        {currentUser?.id === (comment.user?.id || comment.userId) && (
            <div className="comment-actions">
              <button className="comment-actions-btn"
                onClick={() =>
                  handleEditComment(
                    comment.commentId,
                    prompt("Edit comment:", comment.content)
                  )
                }
              >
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
