import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../store/AuthSlice";
import styles from "./Sidebar.module.css";
import { ReactComponent as LogoutIcon } from "../../Images/logout.svg"; // Импорт SVG как компонент

export default function Logout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div className={styles.logout} onClick={handleLogout}>
      <button className={styles.logoutButton}>
        <LogoutIcon className={styles.logoutIcon} />
      </button>
    </div>
  );
}
