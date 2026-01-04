import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';

function App() {
    return (
        <AuthProvider>
            <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
                <div style={{ minHeight: '100vh' }}>
                    <Navbar />
                    <Routes>
                        <Route path="/login" element={<Login />} />
                        <Route path="/signup" element={<Signup />} />

                        {/* Protected Routes */}
                        <Route element={<ProtectedRoute />}>
                            <Route path="/profile" element={<Profile />} />
                            <Route path="/" element={<Navigate to="/profile" />} />
                        </Route>

                        {/* Admin Only Route */}
                        <Route element={<ProtectedRoute adminOnly={true} />}>
                            <Route path="/admin" element={<div className="container"><h1>Admin Dashboard</h1></div>} />
                        </Route>

                        <Route path="*" element={<Navigate to="/" />} />
                    </Routes>
                    <Toaster position="bottom-right" />
                </div>
            </Router>
        </AuthProvider>
    );
}

export default App;
