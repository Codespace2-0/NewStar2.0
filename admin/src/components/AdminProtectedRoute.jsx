import React from "react";
import { Navigate } from "react-router-dom";

const AdminProtectedRoute = ({ children, requiredRole }) => {
  const token = localStorage.getItem("adminToken");
  const userRole = localStorage.getItem("role");

  // If not logged in as staff, send to main shop login
  if (!token) {
    window.location.href = "http://localhost:5173/";
    return null;
  }

  // If page is admin-only and user is just an employee
  if (requiredRole === "admin" && userRole !== "admin") {
    return <Navigate to="/orders" replace />;
  }

  return children;
};

export default AdminProtectedRoute;
