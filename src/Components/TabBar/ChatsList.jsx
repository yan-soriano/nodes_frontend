import React, { useEffect, useState } from "react";
import { useSelector } from 'react-redux'; // Подключаем useSelector для получения данных из Redux
import '../../Styles/Chats.css';
import profile from '../../Images/profile-image.jpg';

function ChatsList({ onSelectConversation }) {
    const [conversations, setConversations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Получаем данные о текущем пользователе из Redux
    const userId = useSelector((state) => state.auth.user?.id); // Берем userId из Redux

    useEffect(() => {
        if (!userId) {
            setError("Ошибка: Не указан userId");
            setLoading(false);
            return; // Выход, если userId не передан
        }

        // Функция для получения списка чатов
        const fetchConversations = async () => {
            try {
                const response = await fetch(`http://localhost:8080/api/conversations/user/${userId}`);
                if (!response.ok) {
                    throw new Error('Не удалось загрузить чаты');
                }
                const data = await response.json();
                setConversations(data); // сохраняем чаты в состояние
            } catch (error) {
                console.error("Ошибка при получении чатов:", error);
                setError("Ошибка при загрузке чатов");
            } finally {
                setLoading(false);
            }
        };

        fetchConversations();
    }, [userId]);

    if (loading) {
        return <div>Загрузка чатов...</div>; // показываем сообщение о загрузке
    }

    if (error) {
        return <div>{error}</div>; // показываем ошибку, если она возникла
    }

    return (
        <div className="chatsList">
            {conversations.length === 0 ? (
                <p>У вас нет чатов. Начните новый разговор!</p>
            ) : (
                conversations.map((conversation) => {
                    const otherUser = conversation.user1.id === userId ? conversation.user2 : conversation.user1;
                    const avatarUrl = otherUser.avatarPath
                        ? `http://localhost:8080${otherUser.avatarPath}`
                        : profile;

                    return (
                        <button
                            key={conversation.id}
                            className="chatsCard"
                            onClick={() => onSelectConversation(conversation.id)} // вызываем переданную функцию
                        >
                            <img src={avatarUrl} className="chats-profile" alt="avatar" />
                            <h2 className="chats-name">{otherUser.name}</h2>
                        </button>
                    );
                })
            )}
        </div>
    );
}

export default ChatsList;
