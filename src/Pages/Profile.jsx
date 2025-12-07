import '../Styles/Profile.css';
import { useSelector, useDispatch } from 'react-redux';
import { logout, setUser } from '../store/AuthSlice';
import { useEffect, useState } from 'react';
import { FaUpload } from 'react-icons/fa';
import Feed2 from '../Components/Feed2';
import { toast } from 'react-toastify';

const API = 'http://localhost:8080';

function Profile() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  
  const [loading, setLoading] = useState(true);
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  const [showBioModal, setShowBioModal] = useState(false);

  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const [bioInput, setBioInput] = useState('');

  
  useEffect(() => {
    const fetchUser = async () => {
      if (!user?.id) return;
      try {
        const res = await fetch(`${API}/api/users/${user.id}`, {
          credentials: "include",
        });
        if (!res.ok) throw new Error('Ошибка получения пользователя');
        const data = await res.json();
        dispatch(setUser(data));
      } catch (e) {
        console.error('❌ Ошибка fetch:', e.message);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [dispatch, user?.id]);

  
  const handleLogout = () => dispatch(logout());

  
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleUpload = async () => {
    if (!selectedFile || !user?.id) return;
    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      const res = await fetch(`${API}/api/users/${user.id}/avatar`, {
        method: 'POST',
        credentials: "include",
        body: formData,
      });
      if (!res.ok) throw new Error('Ошибка загрузки');
      const updatedUser = await res.json();
      dispatch(setUser(updatedUser));
      setShowAvatarModal(false);
      toast.success("Фото профиля успешно загружено");
    } catch (e) {
      console.error('Ошибка загрузки аватарки:', e);
      toast.error("Ошибка загрузки аватарки");
    }
  };

  
  const openBioModal = () => {
    setBioInput(user.bio || '');
    setShowBioModal(true);
  };

  const saveBio = async () => {
    try {
      const res = await fetch(`${API}/api/users/${user.id}/bio`, {
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' },
        credentials: "include",
        body: JSON.stringify({ bio: bioInput }),
      });
      if (!res.ok) throw new Error('Ошибка сохранения био');
      const updated = await res.json();
      dispatch(setUser(updated));
      setShowBioModal(false);
      toast.success("Описание профилья успешно обновлен");
    } catch (e) {
      console.error('Ошибка сохранения био:', e);
    }
  };

  
  if (loading || !user) return <div>Загрузка...</div>;

  const avatarUrl = user.avatarPath
    ? `${API}${user.avatarPath}`
    : require('../Images/profile-image.jpg');

  return (
    <div className="profile">
      <div className="profile-form">
        <img src={avatarUrl} className="profile-image" alt="Avatar" />
        <img src={avatarUrl} className="circle-img" alt="Avatar Circle" />

        <h1 className="nick-name">{user.name}</h1>
        <p className="nickName">@{user.email.split('@')[0]}</p>

        {/* био */}
        <button className="description" onClick={openBioModal}>
          {user.bio?.trim() ? user.bio : 'Расскажите о себе…'}
        </button>

        <div className="profile-btn">
          <button
            className="profile-btn-action"
            onClick={() => setShowAvatarModal(true)}
          >
            Edit avatar
          </button>
          <button className="profile-btn-action" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {/* модалка авы */}
      {showAvatarModal && (
        <div className="modal-overlay">
          <div className="upload-content">
            <h2 style={{ color: '#fff' }}>Загрузить новую аватарку</h2>
            <label htmlFor="avatar-upload" className="customAvatarUploader">
              <FaUpload color="#FFF" />
            </label>
            <input
              id="avatar-upload"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="avatar-uploader"
            />
            {previewUrl && (
              <img src={previewUrl} alt="Preview" className="circle-img" />
            )}
            <div className="profile-btn" style={{ marginTop: 20 }}>
              <button className="profile-btn-action" onClick={handleUpload}>
                Загрузить
              </button>
              <button
                className="profile-btn-action"
                onClick={() => setShowAvatarModal(false)}
              >
                Отмена
              </button>
            </div>
          </div>
        </div>
      )}

      {/* модалка БИО */}
      {showBioModal && (
        <div className="modal-overlay">
          <div className="upload-content">
            <h2 style={{ color: '#fff' }}>Редактировать био</h2>
            <textarea
              value={bioInput}
              onChange={(e) => setBioInput(e.target.value)}
              className="bio-textarea"
              placeholder="Введите информацию о себе"
              maxLength={500}
            />
            <div className="profile-btn" style={{ marginTop: 20 }}>
              <button className="profile-btn-action" onClick={saveBio}>
                Сохранить
              </button>
              <button
                className="profile-btn-action"
                onClick={() => setShowBioModal(false)}
              >
                Отмена
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="profile-post-container">
        <Feed2 />
      </div>
    </div>
  );
}

export default Profile;
