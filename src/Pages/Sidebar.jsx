import styles from "../Styles/Sidebar.module.css";

export default function BurgerMenu() {
  return (
    <div className={styles.sidebar}>
      <h1 className={styles.title}>Nodes</h1>

        <div className={styles.home}>
          <img src={require('../Images/home.png')} alt="Icon" className={styles.homeImage} />
          <button className={styles.homeButton}>Home</button>
        </div>

        <div className={styles.search}>
          <img src={require('../Images/search.png')} alt="Icon" className={styles.searchImage} />
          <button className={styles.searchButton}>Search</button>
        </div>

        <div className={styles.career}>
          <img src={require('../Images/career.png')} alt="Icon" className={styles.careerImage} />
          <button className={styles.careerButton}>Career</button>
        </div>

        <div className={styles.chats}>
          <img src={require('../Images/chats.png')} alt="Icon" className={styles.chatsImage} />
          <button className={styles.chatsButton}>Chats</button>
        </div>

        <div className={styles.profile}>
          <img src={require('../Images/profile.png')} alt="Icon" className={styles.profileImage} />
          <button className={styles.profileButton}>Profile</button>
        </div>

        <div className={styles.settings}>
          <img src={require('../Images/settings.png')} alt="Icon" className={styles.settingsImage} />
          <button className={styles.settingsButton}>Settings</button>
        </div>

      <div className={styles.newPost}>
        <button className={styles.postButton}>New Post</button>
      </div>

    </div>
  );
}
