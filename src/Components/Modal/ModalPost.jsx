// =============== ModalPost.jsx (обновлён для multipart upload) ===============
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import styles from "./ModalPost.module.css";
import { IoMdClose } from "react-icons/io";
import { MdPublish } from "react-icons/md";
import profileImg from "../../Images/profile.jpg";
import { toast } from "react-toastify";
import { FaUpload } from "react-icons/fa";

const API = "http://localhost:8080";

export default function ModalPost({ onClose }) {
  const [text, setText] = useState("");
  const [file, setFile] = useState(null);               // 🔹 выбранный медиа‑файл
  const user = useSelector((state) => state.auth.user);
  const [avatarPath, setAvatarPath] = useState(null);

  /* ---------- аватар автора ---------- */
  useEffect(() => {
    const fetchAvatar = async () => {
      if (!user?.id) return;
      try {
        const res = await fetch(`${API}/api/users/${user.id}`);
        if (!res.ok) throw new Error("Ошибка при получении пользователя");
        const data = await res.json();
        setAvatarPath(data.avatarPath);
      } catch (err) {
        console.error("Ошибка загрузки аватарки:", err);
      }
    };
    fetchAvatar();
  }, [user?.id]);

  const avatarUrl = avatarPath ? `${API}${avatarPath}` : profileImg;

  /* ---------- обработка выбора файла ---------- */
  const handleFileChange = (e) => {
    setFile(e.target.files?.[0] || null);
  };

  /* ---------- публикация ---------- */
  const handlePublish = async () => {
    if (!text.trim() && !file) {
      toast.warn("Добавьте текст или файл");
      return;
    }

    const fd = new FormData();
    fd.append("authorId", user?.id);
    fd.append("content", text);
    if (file) fd.append("file", file);

    try {
      const response = await fetch(`${API}/api/posts`, {
        method: "POST",
        body: fd,                // ⬅️  браузер сам выставит boundary
      });

      if (!response.ok) throw new Error("Ошибка при отправке поста");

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
        <img src={avatarUrl} alt="avatar" className={styles.avatar} />

        {/* текст поста */}
        <textarea
          className={styles.textarea}
          placeholder="Что нового?"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        {/* выбор файла */}
        <label htmlFor="file-upload" className={styles.customFileUploader}>
          <FaUpload color="#FFF" />
        </label>
        <input
          id="file-upload"
          type="file"
          accept="image/*,video/*"
          className={styles.imgUploader}
          onChange={handleFileChange}
        />

        {/* кнопка Publish */}
        <button
          className={styles.publishButton}
          disabled={!text.trim() && !file}
          onClick={handlePublish}
        >
          <MdPublish size={40} color="#FFF" />
        </button>

        {/* закрыть */}
        <button onClick={onClose} className={styles.cancelButton}>
          <IoMdClose size={30} color="#FFF" />
        </button>
      </div>
    </div>
  );
}