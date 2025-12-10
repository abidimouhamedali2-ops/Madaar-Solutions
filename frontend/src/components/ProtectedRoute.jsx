/**
 * Protected Route Component - Requires authentication
 */

import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, adminOnly = false }) => {
    const { isAuthenticated, isAdmin, loading } = useAuth();
    const location = useLocation();

    // Show loading spinner while checking auth
    if (loading) {
        return (
            <div className="loading-overlay">
                <div className="spinner spinner-lg" aria-label="Loading" />
                <div className="loading-text">Loading...</div>
            </div>
        );
    }

    // Redirect to login if not authenticated
    if (!isAuthenticated) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // Redirect to tickets if user tries to access admin-only route
    if (adminOnly && !isAdmin) {
        return <Navigate to="/tickets" replace />;
    }

    return children;
};

export default ProtectedRoute;
