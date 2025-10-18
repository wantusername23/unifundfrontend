import { useContext } from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import SignUpPage from './pages/SignUpPage';
import LoginPage from './pages/LoginPage';
import WorldviewListPage from './pages/WorldviewListPage';
import WorldviewDetailPage from './pages/WorldviewDetailPage'; // ✅ 1. Import the new detail page
import { AuthContext } from './context/AuthContext';

function App() {
    const { token } = useContext(AuthContext);

    return (
        <Routes>
            {token ? (
                <>
                    <Route path="/" element={<WorldviewListPage />} />
                    {/* ✅ 2. Add the dynamic route for the detail page */}
                    <Route path="/worldviews/:id" element={<WorldviewDetailPage />} />
                    <Route path="*" element={<Navigate to="/" />} />
                </>
            ) : (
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