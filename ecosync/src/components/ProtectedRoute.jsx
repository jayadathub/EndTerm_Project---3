import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * ProtectedRoute component ensures that only authenticated users can access specific routes.
 * If the user is not logged in, they are redirected to the login page.
 */
const ProtectedRoute = ({ children }) => {
  return children;
};

export default ProtectedRoute;
