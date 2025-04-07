import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../store/AuthSlice"; // проверь путь к authSlice
import styles from "./Sidebar.module.css";

export default function Logout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div className={styles.logout} onClick={handleLogout}>
      <img
        src="https://cdn-icons-png.flaticon.com/512/1828/1828490.png"
        alt="Logout"
        className={styles.logoutImage}
      />
      <button className={styles.logoutButton}>Logout</button>
    </div>
  );
}
