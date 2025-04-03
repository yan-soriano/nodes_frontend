import styles from "../Styles/LoginForm.module.css"; 

export default function LoginForm() {
  return ( 
    <div className={styles.loginBox}>
      <div className={styles.sign}>Sign in</div>
      <button className={styles.uborder}>Create new account</button>
      <button className={styles.tborder}>Sign in</button>
      
      <input 
        type="email" 
        className={styles.email} 
        placeholder="Enter your email" 
      />

      <input 
        type="password" 
        className={styles.password} 
        placeholder="Enter your password" 
      />
      <button className={styles.info}>🛈</button>
      
      <a href="#" className={styles.forgotp}>Forgot your password?</a>
      <a href="#" className={styles.reg}>Don't have an account?</a>
    </div> 
  );
}
