import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

export default function ProtectedRoute() {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const storedUser = localStorage.getItem('currentUser');
  let user = null;

  try {
    if (storedUser) {
      user = JSON.parse(storedUser);
    }
  } catch (e) {
    console.error("Failed to parse user from local storage", e);
  }

  // Check if unauthenticated OR not an admin
  if (!isLoggedIn || !user || user.role?.toLowerCase() !== 'admin') {
    return <Navigate to="/login" replace />;
  }

  // but using Outlet makes it clean for routing nested routes.
  return <Outlet />;
}
