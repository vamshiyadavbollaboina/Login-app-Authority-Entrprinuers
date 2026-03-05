import React from 'react';
import { useNavigate } from 'react-router-dom';
import './index.css';

const Welcome = () => {
    const username = localStorage.getItem('User')
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('User');
        navigate('/login');
    };

    return (
        <div className="welcome-container">
            <h1>Welcome, <span className="welcome-username">{username}</span>!</h1>
            <p>You have successfully logged in using your MongoDB credentials.</p>
            <button onClick={handleLogout} className="logout-button">
                Logout
            </button>
        </div>
    );
};

export default Welcome;