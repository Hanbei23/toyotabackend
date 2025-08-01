"use client";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/footer";
import AdminNavbar from "../components/AdminNavbar";
import api from "../api";
import "../assets/css/antrianPages.css";

const AntrianPages = () => {
  const [platNomor, setPlatNomor] = useState("");
  const [queueDate, setQueueDate] = useState("");
  const [searchResult, setSearchResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const mapDisplayStatus = (status) => {
    switch (status?.toLowerCase()) {
      case "menunggu":
        return "Belum Dikerjakan";
      case "selesai":
        return "Dikerjakan";
      case "sudah diambil":
        return "Finish";
      default:
        return status;
    }
  };

  const handleSearch = async () => {
    const trimmedPlat = platNomor.trim();

    if (!trimmedPlat) {
      setErrorMessage("Masukkan plat nomor terlebih dahulu.");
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
        `/antrian/plat/${encodeURIComponent(trimmedPlat)}?tanggalServis=${queueDate}`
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

  return (
    <div className="antrian-wrapper">
      <AdminNavbar />

      <main className="antrian-container">
        <div className="antrian-main-content">
          <div className="antrian-title">
            <h1>Cari Status Antrian</h1>
            <p>Masukkan plat nomor untuk melihat layanan Toyota Anda</p>
          </div>

          <div className="antrian-display-card">
            <div className="antrian-display-content">
              <h2>Lihat Display Antrian</h2>
              <p>Monitor antrian real-time seperti di service center</p>
              <button
                className="signin-btn"
                onClick={() => navigate("/display")}
              >
                Buka Display
              </button>
            </div>
          </div>

          <div className="antrian-search-section">
            <h2>Cari Antrian Anda</h2>
            <div className="antrian-input-row">
              <input
                placeholder="Plat nomor (contoh: B 1234 T)"
                value={platNomor}
                onChange={(e) => setPlatNomor(e.target.value)}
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
              Jika tidak dapat menemukan antrian atau mengalami kendala, hubungi
              customer service kami.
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
