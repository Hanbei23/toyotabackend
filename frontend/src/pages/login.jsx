import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/login.css";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate(); // untuk navigasi antar halaman

  const handleBackToHome = () => {
    navigate("/"); // arahkan ke halaman beranda (Landing Page)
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

          <label htmlFor="serviceId">ID Service center</label>
          <input
            type="text"
            id="serviceId"
            placeholder="Masukkan ID service center"
          />

          <label htmlFor="password">Kata Sandi</label>
          <div className="password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder="Masukkan kata sandi"
            />
          </div>

          <button className="login-btn">Login</button>

          {/* Tombol kembali ke beranda */}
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
