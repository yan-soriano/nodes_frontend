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
  const [isCommenting, setIsCommenting] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [commentToDelete, setCommentToDelete] = useState(null);

  useEffect(() => {
    if (!currentUser?.id) return;

    const fetchComments = async () => {
      try {
        const response = await fetch(`http://localhost:8080/api/comments/post/${postId}`, {
          credentials: "include",
        });
        if (response.ok) {
          const data = await response.json();
          const commentsWithUserId = data.map((comment) => ({
            ...comment,
            currentUserId: currentUser.id,
          }));
          setComments(commentsWithUserId);
        } else {
          console.error("?‘?ñ+óø õ‘?ñ úø?‘?‘?úóç ó???ç?‘'ø‘?ñç?:", response.statusText);
        }
      } catch (error) {
        console.error("?‘?ñ+óø õ‘?ñ úø?‘?‘?úóç ó???ç?‘'ø‘?ñç?:", error);
      }
    };

    fetchComments();
  }, [postId, currentUser?.id]);

  const handleAddComment = async () => {
    if (!newComment.trim()) return;
    if (!currentUser?.id) {
      toast.error("û??ç?+ø ‘??ø>ñ‘'‘? ø?ø‘'ø‘?óñ");
      return;
    }

    try {
      const response = await fetch(`http://localhost:8080/api/comments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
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
        console.error("?‘?ñ+óø õ‘?ñ ??+ø?>ç?ññ ó???ç?‘'ø‘?ñ‘?:", response.statusText);
      }
    } catch (error) {
      console.error("?‘?ñ+óø õ‘?ñ ??+ø?>ç?ññ ó???ç?‘'ø‘?ñ‘?:", error);
    }
  };

  const handleEditComment = async (commentId, updatedContent) => {
    try {
      const response = await fetch(`http://localhost:8080/api/comments/${commentId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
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
        console.error("?‘?ñ+óø õ‘?ñ ‘?ç?øó‘'ñ‘???ø?ññ ó???ç?‘'ø‘?ñ‘?:", response.statusText);
      }
    } catch (error) {
      console.error("?‘?ñ+óø õ‘?ñ ‘?ç?øó‘'ñ‘???ø?ññ ó???ç?‘'ø‘?ñ‘?:", error);
    }
  };

  const confirmDeleteComment = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/comments/${commentToDelete}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (response.ok) {
        setComments((prevComments) =>
          prevComments.filter((comment) => comment.commentId !== commentToDelete)
        );
        toast.success("????ç?‘'ø‘?ñü ‘?‘?õç‘??? ‘??ø>ç?");
      } else {
        toast.error("?‘?ñ+óø õ‘?ñ ‘??ø>ç?ññ ó???ç?‘'ø‘?ñ‘?");
      }
    } catch (error) {
      toast.error("?ç ‘??ø>?‘?‘? ‘??ø>ñ‘'‘? ó???ç?‘'ø‘?ñü");
    } finally {
      setCommentToDelete(null);
    }
  };

  const handleToggleComments = () => {
    setShowComments(!showComments);
    setIsCommenting(!isCommenting);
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
              handleDeleteComment={() => setCommentToDelete(comment.commentId)}
            />
          ))}
        </div>
      )}

      {isCommenting && (
        <div className="add-comment">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Write a comment..."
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
                Are you sure you want to delete this comment?
              </p>
              <div className="comment-modal-buttons">
                <button onClick={confirmDeleteComment}>Yes</button>
                <button onClick={() => setCommentToDelete(null)}>No</button>
              </div>
            </div>
          </div>,
          document.getElementById("modal-root")
        )}
    </div>
  );
};

export default Comments;
