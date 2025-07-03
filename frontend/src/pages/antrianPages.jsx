"use client";

import { useState } from "react";
import Footer from "../components/footer";
import "../assets/css/antrianPages.css";
import { Link } from "react-router-dom";

const AntrianPages = () => {
  const [queueNumber, setQueueNumber] = useState("");
  const [queueDate, setQueueDate] = useState("");
  const [searchResult, setSearchResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = () => {
    if (!queueNumber.trim()) {
      alert("Masukkan nomor antrian terlebih dahulu");
      return;
    }
    if (!queueDate.trim()) {
      alert("Masukkan tanggal antrian terlebih dahulu");
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      // Mock data - in real app, this would come from API
      const mockResult = {
        queueNumber: queueNumber,
        platNomor: "B 1901",
        lokasi: "Tunas Toyota Cimone",
        status: "Menunggu",
        tanggal: queueDate,
        found: true,
      };

      setSearchResult(mockResult);
      setIsLoading(false);
    }, 1500);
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
                disabled={isLoading}
              />
              <input
                className="input"
                type="date"
                value={queueDate}
                onChange={(e) => setQueueDate(e.target.value)}
                disabled={isLoading}
              />
              <button
                className={`button ${isLoading ? "loading" : ""}`}
                onClick={handleSearch}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <span className="spinner"></span>
                    Mencari...
                  </>
                ) : (
                  "Cari"
                )}
              </button>
            </div>
          </div>

          {/* Search Result Section */}
          {searchResult && (
            <div className="result-section">
              <div className="result-header">
                <h2 className="result-title">Antrian Ditemukan</h2>
                <span className="result-status active">Aktif</span>
              </div>
              <div className="result-content">
                <div className="result-item">
                  <span className="result-label">Nomor Antrian:</span>
                  <span className="result-value">
                    #{searchResult.queueNumber}
                  </span>
                </div>
                <div className="result-item">
                  <span className="result-label">Plat Nomor:</span>
                  <span className="result-value">{searchResult.platNomor}</span>
                </div>
                <div className="result-item">
                  <span className="result-label">Lokasi:</span>
                  <span className="result-value">{searchResult.lokasi}</span>
                </div>
                <div className="result-item">
                  <span className="result-label">Status:</span>
                  <span className="result-value status-waiting">
                    {searchResult.status}
                  </span>
                </div>
                <div className="result-item">
                  <span className="result-label">Tanggal:</span>
                  <span className="result-value">{searchResult.tanggal}</span>
                </div>
              </div>
            </div>
          )}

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
