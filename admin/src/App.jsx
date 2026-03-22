import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import { Routes, Route } from "react-router-dom";
import Add from "./pages/Add";
import List from "./pages/List";
import Orders from "./pages/Orders";
import Login from "./components/Login";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AddSupplier from "./pages/AddSupplier";
import AddSupplierList from "./pages/AddSupplierList";
import AddEmployee from "./pages/AddEmployee";
import EmployeeList from "./pages/EmployeeList";
import ShopReveiws from "./pages/ShopReveiws";
import UserList from "./pages/UserList";
import AdminProtectedRoute from "./components/AdminProtectedRoute";

export const backendUrl = import.meta.env.VITE_BACKEND_URL;
export const currency = "Rs.";

const App = () => {
  const [token, setToken] = useState(localStorage.getItem("adminToken"));
  const role = localStorage.getItem("role");

  useEffect(() => {
    // 1. Check the URL for parameters
    const queryParams = new URLSearchParams(window.location.search);
    const urlToken = queryParams.get("token");
    const urlRole = queryParams.get("role");
    const urlName = queryParams.get("name");

    if (urlToken) {
      // 2. Save them to the Admin Panel's local storage
      localStorage.setItem("adminToken", urlToken);
      localStorage.setItem("role", urlRole);
      localStorage.setItem("adminName", urlName);

      // 3. Update state
      setToken(urlToken);

      // 4. Clean the URL (remove the token from the browser bar for security)
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <ToastContainer />
      <>
        <Navbar setToken={setToken} />
        <hr />
        <div className="flex w-full">
          <Sidebar role={role} />
          <div className="w-[70%] mx-auto ml-[max(5vw,25px)] my-8">
            <Routes>
              {/* Shared Routes (Admin & Employee) */}
              <Route
                path="/orders"
                element={
                  <AdminProtectedRoute>
                    <Orders token={token} />
                  </AdminProtectedRoute>
                }
              />
              <Route
                path="/list"
                element={
                  <AdminProtectedRoute>
                    <List token={token} />
                  </AdminProtectedRoute>
                }
              />
              <Route
                path="/AddSupplier"
                element={
                  <AdminProtectedRoute requiredRole="admin">
                    <AddSupplier />
                  </AdminProtectedRoute>
                }
              />
              <Route
                path="/AddSupplierList"
                element={
                  <AdminProtectedRoute>
                    <AddSupplierList token={token} />
                  </AdminProtectedRoute>
                }
              />
              <Route
                path="/ShopReviews"
                element={
                  <AdminProtectedRoute>
                    <ShopReveiws token={token} />
                  </AdminProtectedRoute>
                }
              />
              <Route
                path="/add"
                element={
                  <AdminProtectedRoute>
                    <Add />
                  </AdminProtectedRoute>
                }
              />

              {/* Admin Only Routes */}
              <Route
                path="/AddEmployee"
                element={
                  <AdminProtectedRoute requiredRole="admin">
                    <AddEmployee />
                  </AdminProtectedRoute>
                }
              />
              <Route
                path="/EmployeeList"
                element={
                  <AdminProtectedRoute requiredRole="admin">
                    <EmployeeList token={token} />
                  </AdminProtectedRoute>
                }
              />
              <Route
                path="/UserList"
                element={
                  <AdminProtectedRoute>
                    <UserList />
                  </AdminProtectedRoute>
                }
              />
            </Routes>
          </div>
        </div>
      </>
    </div>
  );
};

export default App;
