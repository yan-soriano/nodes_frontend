import React, { useState, useEffect } from "react";
import { FaRegHeart } from "react-icons/fa";
import { useSelector } from "react-redux";
import { LuSend } from "react-icons/lu";
import Comments from "./Comments";
import ReactDOM from "react-dom";
import "../Styles/PostCard.css";
import { MdDeleteOutline, MdOutlineEdit, MdOutlineSaveAlt, MdOutlineCancel } from "react-icons/md";

const PostCard = ({ post, onEdit, onDelete }) => {
  const currentUser = useSelector((state) => state.auth.user);

  const [isEditing, setIsEditing] = useState(false);
  const [updatedContent, setUpdatedContent] = useState(post.content);
  const [likesCount, setLikesCount] = useState(post.likesCount);
  const [avatarPath, setAvatarPath] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false); // [Добавлено]

  const handleEditToggle = () => setIsEditing(!isEditing);

  const handleUpdateContent = () => {
    if (currentUser) {
      onEdit(post.postId, updatedContent, currentUser.id);
    }
    setIsEditing(false);
  };

  const handleLike = async () => {
    try {
      const res = await fetch(`http://localhost:8080/api/posts/${post.postId}/like`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
      });
      if (res.ok) setLikesCount((prev) => prev + 1);
      else console.error("Ошибка при обновлении лайков");
    } catch (error) {
      console.error("Ошибка при обновлении лайков:", error);
    }
  };

  const isPostOwner = currentUser && post.authorId === currentUser.id;

  // Загрузка аватарки по authorId
  useEffect(() => {
    const fetchAvatar = async () => {
      try {
        const res = await fetch(`http://localhost:8080/api/users/${post.authorId}`);
        if (!res.ok) throw new Error("Ошибка получения пользователя");
        const data = await res.json();
        setAvatarPath(data.avatarPath);
      } catch (error) {
        console.warn("⚠️ Не удалось загрузить avatarPath:", error.message);
      }
    };
    fetchAvatar();
  }, [post.authorId]);

  const avatarUrl = avatarPath
    ? `http://localhost:8080${avatarPath}`
    : "https://abrakadabra.fun/uploads/posts/2021-12/1640528661_1-abrakadabra-fun-p-serii-chelovek-na-avu-1.png";

  const confirmDeletePost = () => {
    onDelete(post.postId);
    setShowDeleteModal(false);
  }; // [Добавлено]

  return (
    <div className="post-card">
      <div className="post-header">
        <img src={avatarUrl} alt="avatar" />
        <div>
          <div className="post-author">{post.authorName || "Автор неизвестен"}</div>
          <div className="post-date">{new Date(post.createdAt).toLocaleDateString()}</div>
        </div>
      </div>

      {isEditing ? (
        <div className="post-content">
          <textarea value={updatedContent} onChange={(e) => setUpdatedContent(e.target.value)} />
          <button onClick={handleUpdateContent}><MdOutlineSaveAlt /></button>
          <button onClick={handleEditToggle}><MdOutlineCancel /></button>
        </div>
      ) : (
        <div className="post-content">{post.content}</div>
      )}

      <div className="post-actions">
        <button className="post-buttons" type="like">
          <FaRegHeart size={25} color="#fff" onClick={handleLike} />
        </button>
        <span className="likes-count">{likesCount}</span>
        <button className="post-buttons" type="send">
          <LuSend size={25} color="#fff" />
        </button>
      </div>

      <Comments postId={post.postId} currentUser={currentUser} />

      {isPostOwner && !isEditing && (
        <div className="post-actions-buttons">
          <button className="edit-btn" onClick={handleEditToggle}>
            <MdOutlineEdit size={24} />
          </button>
          <button className="delete-btn" onClick={() => setShowDeleteModal(true)}>
            <MdDeleteOutline size={24} />
          </button>
        </div>
      )}

      {showDeleteModal && ReactDOM.createPortal( // [Добавлено]
        <div className="comment-modal-overlay">
          <div className="comment-modal-content">
            <p className="post-delete-confirm">Вы уверены, что <br />хотите удалить этот пост?</p>
            <div className="comment-modal-buttons">
              <button onClick={confirmDeletePost}>Да</button>
              <button onClick={() => setShowDeleteModal(false)}>Нет</button>
            </div>
          </div>
        </div>,
        document.getElementById("modal-root")
      )}
    </div>
  );
};

export default PostCard;
