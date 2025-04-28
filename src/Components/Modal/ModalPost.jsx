import { useState } from "react";
import { useSelector } from "react-redux";
import styles from "./ModalPost.module.css";
import { IoMdClose } from "react-icons/io";
import { MdPublish } from "react-icons/md";
import profileImg from '../../Images/profile.jpg'

export default function ModalPost({ onClose }) {
  const [text, setText] = useState("");
  const user = useSelector((state) => state.auth.user);

  const handlePublish = async () => {
    const today = new Date();
    const formattedDate = today.toLocaleDateString("ru-RU", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });

    const postData = {
      content: text,
      authorId: user?.id,
      date: formattedDate,
      likesCount: 0,
      commentsCount: 0,
    };

    try {
      const response = await fetch("http://localhost:8080/api/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(postData),
      });

      if (!response.ok) throw new Error("Ошибка при отправке поста");

      const result = await response.text(); 
      console.log("Пост отправлен:", result);
      
      alert("Пост успешно опубликован!"); 
      onClose(); 
    } catch (err) {
      console.error("Ошибка при публикации:", err);
      alert("Не удалось опубликовать пост.");
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <img src={profileImg} alt="avatar" className={styles.avatar} />
        <textarea className={styles.textarea} placeholder="Что нового?" value={text} onChange={(e) => setText(e.target.value)}/>
        <button className={styles.publishButton} disabled={!text.trim()} onClick={handlePublish}><MdPublish size={40} color='#FFF'/></button>
        <button onClick={onClose} className={styles.cancelButton}><IoMdClose size={30} color='#FFF'/></button>
      </div>
    </div>
  );
}
