import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './index.css';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const savedUsername = localStorage.getItem('User');
        if (savedUsername) {
            setUsername(savedUsername);
        }
    }, []);
    const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
    const handleLoginSubmit = async (event) => {
        event.preventDefault();
        setErrorMessage('');

        try {
            const response = await axios.post(`${API_URL}/login`, {
                username: username.toLowerCase(),
                password
            });

            if (response.status === 200) {
                localStorage.setItem('User', username);
                navigate('/welcome');
            }
        } catch (error) {
            setErrorMessage(error.response?.data?.message || 'Login failed. Please try again.');
        }
    };

    return (
        <div className="login-card">
            <h2>Sign In</h2>
            <form onSubmit={handleLoginSubmit}>
                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    className="login-input"
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="login-input"
                    required
                />
                <button type="submit" className="login-button">Sign In</button>
            </form>

            {errorMessage && <p className="error-message">{errorMessage}</p>}

            <p className="helper-text">
                Don't have an account? <Link to="/register">Register</Link>
            </p>
        </div>
    );
};

export default Login;