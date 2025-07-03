import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import api from "../api"; // Pastikan path sudah sesuai
import "../assets/css/login.css";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleBackToHome = () => {
    navigate("/");
  };

  const handleLogin = async () => {
    if (!email || !password) {
      setErrorMsg("Email dan password wajib diisi");
      return;
    }

    setLoading(true);
    setErrorMsg(""); // Clear error sebelumnya

    try {
      const response = await api.post("/login/sign-in", {
        email,
        password,
      });

      const { token, user } = response.data;

      // Simpan token ke localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      // Redirect ke halaman dashboard
      navigate("/dashboard");
    } catch (error) {
      const msg = error?.response?.data?.message || "Login gagal";
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2 className="welcome">Selamat Datang Kembali</h2>
        <p className="subtitle">
          Masuk ke akun Anda untuk mengakses layanan Toyota
        </p>

        <div className="login-card">
          <h3>Masuk Service Center</h3>
          <p className="desc">
            Akses dashboard manajemen antrian dan sistem administrasi service
            center
          </p>

          {errorMsg && <div className="error-msg">{errorMsg}</div>}

          <label htmlFor="email">Email</label>
          <input
            type="text"
            id="email"
            placeholder="Masukkan Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label htmlFor="password">Kata Sandi</label>
          <div className="password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder="Masukkan kata sandi"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <span
              className="toggle-icon"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </span>
          </div>

          <button className="login-btn" onClick={handleLogin} disabled={loading}>
            {loading ? "Memproses..." : "Login"}
          </button>

          <div
            className="back-link"
            onClick={handleBackToHome}
            style={{ cursor: "pointer" }}
          >
            Kembali ke beranda
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
