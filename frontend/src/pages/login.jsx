import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import "../assets/css/login.css";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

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
            Akses dashboard manajemen antrian dan sistem administrasi service center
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
            <span
              className="toggle-icon"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </span>
          </div>

          <button className="login-btn">Login</button>

          <div className="back-link">
            &lt; Kembali ke beranda
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
