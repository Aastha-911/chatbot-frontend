import "./Auth.scss";
import { signupApi } from "../../api/api";
import { toast } from "react-toastify";
import { useState } from "react";

const Signup = ({ switchToLogin, onSuccess }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    if (!name.trim()) return toast.error("Name is required!");
    if (!email.trim()) return toast.error("Email is required!");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return toast.error("Invalid email format!");

    if (password.length < 6)
      return toast.error("Password must be at least 6 characters!");

    const data = await signupApi({ name, email, password });

    if (data.success) {
      toast.success("Signup Successful!");
      localStorage.setItem("token", data.token);
      localStorage.setItem("userId", data.user.id); // save userId
      onSuccess();
    } else {
      toast.error(data.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2 className="auth-title">Signup</h2>

        <input
          type="text"
          placeholder="Full Name"
          className="auth-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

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

        <button className="auth-btn" onClick={handleSignup}>
          Create Account
        </button>

        <p className="auth-switch">
          Already have an account? <span onClick={switchToLogin}>Login</span>
        </p>
      </div>
    </div>
  );
};

export default Signup;
