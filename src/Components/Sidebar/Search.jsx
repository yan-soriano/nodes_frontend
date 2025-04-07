import styles from "./Sidebar.module.css"; // ⬅️ без ../../
import searchIcon from "../../Images/search.png";
import { useNavigate } from "react-router-dom";

export default function Search() {
  const navigate = useNavigate();

  return (
    <div className={styles.search} onClick={() => navigate("/search")}>
      <img src={searchIcon} alt="Search" className={styles.searchImage} />
      <button className={styles.searchButton}>Search</button>
    </div>
  );
}
