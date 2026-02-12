import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔥 BACKEND BASE URL (FROM .env)
  const API = import.meta.env.VITE_API_BASE_URL;

  /* ================= LOGIN ================= */
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await axios.post(
        `${API}/api/admin/login`,
        {
          email: email.toLowerCase().trim(),
          password,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      // ✅ LOGIN SUCCESS
      alert(res.data.message);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("admin", JSON.stringify(res.data.admin));
      localStorage.setItem("domain", res.data.admin.domain);

      navigate("/admin/dashboard");
    } catch (error) {
      console.error("LOGIN ERROR 👉", error);

      // alert(
      //   error.response?.data?.message ||
      //     "Technical error occurred. Please try again."
      // );
    } finally {
      setLoading(false);
    }
  };

  /* ================= FORGOT PASSWORD ================= */
  const handleForgotPassword = async () => {
    const userEmail = prompt("Enter your registered email");

    if (!userEmail) return;

    try {
      const res = await axios.post(
        `${API}/api/admin/forgot-password`,
        {
          email: userEmail.toLowerCase().trim(),
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      alert(res.data.message);
    } catch (error) {
      // alert(
      //   error.response?.data?.message ||
      //     "Failed to process forgot password request"
      // );
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Admin Login</h2>
        <p className="subtitle">Welcome back, Administrator</p>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {/* 🔹 FORGOT PASSWORD */}
          <p className="forgot-password" onClick={handleForgotPassword}>
            Forgot Password?
          </p>

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="register-text">
          Don’t have an account?
          <span onClick={() => navigate("/register")}> Register</span>
        </p>
      </div>
    </div>
  );
};

export default Login;
