import React, { useState } from "react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import "../assets/css/antrianPages.css";
import { Link } from "react-router-dom";


const AntrianPages = () => {
  const [queueNumber, setQueueNumber] = useState("");

  const handleSearch = () => {
    if (queueNumber.trim()) {
      alert(`Mencari antrian: ${queueNumber}`);
      // Add your search logic here
    } else {
      alert("Masukkan nomor antrian terlebih dahulu");
    }
  };

  const handleDisplayQueue = () => {
    alert("Membuka display antrian...");
    // Add your display logic here
  };

  return (
    <div className="page-wrapper">
      {/* Navbar khusus Antrian */}
      <nav className="navbar antrian-navbar">
        <div className="navbar-container">
          <img
            src="https://logos-world.net/wp-content/uploads/2020/04/Toyota-Logo.png"
            alt="Toyota Logo"
            className="logo"
          />
          <Link to="/" className="back-to-home">
            ← Kembali ke beranda
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container">
        <div className="main-content">
          {/* Title Section */}
          <div className="title-section">
            <h1 className="main-title">Cari Status Antrian</h1>
            <p className="subtitle">
              Masukkan nomor antrian untuk melihat antrian layanan Toyota Anda
            </p>
          </div>

          {/* Queue Display Section */}
          <div className="queue-display-card">
            <div className="queue-display-content">
              <div className="queue-display-info">
                <h2>Lihat Display Antrian</h2>
                <p>Monitor antrian real-time seperti di service center</p>
              </div>
              <button onClick={handleDisplayQueue} className="display-button">
                <span>📺</span>
                Buka Display
              </button>
            </div>
          </div>

          {/* Search Queue Section */}
          <div className="section">
            <h2>Cari Antrian Anda</h2>
            <p>
              Masukkan nomor antrian yang terdaftar untuk melihat status antrian
            </p>
            <div
              style={{
                display: "flex",
                gap: "10px",
                marginTop: 10,
                flexWrap: "wrap",
              }}
            >
              <input
                className="input"
                placeholder="Masukkan nomor antrian (contoh: A-2025-001)"
                value={queueNumber}
                onChange={(e) => setQueueNumber(e.target.value)}
              />
              <input className="input" type="date" />
              <button className="button" onClick={handleSearch}>
                🔍 Cari
              </button>
            </div>
          </div>

          {/* Help Section */}
          <div className="help-card">
            <div className="help-content">
              <h3 className="help-title">Butuh Bantuan ?</h3>
              <p className="help-description">
                Jika Anda tidak dapat menemukan antrian atau mengalami masalah,
                hubungi customer service kami
              </p>
              <button className="help-button">
                <span>📞</span>
                Telepon (021) 5512730 TOYOTA-1
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default AntrianPages;
