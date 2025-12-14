import "./Auth.scss";
import { loginApi } from "../../api/api";
import { toast } from "react-toastify";
import { useState } from "react";

const Login = ({ switchToSignup, onSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email.trim()) return toast.error("Email is required!");
    if (!password.trim()) return toast.error("Password is required!");

    const data = await loginApi({ email, password });

    if (data.success) {
      toast.success("Login Successful!");
      localStorage.setItem("token", data.token);
      localStorage.setItem("userId", data.userId); // save userId
      onSuccess();
    } else {
      toast.error(data.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2 className="auth-title">Login</h2>

        <input
          type="email"
          placeholder="Email"
          className="auth-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="auth-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="auth-btn" onClick={handleLogin}>
          Login
        </button>

        <p className="auth-switch">
          Don’t have an account? <span onClick={switchToSignup}>Signup</span>
        </p>
      </div>
    </div>
  );
};

export default Login;
