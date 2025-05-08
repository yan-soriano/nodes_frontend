import React, { useEffect, useState } from 'react';
import '../Styles/AdminPage.css';
import { toast } from 'react-toastify';

const AdminPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      const response = await fetch('http://localhost:8080/api/admin/users');
      const data = await response.json();
      setUsers(data);
      setLoading(false);
    };

    fetchUsers();
  }, []);

  const handleChangeRole = async (userId, currentRole) => {
    const newRole = currentRole === 'USER' ? 'MODERATOR' : 'USER';
    const response = await fetch(`http://localhost:8080/api/admin/users/${userId}/role`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ role: newRole }),
    });

    if (response.ok) {
      
      setUsers(prevUsers =>
        prevUsers.map(user =>
          user.id === userId ? { ...user, role: newRole } : user
        )
      );
      toast.success("Роль пользователя успешно изменена");
    }
  };

  const handleChangeBan = async (userId, currentRole) => {
    const newRole =
      currentRole === 'USER' || currentRole === 'MODERATOR'
        ? 'BANNED'
        : currentRole === 'BANNED'
        ? 'USER'
        : currentRole;
  
    const response = await fetch(`http://localhost:8080/api/admin/users/${userId}/role`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ role: newRole }),
    });
  
    if (response.ok) {
      setUsers(prevUsers =>
        prevUsers.map(user =>
          user.id === userId ? { ...user, role: newRole } : user
        )
      );
      const action = newRole === 'BANNED' ? 'забанен' : 'разбанен';
      toast.success(`Пользователь успешно ${action}`);
    } else {
      toast.error("Не удалось забанить пользователя");
    }
  };
  

  if (loading) {
    return <div>Загрузка...</div>;
  }

  return (
    <div>
      <h1>Управление пользователями</h1>

      {successMessage && <div className="success-message">{successMessage}</div>}

      <table>
        <thead>
          <tr>
            <th>Имя</th>
            <th>Роль</th>
            <th>Действия</th>
            <th>Бан</th>
          </tr>
        </thead>
        <tbody>
          {users.filter(user => user.role !== 'ADMIN')
            .map(user => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.role}</td>
                <td className="role-actions">
                  {user.role !== 'ADMIN' && (
                    <button onClick={() => handleChangeRole(user.id, user.role)}>
                      Сменить роль
                    </button>
                  )}
                </td>
                <td>
                  <button onClick={() => handleChangeBan(user.id, user.role)}>
                    {user.role === 'BANNED' ? 'Разбанить' : 'Забанить'}
                  </button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminPage;
