import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  // localStorage se auth token check karein
  const token = localStorage.getItem("userToken");

  // Agar token hai toh child routes/components ko render karein, 
  // warna login page par redirect kar dein
  return token ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;