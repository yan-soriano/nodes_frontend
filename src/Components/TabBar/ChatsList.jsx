import React, { useEffect, useState } from "react";
import { useSelector } from 'react-redux'; 
import '../../Styles/Chats.css';
import profile from '../../Images/profile-image.jpg';

function ChatsList({ onSelectConversation }) {
    const [conversations, setConversations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    
    const userId = useSelector((state) => state.auth.user?.id);

    useEffect(() => {
        if (!userId) {
            setError("Ошибка: Не указан userId");
            setLoading(false);
            return; 
        }

        
        const fetchConversations = async () => {
            try {
                const response = await fetch(`http://localhost:8080/api/conversations/user/${userId}`);
                if (!response.ok) {
                    throw new Error('Не удалось загрузить чаты');
                }
                const data = await response.json();
                setConversations(data); 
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
        return <div>Загрузка чатов...</div>; 
    }

    if (error) {
        return <div>{error}</div>; 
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
                            onClick={() => onSelectConversation(conversation.id)} 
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
