import { Route, Routes, Navigate } from 'react-router-dom';
import SignUpPage from './pages/SignUpPage';
import LoginPage from './pages/LoginPage';
import { useAuth } from './context/AuthContext'; // ✅ FIX: Import the useAuth hook

// A simple component for the homepage after logging in
const HomePage = () => {
    const { logout } = useAuth(); // ✅ FIX: Use the useAuth hook
    return (
        <div>
            <h1>Welcome! You are logged in.</h1>
            <button onClick={logout}>Logout</button>
        </div>
    );
};

function App() {
    const { token } = useAuth(); // ✅ FIX: Use the useAuth hook

    return (
        <Routes>
            {token ? (
                // If logged in
                <>
                    <Route path="/" element={<HomePage />} />
                    <Route path="*" element={<Navigate to="/" />} />
                </>
            ) : (
                // If not logged in
                <>
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/signup" element={<SignUpPage />} />
                    <Route path="*" element={<Navigate to="/login" />} />
                </>
            )}
        </Routes>
    );
}

export default App;