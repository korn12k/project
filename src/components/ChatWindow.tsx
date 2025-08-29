import React, { useState, useEffect } from 'react';
import { fetchMessages, sendMessage } from '../services/api';
import { Message } from '../types';

const ChatWindow: React.FC = () => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState<string>('');

    useEffect(() => {
        const loadMessages = async () => {
            const initialMessages = await fetchMessages();
            setMessages(initialMessages);
        };
        loadMessages();
    }, []);

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setInput(event.target.value);
    };

    const handleSendMessage = async () => {
        if (input.trim()) {
            const newMessage: Message = { text: input, sender: 'user' };
            setMessages([...messages, newMessage]);
            setInput('');

            await sendMessage(newMessage);
            // Optionally, fetch updated messages from the server
        }
    };

    return (
        <div className="chat-window">
            <div className="messages">
                {messages.map((msg, index) => (
                    <div key={index} className={msg.sender}>
                        {msg.text}
                    </div>
                ))}
            </div>
            <input
                type="text"
                value={input}
                onChange={handleInputChange}
                placeholder="Type your message..."
            />
            <button onClick={handleSendMessage}>Send</button>
        </div>
    );
};

export default ChatWindow;