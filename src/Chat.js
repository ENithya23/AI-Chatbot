// frontend/src/Chat.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Chat = () => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');

    // --- 1. Load Chat History on Component Mount ---
    useEffect(() => {
        const fetchHistory = async () => {
            try {
                // IMPORTANT: Use the backend URL and port (5000)
                const response = await axios.get('http://localhost:5000/api/history');
                setMessages(response.data);
            } catch (error) {
                console.error("Error fetching chat history:", error);
            }
        };
        fetchHistory();
    }, []); // Empty array runs only once

    // --- 2. Send Message to Backend ---
    const sendMessage = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        // Optimistically add user message to the UI
        const newUserMessage = { sender: 'user', message: input, timestamp: new Date() };
        setMessages(prev => [...prev, newUserMessage]);
        
        const currentInput = input;
        setInput(''); // Clear input immediately

        try {
            // Send the user message to the backend's API endpoint
            const response = await axios.post('http://localhost:5000/api/chat', {
                message: currentInput
            });
            
            // The backend responds with the saved bot message object
            const botMessage = response.data.botMessage; 
            
            // Add the bot's response to the UI
            setMessages(prev => [...prev, botMessage]);

        } catch (error) {
            console.error("Error sending message:", error);
            // Optionally, show an error message in the chat
            setMessages(prev => [...prev, { sender: 'bot', message: 'Sorry, the server is unreachable.', timestamp: new Date() }]);
        }
    };

    return (
        <div style={{ maxWidth: '600px', margin: 'auto', border: '1px solid #ccc', padding: '10px' }}>
            <h2>Simple Chatbot </h2>
            <div style={{ height: '400px', overflowY: 'scroll', border: '1px solid #eee', marginBottom: '10px', padding: '10px' }}>
                {messages.map((msg, index) => (
                    <div key={index} style={{ textAlign: msg.sender === 'user' ? 'right' : 'left', margin: '5px 0' }}>
                        <span style={{ 
                            padding: '8px', 
                            borderRadius: '10px', 
                            backgroundColor: msg.sender === 'user' ? '#dcf8c6' : '#f0f0f0',
                            display: 'inline-block'
                        }}>
                            <strong>{msg.sender}:</strong> {msg.message}
                        </span>
                    </div>
                ))}
            </div>
            <form onSubmit={sendMessage}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your message..."
                    style={{ width: '80%', padding: '10px' }}
                />
                <button type="submit" style={{ width: '18%', padding: '10px', marginLeft: '2%' }}>Send</button>
            </form>
        </div>
    );
};

export default Chat;