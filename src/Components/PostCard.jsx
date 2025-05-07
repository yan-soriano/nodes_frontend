// src/Components/PostCard.jsx
import React, { useState, useEffect } from "react";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import {
  MdDeleteOutline,
  MdOutlineEdit,
  MdOutlineSaveAlt,
  MdOutlineCancel,
} from "react-icons/md";
import { useSelector } from "react-redux";
import ReactDOM from "react-dom";

import Comments from "./Comments";
import "../Styles/PostCard.css";

const API = "http://localhost:8080";

/* ───────────────────────────────────────── */

export default function PostCard({ post, onEdit, onDelete }) {
  const currentUser = useSelector((s) => s.auth.user);

  const [isEditing, setIsEditing] = useState(false);
  const [updatedContent, setUpdatedContent] = useState(post.content);
  const [likesCount, setLikesCount] = useState(post.likesCount);
  const [liked, setLiked] = useState(post.likedByCurrentUser);
  const [avatarPath, setAvatarPath] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const isPostOwner = currentUser && post.authorId === currentUser.id;

  /* ---------- лайк / дизлайк ---------- */
  const handleLike = async () => {
    if (!currentUser) return;
    const res = await fetch(
      `${API}/api/posts/${post.postId}/like?userId=${currentUser.id}`,
      { method: "PUT" }
    );
    if (res.ok) {
      setLikesCount(await res.json());
      setLiked((p) => !p);
    }
  };

  /* ---------- редактирование ---------- */
  const saveEdit = () => {
    if (currentUser) onEdit(post.postId, updatedContent, currentUser.id);
    setIsEditing(false);
  };

  /* ---------- аватар ---------- */
  useEffect(() => {
    fetch(`${API}/api/users/${post.authorId}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((u) => setAvatarPath(u.avatarPath))
      .catch(() => setAvatarPath(null));
  }, [post.authorId]);

  const avatarUrl = avatarPath
    ? `${API}${avatarPath}`
    : "https://abrakadabra.fun/uploads/posts/2021-12/1640528661_1-abrakadabra-fun-p-serii-chelovek-na-avu-1.png";

  /* ---------- helper для медиа ---------- */
  const isVideo = (url) => /\.(mp4|webm|ogg|mov)$/i.test(url);
  const mediaUrl = post.mediaUrl
    ? post.mediaUrl.startsWith("/") ? `${API}${post.mediaUrl}` : post.mediaUrl
    : null;  // защищаемся, если бекенд вернёт абсолютный URL

  /* ---------- удаление ---------- */
  const confirmDeletePost = () => {
    onDelete(post.postId);
    setShowDeleteModal(false);
  };

  /* ──────────── UI ──────────── */
  return (
    <div className="post-card">
      {/* — шапка — */}
      <div className="post-header">
        <img src={avatarUrl} alt="avatar" />
        <div>
          <div className="post-author">{post.authorName || "Автор неизвестен"}</div>
          <div className="post-date">{new Date(post.createdAt).toLocaleDateString()}</div>
        </div>
      </div>

      {/* — контент — */}
      {isEditing ? (
        <div className="post-content">
          <textarea
            value={updatedContent}
            onChange={(e) => setUpdatedContent(e.target.value)}
          />
          <button onClick={saveEdit}><MdOutlineSaveAlt /></button>
          <button onClick={() => setIsEditing(false)}><MdOutlineCancel /></button>
        </div>
      ) : (
        <div className="post-content">
          {post.content}

          {/* медиа, если пришло с бэкенда */}
          {mediaUrl && (
            isVideo(mediaUrl) ? (
              <video src={mediaUrl} controls className="post-media" />
            ) : (
              <img  src={mediaUrl} alt="media" className="post-media" />
            )
          )}
        </div>
      )}

      {/* — лайк — */}
      <div className="post-actions">
        <button className="post-buttons" onClick={handleLike}>
          {liked ? <FaHeart size={25} color="red" /> : <FaRegHeart size={25} color="#fff" />}
        </button>
        <span className="likes-count">{likesCount}</span>
      </div>

      {/* — комментарии — */}
      <Comments postId={post.postId} currentUser={currentUser} />

      {/* — кнопки владельца — */}
      {isPostOwner && !isEditing && (
        <div className="post-actions-buttons">
          <button className="edit-btn" onClick={() => setIsEditing(true)}>
            <MdOutlineEdit size={24} />
          </button>
          <button className="delete-btn" onClick={() => setShowDeleteModal(true)}>
            <MdDeleteOutline size={24} />
          </button>
        </div>
      )}

      {/* — модалка удаления — */}
      {showDeleteModal &&
        ReactDOM.createPortal(
          <div className="comment-modal-overlay">
            <div className="comment-modal-content">
              <p className="post-delete-confirm">
                Вы уверены,<br />что хотите удалить этот пост?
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
}
