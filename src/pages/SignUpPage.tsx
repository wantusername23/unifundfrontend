import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import axios from 'axios'; // For the isAxiosError type guard
import axiosInstance from '../api/axiosInstance'; // Your configured Axios client

const SignUpPage = () => {
    // --- State Management ---
    const [email, setEmail] = useState('');
    const [nickname, setNickname] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false); // For UX feedback
    const navigate = useNavigate();

    // --- Event Handler ---
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            // API call to the backend
            await axiosInstance.post('/api/users/signup', {
                email,
                nickname,
                password,
            });

            alert('Sign-up successful! Please log in.');
            navigate('/login'); // Redirect to the login page on success

        } catch (error) {
            // --- Correct Error Handling ---
            if (axios.isAxiosError(error) && error.response) {
                // Handle specific errors sent from the server (e.g., "Email already in use")
                alert(`Sign-up failed: ${error.response.data}`);
            } else {
                // Handle network errors or other unexpected issues
                console.error("An unexpected error occurred:", error);
                alert('An unexpected error occurred. Please try again.');
            }
        } finally {
            setIsLoading(false); // Stop loading, whether success or fail
        }
    };

    // --- JSX Rendering ---
    return (
        <Container>
            <Form onSubmit={handleSubmit}>
                <h1>Sign Up</h1>
                <Input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={isLoading}
                />
                <Input
                    type="text"
                    placeholder="Nickname"
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    required
                    disabled={isLoading}
                />
                <Input
                    type="password"
                    placeholder="Password (8+ characters)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={8}
                    required
                    disabled={isLoading}
                />
                <Button type="submit" disabled={isLoading}>
                    {isLoading ? 'Signing up...' : 'Sign Up'}
                </Button>
            </Form>
        </Container>
    );
};

export default SignUpPage;

// --- Styling ---
const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #f0f2f5;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  padding: 40px;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
`;

const Input = styled.input`
  margin-bottom: 20px;
  padding: 15px;
  font-size: 16px;
  border: 1px solid #ccc;
  border-radius: 4px;
`;

const Button = styled.button`
  padding: 15px;
  font-size: 18px;
  color: white;
  background-color: #007bff;
  border: none;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background-color: #0056b3;
  }

  &:disabled {
    background-color: #a0a0a0;
    cursor: not-allowed;
  }
`;