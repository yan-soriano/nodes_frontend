import React, { useState, useEffect } from "react";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import { MdDeleteOutline, MdOutlineEdit, MdOutlineSaveAlt, MdOutlineCancel } from "react-icons/md";
import { useSelector } from "react-redux";
import ReactDOM from "react-dom";
import postContentImg from "../Images/content-img.webp"

import Comments from "./Comments";
import "../Styles/PostCard.css";

const API = "http://localhost:8080";

const PostCard = ({ post, onEdit, onDelete }) => {
  const currentUser = useSelector((state) => state.auth.user);

  /* ------------ локальное состояние ------------ */
  const [isEditing, setIsEditing] = useState(false);
  const [updatedContent, setUpdatedContent] = useState(post.content);
  const [likesCount, setLikesCount] = useState(post.likesCount);
  const [liked, setLiked] = useState(!!post.likedByCurrentUser);
  const [avatarPath, setAvatarPath] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const isPostOwner = currentUser && post.authorId === currentUser.id;

  /* ------------ лайк / дизлайк ------------ */
  const handleLike = async () => {
    if (!currentUser) return;
    try {
      const res = await fetch(
        `${API}/api/posts/${post.postId}/like?userId=${currentUser.id}`,
        { method: "PUT" }
      );
      if (res.ok) {
        const newCount = await res.json();
        setLikesCount(newCount);
        setLiked(prev => !prev);
      } else {
        console.error("Не удалось обновить лайк");
      }
    } catch (err) {
      console.error("Ошибка сети при лайке:", err);
    }
  };

  /* ------------ редактирование ------------ */
  const handleEditToggle = () => setIsEditing(prev => !prev);
  const handleUpdateContent = () => {
    if (currentUser) onEdit(post.postId, updatedContent, currentUser.id);
    setIsEditing(false);
  };

  /* ------------ аватар автора ------------ */
  useEffect(() => {
    const fetchAvatar = async () => {
      try {
        const res = await fetch(`${API}/api/users/${post.authorId}`);
        if (!res.ok) throw new Error("Пользователь не найден");
        const data = await res.json();
        setAvatarPath(data.avatarPath);
      } catch (err) {
        console.warn("⚠️ Не удалось получить avatarPath:", err.message);
      }
    };
    fetchAvatar();
  }, [post.authorId]);

  const avatarUrl = avatarPath
    ? `${API}${avatarPath}`
    : "https://abrakadabra.fun/uploads/posts/2021-12/1640528661_1-abrakadabra-fun-p-serii-chelovek-na-avu-1.png";

  /* ------------ удаление ------------ */
  const confirmDeletePost = () => {
    onDelete(post.postId);
    setShowDeleteModal(false);
  };

  /* ======================================= */
  return (
    <div className="post-card">
      {/* ---------- шапка поста ---------- */}
      <div className="post-header">
        <img src={avatarUrl} alt="avatar" />
        <div>
          <div className="post-author">{post.authorName || "Автор неизвестен"}</div>
          <div className="post-date">
            {new Date(post.createdAt).toLocaleDateString()}
          </div>
        </div>
      </div>

      {/* ---------- контент ---------- */}
      {isEditing ? (
        <div className="post-content">
          <textarea
            value={updatedContent}
            onChange={e => setUpdatedContent(e.target.value)}
          />
          <button onClick={handleUpdateContent}><MdOutlineSaveAlt /></button>
          <button onClick={handleEditToggle}><MdOutlineCancel /></button>
        </div>
      ) : (
        <div className="post-content">{post.content}
          <div className="img-container">
            <img src={postContentImg} className="post-img" />
            <img src={postContentImg} className="post-img" />
            <img src={postContentImg} className="post-img" />
            <img src={postContentImg} className="post-img" />
          </div>
        </div>
        
      )}
      
      {/* ---------- действия (только лайк) ---------- */}
      <div className="post-actions">
        <button className="post-buttons" type="button" onClick={handleLike}>
          {liked ? (
            <FaHeart size={25} color="red" />
          ) : (
            <FaRegHeart size={25} color="#fff" />
          )}
        </button>
        <span className="likes-count">{likesCount}</span>
      </div>

      {/* ---------- комментарии ---------- */}
      <Comments postId={post.postId} currentUser={currentUser} />

      {/* ---------- кнопки редакт-/удал- для владельца ---------- */}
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

      {/* ---------- модалка подтверждения удаления ---------- */}
      {showDeleteModal &&
        ReactDOM.createPortal(
          <div className="comment-modal-overlay">
            <div className="comment-modal-content">
              <p className="post-delete-confirm">
                Вы уверены, что <br /> хотите удалить этот пост?
              </p>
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
