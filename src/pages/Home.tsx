import React from 'react';
import ChatWindow from '../components/ChatWindow';

const Home: React.FC = () => {
    return (
        <div className="home-container">
            <h1>Welcome to the Chat Application</h1>
            <ChatWindow />
        </div>
    );
};

export default Home;