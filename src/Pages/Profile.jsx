import '../Styles/Profile.css';
import { useSelector, useDispatch } from 'react-redux';
import { logout, setUser } from '../store/AuthSlice';
import { useEffect, useState } from 'react';
import { FaUpload } from "react-icons/fa";
import Feed2 from '../Components/Feed2';

function Profile() {
    const dispatch = useDispatch();
    const user = useSelector((state) => state.auth.user);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);

    const handleLogout = () => dispatch(logout());

    useEffect(() => {
        const fetchUser = async () => {
            if (!user?.id) return;
            try {
                const res = await fetch(`http://localhost:8080/api/users/${user.id}`);
                if (!res.ok) throw new Error('Ошибка получения пользователя');
                const data = await res.json();
                dispatch(setUser(data));
            } catch (e) {
                console.error("❌ Ошибка fetch:", e.message);
            } finally {
                setLoading(false);
            }
        };
        fetchUser();
    }, [dispatch, user?.id]);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setSelectedFile(file);
        setPreviewUrl(URL.createObjectURL(file));
    };

    const handleUpload = async () => {
        if (!selectedFile || !user?.id) return;

        const formData = new FormData();
        formData.append("file", selectedFile);

        try {
            const res = await fetch(`http://localhost:8080/api/users/${user.id}/avatar`, {
                method: "POST",
                body: formData,
            });
            const updatedUser = await res.json();
            dispatch(setUser(updatedUser));
            setShowModal(false);
        } catch (e) {
            console.error("Ошибка загрузки аватарки:", e);
        }
    };

    if (loading || !user) return <div>Загрузка...</div>;

    const avatarUrl = user.avatarPath
        ? `http://localhost:8080${user.avatarPath}`
        : require('../Images/profile-image.jpg');

    return (
        <div className="profile">
            <div className='profile-form'>
                <img src={avatarUrl} className='profile-image' alt="Avatar" />
                <img src={avatarUrl} className='circle-img' alt="Avatar Circle" />
                <h1 className='nick-name'>{user.name}</h1>
                <p className='nickName'>@{user.email.split('@')[0]}</p>
                <p className='description'>There is an information about me!</p>
                <div className='profile-btn'>
                    <button className='profile-btn-action' onClick={() => setShowModal(true)}>Edit</button>
                    <button className='profile-btn-action' onClick={handleLogout}>Logout</button>
                </div>
            </div>

            {/* 🌌 Модалка загрузки */}
            {showModal && (
                <div className="modal-overlay">
                    <div className="upload-content">
                        <h2 style={{ color: '#fff' }}>Загрузить новую аватарку</h2>
                        <label for="avatar-upload" class="customAvatarUploader">
                            <FaUpload color="#FFF"/>
                        </label>
                        <input id="avatar-upload" type="file" onChange={handleFileChange} accept="image/*" className='avatar-uploader'/>
                        {previewUrl && <img src={previewUrl} alt="Preview" className="circle-img" />}
                        <div className="profile-btn" style={{ marginTop: '20px' }}>
                            <button className="profile-btn-action" onClick={handleUpload}>Загрузить</button>
                            <button className="profile-btn-action" onClick={() => setShowModal(false)}>Отмена</button>
                        </div>
                    </div>
                </div>
            )}
            <div className='profile-post-container'>
                <Feed2 />
            </div>
        </div>
    );
}

export default Profile;
