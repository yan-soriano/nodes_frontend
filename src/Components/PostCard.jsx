import React, { useState, useEffect, useRef } from "react";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import {
  MdDeleteOutline,
  MdOutlineEdit,
  MdOutlineSaveAlt,
  MdOutlineCancel,
} from "react-icons/md";
import { useSelector } from "react-redux";
import ReactDOM from "react-dom";
import { toast } from "react-toastify";

import Comments from "./Comments";
import "../Styles/PostCard.css";

const API = "http://localhost:8080";

/* ───────────────────────────────────────── */
// 🔹 Hook: автоплей + пауза, пока клип в зоне видимости
function useAutoplayOnScreen(threshold = 0.25) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // гарантируем старт из паузы (iOS может отклонить autoplay)
    el.pause();

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return ref;
}

/* ───────────────────────────────────────── */
export default function PostCard({ post, onEdit, onDelete }) {
  const currentUser = useSelector((s) => s.auth.user);

  const [isEditing, setIsEditing] = useState(false);
  const [updatedContent, setUpdatedContent] = useState(post.content);
  const [likesCount, setLikesCount] = useState(post.likesCount);
  const [liked, setLiked] = useState(post.likedByCurrentUser);
  const [avatarPath, setAvatarPath] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const isPostOwner =
    currentUser && Number(post.authorId) === Number(currentUser.id);

  const handleLike = async () => {
    if (!currentUser) return;
    try {
      const res = await fetch(
        `${API}/api/posts/${post.postId}/like?userId=${currentUser.id}`,
        { method: "PUT" }
      );
      if (res.ok) {
        setLikesCount(await res.json());
        setLiked((p) => !p);
      }
    } catch (e) {
      console.error(e);
    }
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
    ? post.mediaUrl.startsWith("/")
      ? `${API}${post.mediaUrl}`
      : post.mediaUrl
    : null;

  /* ---------- удаление ---------- */
  const confirmDeletePost = async () => {
    try {
      await onDelete(post.postId);
      toast.success('Пост успешно удалён ✅');
    } catch (e) {
      toast.error('Ошибка при удалении поста ❌');
      console.error(e);
    } finally {
      setShowDeleteModal(false);
    }
  };
  

  /* ---------- компонент воспроизведения видео ---------- */
  const VideoPlayer = ({ src }) => {
    const ref = useAutoplayOnScreen();
    return (
      <div className="video-wrapper">
        <video
          ref={ref}
          src={src}
          muted            /* mute → браузер разрешит autoplay */
          loop
          playsInline
          preload="metadata"
          autoPlay         /* ⬅️ добавили обязательный атрибут */
          controls         /* пользователь может включить звук */
        />
      </div>
    );
  };

  /* ──────────── UI ──────────── */
  return (
    <div className="post-card">
      {/* — шапка — */}
      <div className="post-header">
        <img src={avatarUrl} alt="avatar" />
        <div>
          <div className="post-author">
            {post.authorName || "Автор неизвестен"}
          </div>
          <div className="post-date">
            {new Date(post.createdAt).toLocaleDateString()}
          </div>
        </div>
      </div>

      {/* — кнопки владельца — */}
      {isPostOwner && !isEditing && (
        <div className="post-actions-buttons">
          <button className="edit-btn" onClick={() => setIsEditing(true)}>
            <MdOutlineEdit size={24} />
          </button>
          <button
            className="delete-btn"
            onClick={() => setShowDeleteModal(true)}
          >
            <MdDeleteOutline size={24} />
          </button>
        </div>
      )}

      {/* — контент — */}
      {isEditing ? (
        <div className="post-content">
          <textarea
            value={updatedContent}
            onChange={(e) => setUpdatedContent(e.target.value)}
          />
          <button
            onClick={() => {
              onEdit(post.postId, updatedContent, currentUser?.id);
              setIsEditing(false);
            }}
          >
            <MdOutlineSaveAlt />
          </button>
          <button onClick={() => setIsEditing(false)}>
            <MdOutlineCancel />
          </button>
        </div>
      ) : (
        <div className="post-content">
          {post.content}

          {/* медиа, если пришло с бэкенда */}
          {mediaUrl &&
            (isVideo(mediaUrl) ? (
              <VideoPlayer src={mediaUrl} />
            ) : (
              <img src={mediaUrl} alt="media" className="post-media" />
            ))}
        </div>
      )}

      {/* — лайк — */}
      <div className="post-actions">
        <button className="post-buttons" onClick={handleLike}>
          {liked ? (
            <FaHeart size={25} color="red" />
          ) : (
            <FaRegHeart size={25} color="#fff" />
          )}
        </button>
        <span className="likes-count">{likesCount}</span>
      </div>

      {/* — комментарии — */}
      <Comments postId={post.postId} currentUser={currentUser} />

      {/* — модалка удаления — */}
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
