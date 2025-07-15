"use client";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Footer from "../components/footer";
import api from "../api"; // pastikan path-nya sesuai struktur folder
import "../assets/css/antrianPages.css"; // tetap import CSS antrian

const AntrianPages = () => {
  const [queueNumber, setQueueNumber] = useState("");
  const [queueDate, setQueueDate] = useState("");
  const [searchResult, setSearchResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const handleSearch = async () => {
    if (!queueNumber.trim()) {
      setErrorMessage("Masukkan nomor antrian terlebih dahulu.");
      return;
    }
    if (!queueDate.trim()) {
      setErrorMessage("Masukkan tanggal antrian terlebih dahulu.");
      return;
    }

    setIsLoading(true);
    setSearchResult(null);
    setErrorMessage("");

    try {
      const response = await api.get(
        `/antrian/nomor/${encodeURIComponent(queueNumber)}?tanggalServis=${queueDate}`
      );

      const data = response.data;

      setSearchResult({
        queueNumber: data.nomorAntrian,
        platNomor: data.platNomor,
        lokasi: data.lokasi,
        status: mapDisplayStatus(data.status),
        tanggal: queueDate,
        found: true,
      });
    } catch (error) {
      if (error.response?.status === 404) {
        setErrorMessage("Antrian tidak ditemukan pada tanggal tersebut.");
      } else {
        setErrorMessage("Terjadi kesalahan saat mencari antrian.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const mapDisplayStatus = (status) => {
    switch (status?.toLowerCase()) {
      case "menunggu":
        return "Process";
      case "selesai":
        return "Finish";
      case "sudah diambil":
        return "Taken";
      default:
        return status;
    }
  };

  return (
    <div className="antrian-wrapper">
      <nav className="antrian-navbar">
        <div className="antrian-navbar-container">
          <img
            src="https://logos-world.net/wp-content/uploads/2020/04/Toyota-Logo.png"
            alt="Toyota Logo"
            className="logo"
          />
          <Link to="/" className="back-to-home">
            ← Kembali ke Dashboard
          </Link>
        </div>
      </nav>

      <main className="antrian-container">
        <div className="antrian-main-content">
          <div className="antrian-title">
            <h1>Cari Status Antrian</h1>
            <p>Masukkan nomor antrian untuk melihat layanan Toyota Anda</p>
          </div>

          <div className="antrian-display-card">
            <div className="antrian-display-content">
              <h2>Lihat Display Antrian</h2>
              <p>Monitor antrian real-time seperti di service center</p>
              <button className="signin-btn" onClick={() => navigate("/display-user")}>
                Buka Display
              </button>
            </div>
          </div>

          <div className="antrian-search-section">
            <h2>Cari Antrian Anda</h2>
            <div className="antrian-input-row">
              <input
                placeholder="Nomor antrian (contoh: A-2025-001)"
                value={queueNumber}
                onChange={(e) => setQueueNumber(e.target.value)}
                disabled={isLoading}
              />
              <input
                type="date"
                value={queueDate}
                onChange={(e) => setQueueDate(e.target.value)}
                disabled={isLoading}
              />
              <button onClick={handleSearch} disabled={isLoading}>
                {isLoading ? "Mencari..." : "Cari"}
              </button>
            </div>
            {errorMessage && <p className="antrian-error">{errorMessage}</p>}
          </div>

          {searchResult && (
            <div className="antrian-result-section">
              <h2>Antrian Ditemukan</h2>
              <div className="antrian-result-item">
                <span>Nomor:</span>
                <span>{searchResult.queueNumber}</span>
              </div>
              <div className="antrian-result-item">
                <span>Plat Nomor:</span>
                <span>{searchResult.platNomor}</span>
              </div>
              <div className="antrian-result-item">
                <span>Lokasi:</span>
                <span>{searchResult.lokasi}</span>
              </div>
              <div className="antrian-result-item">
                <span>Status:</span>
                <span>{searchResult.status}</span>
              </div>
              <div className="antrian-result-item">
                <span>Tanggal:</span>
                <span>{searchResult.tanggal}</span>
              </div>
            </div>
          )}

          <div className="antrian-help-section">
            <h3>Butuh Bantuan?</h3>
            <p>
              Jika tidak dapat menemukan antrian atau mengalami kendala, hubungi customer service kami.
            </p>
            <button>📞 Telepon (021) 5512730 TOYOTA-1</button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AntrianPages;
