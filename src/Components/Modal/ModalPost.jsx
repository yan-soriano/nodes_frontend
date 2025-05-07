import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import styles from "./ModalPost.module.css";
import { IoMdClose } from "react-icons/io";
import { MdPublish } from "react-icons/md";
import profileImg from '../../Images/profile.jpg';
import { toast } from "react-toastify";
import { FaUpload } from "react-icons/fa";

export default function ModalPost({ onClose }) {
  const [text, setText] = useState("");
  const user = useSelector((state) => state.auth.user);
  const [avatarPath, setAvatarPath] = useState(null);

  // Загружаем аватарку с бэкенда
  useEffect(() => {
    const fetchAvatar = async () => {
      try {
        const res = await fetch(`http://localhost:8080/api/users/${user?.id}`);
        if (!res.ok) throw new Error("Ошибка при получении пользователя");
        const data = await res.json();
        setAvatarPath(data.avatarPath);
      } catch (error) {
        console.error("Ошибка загрузки аватарки:", error);
      }
    };

    if (user?.id) {
      fetchAvatar();
    }
  }, [user?.id]);

  const avatarUrl = avatarPath
    ? `http://localhost:8080${avatarPath}`
    : profileImg;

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
      toast.success("Пост успешно опубликован!");
      onClose(); 
    } catch (err) {
      console.error("Ошибка при публикации:", err);
      toast.error("Не удалось опубликовать пост.");
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <picture></picture>
        <img src={avatarUrl} alt="avatar" className={styles.avatar} />

        <textarea
          className={styles.textarea}
          placeholder="Что нового?"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <label for="file-upload" class={styles.customFileUploader}>
          <FaUpload color="#FFF"/>
        </label>
        <input id="file-upload" type="file" accept="image/*" className={styles.imgUploader}/>

        <button
          className={styles.publishButton}
          disabled={!text.trim()}
          onClick={handlePublish}
        >
          <MdPublish size={40} color="#FFF" />
        </button>

        <button onClick={onClose} className={styles.cancelButton}>
          <IoMdClose size={30} color="#FFF" />
        </button>
      </div>
    </div>
  );
}
