import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./components/Auth/Login";
import Signup from "./components/Auth/Signup";
import Chat from "./components/Chat/Chat";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) setIsAuthenticated(true);
  }, []);

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    setIsAuthenticated(false);
    setIsLogin(true);
  };

  const userId = localStorage.getItem("userId");

  return (
    <>
      <ToastContainer position="top-center" />

      {isAuthenticated ? (
        <Routes>
          <Route
            path="/chat"
            element={<Chat userId={userId} onLogout={handleLogout} />}
          />
          <Route
            path="/chat/:sessionId"
            element={<Chat userId={userId} onLogout={handleLogout} />}
          />
          {/* redirect everything else */}
          <Route path="*" element={<Navigate to="/chat" />} />
        </Routes>
      ) : isLogin ? (
        <Login
          switchToSignup={() => setIsLogin(false)}
          onSuccess={handleAuthSuccess}
        />
      ) : (
        <Signup
          switchToLogin={() => setIsLogin(true)}
          onSuccess={handleAuthSuccess}
        />
      )}
    </>
  );
}

export default App;
