import React from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/tambahAntrian.css";
import Navbar from "../components/navbar";
import Footer from "../components/footer";

const TambahAntrian = () => {
  const navigate = useNavigate();

  const handleCancel = () => {
    document.querySelector("form").reset();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToLanding = () => {
    navigate("/"); // arahkan ke LandingPage
  };

  return (
    <div className="tambah-antrian-page">
      <Navbar />

      <div className="container">
        <button className="back-link" onClick={handleBackToLanding}>
          ← Kembali ke Beranda
        </button>

        <h1 className="title">Tambah Antrian Baru</h1>
        <p className="subtitle">
          Masukkan data pelanggan dan kendaraan untuk mendaftarkan antrian service Toyota
        </p>

        <div className="form-card">
          <h2 className="form-title">Formulir Pendaftaran Antrian</h2>
          <p className="form-subtitle">
            Lengkapi semua data yang diperlukan untuk mendaftarkan antrian service kendaraan
          </p>

          <form>
            <div className="form-row">
              <div className="form-group">
                <label>Nama Pelanggan*</label>
                <input type="text" placeholder="Masukkan nama lengkap" />
              </div>
              <div className="form-group">
                <label>Nomor Hp*</label>
                <input type="text" placeholder="08xxxxxxxxxx" />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Plat Nomor*</label>
                <input type="text" placeholder="B 1234 ABC" />
              </div>
              <div className="form-group">
                <label>Jenis Mobil*</label>
                <input type="text" placeholder="Masukkan jenis mobil (contoh: Toyota Avanza)" />
              </div>
            </div>

            <div className="form-group">
              <label>Tanggal Service*</label>
              <input type="date" />
            </div>

            <div className="form-group">
              <label>Keterangan</label>
              <textarea placeholder="Masukkan detail pekerjaan yang akan dilakukan (opsional)...."></textarea>
            </div>

            <div className="button-group">
              <button type="submit" className="btn-save">🔒 Simpan Antrian</button>
              <button type="button" className="btn-cancel" onClick={handleCancel}>
                Batal
              </button>
            </div>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default TambahAntrian;
