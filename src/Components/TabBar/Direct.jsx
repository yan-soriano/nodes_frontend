import React, { useState, useEffect, useRef } from "react";
import { FaArrowUp } from "react-icons/fa";
import { useSelector } from "react-redux";
import '../../Styles/Chats.css';
import profile from '../../Images/profile-image.jpg';

function Direct({ conversationId, messages = [] }) {
    const [messageContent, setMessageContent] = useState("");
    const [senders, setSenders] = useState({});
    const userId = useSelector((state) => state.auth.user?.id);
    const messagesEndRef = useRef(null);

    const fetchSenderInfo = async (senderId) => {
        const response = await fetch(`http://localhost:8080/api/users/${senderId}`);
        if (response.ok) {
            const data = await response.json();
            setSenders((prev) => ({ ...prev, [senderId]: data }));
        }
    };

    useEffect(() => {
        messages.forEach((message) => {
            if (!senders[message.sender.id]) {
                fetchSenderInfo(message.sender.id);
            }
        });
    }, [messages]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSendMessage = async () => {
        if (!messageContent || !userId) return;

        const response = await fetch(`http://localhost:8080/api/messages`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                conversationId,
                senderId: userId,
                content: messageContent,
            }),
        });

        if (response.ok) {
            const newMessage = await response.json();
            messages.unshift(newMessage); // если сообщения хранятся в родителе
            setMessageContent("");
        }
    };

    return (
        <div className="direct">
            <div className="messages">
                {messages.length === 0 ? (
                    <p>Нет сообщений</p>
                ) : (
                    messages.map((message) => {
                        const sender = senders[message.sender.id];
                        const isOwn = message.sender.id === userId;

                        return (
                            <div
                                key={message.id}
                                className={`message-wrapper ${isOwn ? "own" : "other"}`}
                            >
                                <div className="message-card">
                                    {sender && (
                                        <div className="sender-info">
                                            <img
                                                src={
                                                    sender.avatarPath
                                                        ? `http://localhost:8080${sender.avatarPath}`
                                                        : profile
                                                }
                                                className="message-avatar"
                                                alt="avatar"
                                            />
                                            <span className="sender-name">{sender.name}</span>
                                        </div>
                                    )}
                                    <div className="message-content">{message.content}</div>
                                    <div className="message-time">
                                        {new Date(message.sentAt).toLocaleTimeString()}
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="add-message">
                <textarea
                    placeholder="Напишите сообщение..."
                    value={messageContent}
                    onChange={(e) => setMessageContent(e.target.value)}
                />
                <button onClick={handleSendMessage}>
                    <FaArrowUp size={25} color="#fff" />
                </button>
            </div>
        </div>
    );
}

export default Direct;
