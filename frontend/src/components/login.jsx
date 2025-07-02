import React, { useState } from "react";
import { Eye, EyeOff, X, ArrowLeft } from "lucide-react";
import "../assets/css/login.css";

const login = ({ onClose }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    serviceId: "",
    password: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle login logic here
    console.log("Login data:", formData);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="login-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>
          <X size={24} />
        </button>
        
        <div className="login-content">
          <div className="login-header">
            <h1>Selamat Datang Kembali</h1>
            <p>Masuk ke akun Anda untuk mengakses layanan Toyota</p>
          </div>

          <div className="login-form-container">
            <h2>Masuk Service Center</h2>
            <p className="form-subtitle">
              Akses dashboard manajemen antrian dan sistem administrasi service center
            </p>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="serviceId">ID Service center</label>
                <input
                  type="text"
                  id="serviceId"
                  name="serviceId"
                  placeholder="Masukkan ID service center"
                  value={formData.serviceId}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Kata Sandi</label>
                <div className="password-input-container">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    placeholder="Masukkan kata sandi"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={togglePasswordVisibility}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <button type="submit" className="login-button">
                Login
              </button>
            </form>

            <button className="back-link" onClick={onClose}>
              <ArrowLeft size={16} />
              Kembali ke beranda
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default login;