import { useState } from "react"; 
import { Link } from "react-router-dom";
import styles from "../Styles/SignUpForm.module.css";
import { toast } from "react-toastify";

export default function SignUpForm() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [agree, setAgree] = useState(false);

  const handleRegister = async () => {
    if (!agree) {
      toast.error("Нужно согласиться с политикой конфиденциальности");
      return;
    }

    const userData = {
      email: email,
      name: name,
      password: password
    };
    //АЛМАЗ: если ты на локалке, то поменяйте запрос на этот fetch("http://localhost:8080/api/auth/register")

    try {
      const response = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify(userData)
      });

      if (response.ok) {
        const message = await response.text();
        toast.success("Вы успешно зарегистрированы");
      } else {
        const errorText = await response.text();
        alert(`Ошибка: ${errorText}`);
      }
    } catch (error) {
      console.error("Ошибка при регистрации:", error);
      toast.error("Произошла ошибка при регистрации");
    }
  };

  return (
    <div className={styles.loginBox}>
      <div className={styles.sign}>Sign in</div>

      <Link to="/login" style={{ display: 'block' }}>
        <button className={styles.uborder}>Already have an account?</button>
      </Link>

      <button className={styles.tborder} onClick={handleRegister}>
        Register
      </button>

      <input
        type="email"
        className={styles.email}
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="text"
        className={styles.nickname}
        placeholder="Enter your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="password"
        className={styles.password}
        placeholder="Enter your password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <div>
        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
          />
        </label>
        <div>
            <a href="#" target="_blank" className={styles.link}>
              Я согласен на обработку данных согласно c <br />Политикой конфиденциальности
            </a>
          </div>
      </div>

      <button className={styles.info}>🛈</button>
    </div>
  );
}
