import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';

const PrivateRoute = ({ children, adminOnly = false }) => {
  const { isLoggedIn, isAdmin } = useAuth();

  if (!isLoggedIn) {
    // User not logged in
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && !isAdmin) {
    // User is logged in but not admin
    return <Navigate to="/" replace />;
  }

  return children;
};

export default PrivateRoute;
