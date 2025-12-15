// App.jsx
import React from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom"; // <-- GANTI BROWSER ROUTER DENGAN HASH ROUTER
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Logout from "./pages/Logout";
import "./App.css";

const App = () => {
    return (
        <div className="app-container">
            <Router> {/* <-- GUNAKAN Router (alias dari HashRouter) */}
                <Routes>
                    <Route path="/" element={
                        <ProtectedRoute>
                            <Layout />
                        </ProtectedRoute>
                    }>
                        <Route index element={<Dashboard />} />
                        <Route path="/profile" element={<Profile />} />
                        <Route path="/logout" element={<Logout />} />
                    </Route>
                    <Route path="/login" element={<Login />} />
                </Routes>
            </Router>
        </div>
    );
}

export default App;