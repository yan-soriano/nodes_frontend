import React, { useState, useEffect } from "react";
import TabBar from "../TabBar";
import ChatsList from "../Components/TabBar/ChatsList";
import Direct from "../Components/TabBar/Direct";
import "../Styles/Chats.css";

function Chats() {
    const [selectedConversationId, setSelectedConversationId] = useState(null);
    const [messages, setMessages] = useState([]);

    // Функция для выбора чата
    const handleSelectConversation = async (conversationId) => {
        setSelectedConversationId(conversationId);

        // Загружаем сообщения для выбранного чата
        const response = await fetch(`http://localhost:8080/api/messages/conversation/${conversationId}`);
        if (response.ok) {
            const data = await response.json();
            setMessages(data); // Сохраняем сообщения в состояние
        }
    };

    return (
        <div className="chats">
            <h1>Chats</h1>
            <div className="chat-container">
                <ChatsList onSelectConversation={handleSelectConversation} /> {/* Передаем функцию сюда */}
                <Direct
                    conversationId={selectedConversationId}
                    messages={messages}
                />
            </div>
            <TabBar />
        </div>
    );
}

export default Chats;
