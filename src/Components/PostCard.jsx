import React, { useState } from "react";
import { FaRegHeart } from "react-icons/fa";
import { useSelector } from "react-redux";
import { LuSend } from "react-icons/lu";
import Comments from "./Comments"; 
import "../Styles/PostCard.css";
import { MdDeleteOutline, MdOutlineEdit } from "react-icons/md";

const PostCard = ({ post, onEdit, onDelete }) => {
  const currentUser = useSelector((state) => state.auth.user);

  const [isEditing, setIsEditing] = useState(false);
  const [updatedContent, setUpdatedContent] = useState(post.content);
  const [likesCount, setLikesCount] = useState(post.likesCount);

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const handleUpdateContent = () => {
    if (currentUser) {
      console.log(`Передаем на редактирование: ID поста ${post.postId}, новый контент: ${updatedContent}`);
      onEdit(post.postId, updatedContent, currentUser.id);
    }
    setIsEditing(false);
  };

  const handleLike = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/posts/${post.postId}/like`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        setLikesCount(likesCount + 1);
      } else {
        console.error("Ошибка при обновлении лайков");
      }
    } catch (error) {
      console.error("Ошибка при обновлении лайков:", error);
    }
  };

  const isPostOwner = currentUser && post.authorName === currentUser.name;

  return (
    <div className="post-card">
      <div className="post-header">
        <img
          src={post.avatar || "https://abrakadabra.fun/uploads/posts/2021-12/1640528661_1-abrakadabra-fun-p-serii-chelovek-na-avu-1.png"}
          alt="avatar"
        />
        <div>
          <div className="post-author">{post.authorName || "Автор неизвестен"}</div>
          <div className="post-date">{new Date(post.createdAt).toLocaleDateString()}</div>
        </div>
      </div>

      {isEditing ? (
        <div className="post-content">
          <textarea
            value={updatedContent}
            onChange={(e) => setUpdatedContent(e.target.value)}
          />
          <button onClick={handleUpdateContent}>Сохранить</button>
          <button onClick={handleEditToggle}>Отменить</button>
        </div>
      ) : (
        <div className="post-content">{post.content}</div>
      )}

      <div className="post-actions">
        
        <button className="post-buttons" type="like"><FaRegHeart size={25} color="#fff" onClick={handleLike} /></button>
        <span className="likes-count">{likesCount}</span>
        <button className="post-buttons" type="send"><LuSend size={25} color="#fff"   /></button>
      </div>

      {/* Подключаем компонент Comments */}
      <Comments postId={post.postId} currentUser={currentUser} />

      {/* Отображаем кнопки редактирования и удаления только если currentUser существует и текущий пользователь является автором поста */}
      {isPostOwner && !isEditing && (
        <div className="post-actions-buttons">
          <button className="edit-btn" onClick={handleEditToggle}><MdOutlineEdit size={24}/></button>
          <button className="delete-btn" onClick={() => onDelete(post.postId)}><MdDeleteOutline size={24}/></button>
        </div>
      )}
    </div>
  );
};

export default PostCard;
