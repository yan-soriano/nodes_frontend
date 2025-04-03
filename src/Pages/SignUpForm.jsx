import styles from "../Styles/SignUpForm.module.css"; 

export default function SignUpForm() {
  return ( 
    <div className={styles.loginBox}>
      <div className={styles.sign}>Sign in</div>
      <button className={styles.uborder}>Already have an account?</button>
      <button className={styles.tborder}>Register</button>
      
      <input 
        type="email" 
        className={styles.email} 
        placeholder="Enter your email" 
      />

      <input 
        type="nickname" 
        className={styles.nickname} 
        placeholder="Enter your Name" 
      />

      <input 
        type="password" 
        className={styles.password} 
        placeholder="Enter your password" 
      />

      <div>
        {/* Чекбокс и ссылка на политику конфиденциальности */}
        <label className={styles.checkbox}>
          <input type="checkbox" />
          Я согласен на обработку данных согласно с <a href="#" target="_blank" className={styles.link}>Политикой конфиденциальности</a>
        </label>
      </div>

      <button className={styles.info}>🛈</button>
    </div> 
  );
}
