import React from 'react';
import '../Styles/AdminPage.css';

const AdminPage = () => {
  return (
    <div className="admin-page">
      <header className="admin-header">
        <h1>Admin Dashboard</h1>
        <nav className="admin-nav">
          <ul>
            <li><a href="#users">Manage Users</a></li>
            <li><a href="#posts">Manage Posts</a></li>
            <li><a href="#roles">Manage Roles</a></li>
          </ul>
        </nav>
      </header>
      
      <div className="admin-content">
        <section id="users" className="admin-section">
          <h2>Manage Users</h2>
          <p>Here you can view and manage all users.</p>
          {/* Table or list of users will go here */}
        </section>

        <section id="posts" className="admin-section">
          <h2>Manage Posts</h2>
          <p>Here you can view and manage all posts.</p>
          {/* Table or list of posts will go here */}
        </section>

        <section id="roles" className="admin-section">
          <h2>Manage Roles</h2>
          <p>Here you can assign or change user roles.</p>
          {/* Form or table to manage roles will go here */}
        </section>
      </div>
    </div>
  );
}

export default AdminPage;
