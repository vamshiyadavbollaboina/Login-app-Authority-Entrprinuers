import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './index.css';

const Register = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);
    const navigate = useNavigate();

    const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

    const handleRegisterSubmit = async (event) => {
        event.preventDefault();
        setErrorMessage('');
        setIsSuccess(false);

        try {
            await axios.post(`${API_URL}/register`, { 
                username: username.toLowerCase(), 
                password 
            });
            
            setIsSuccess(true);
            setTimeout(() => {
                navigate('/login');
            }, 2000);

        } catch (error) {
            setErrorMessage(error.response?.data?.message || 'Error registering user');
        }
    };

    return (
        <div className="auth-card">
            <h2>Create Account</h2>
            <form onSubmit={handleRegisterSubmit}>
                <input 
                    type="text" 
                    placeholder="Username" 
                    className="auth-input" 
                    onChange={(event) => setUsername(event.target.value)} 
                    required 
                />
                <input 
                    type="password" 
                    placeholder="Password" 
                    className="auth-input" 
                    onChange={(event) => setPassword(event.target.value)} 
                    required 
                />
                <button type="submit" className="register-button">
                    Register
                </button>
            </form>

            {errorMessage && <p className="error-message">{errorMessage}</p>}
            {isSuccess && <p className="success-message">Success! Redirecting to login...</p>}

            <p className="helper-text">
                Already have an account? <Link to="/login">Login here</Link>
            </p>
        </div>
    );
};

export default Register;