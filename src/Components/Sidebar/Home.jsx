import styles from "./Sidebar.module.css"; // ⬅️ без ../../
import homeIcon from "../../Images/home.png";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className={styles.home} onClick={() => navigate("/main")}>
      <img src={homeIcon} alt="Home" className={styles.homeImage} />
      <button className={styles.homeButton}>Home</button>
    </div>
  );
}
