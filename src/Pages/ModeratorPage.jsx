import React from 'react';
import '../Styles/ModeratorPage.css';

const ModeratorPage = () => {
  return (
    <div className="moderator-page">
      <header className="moderator-header">
        <h1>Moderator Dashboard</h1>
        <nav className="moderator-nav">
          <ul>
            <li><a href="#manage-posts">Manage Posts</a></li>
          </ul>
        </nav>
      </header>

      <div className="moderator-content">
        <section id="manage-posts" className="moderator-section">
          <h2>Manage Posts</h2>
          <p>Here you can view and manage posts.</p>
          {/* Здесь будет таблица или список постов */}
        </section>
      </div>
    </div>
  );
};

export default ModeratorPage;
