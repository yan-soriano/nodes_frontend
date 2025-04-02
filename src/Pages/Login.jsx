import styles from "../Styles/Login.module.css";
import LoginForm from "./LoginForm"; // Подключаем форму

export default function Login() {
  return (
    <div className={styles.container}>
      <div className={styles.text}>Nodes</div>
      <div className={styles.subtext}>
        When usual social media don't cover the needs of students
      </div>
      <LoginForm /> {/* Добавляем прямоугольник */}
    </div>
  );
}
