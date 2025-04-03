import styles from "../Styles/SignUp.module.css";
import SignUpForm from "../Pages/SignUpForm"; 

export default function SignUp() {
  return (
    <div className={styles.container}>
      <div className={styles.text}>Nodes</div>
      <div className={styles.subtext}>
        When usual social media don't cover the needs of students
      </div>
      <SignUpForm /> {/* Добавляем прямоугольник */}
    </div>
  );
}
