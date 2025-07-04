import React from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/editAntrian.css";
import Navbar from "../components/navbar"; //  pastikan huruf besar kecil sesuai nama file
import Footer from "../components/footer";

const EditAntrian = () => {
  const navigate = useNavigate();

  const handleCancel = () => {
    document.querySelector("form").reset();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    navigate("/"); // ubah ke / jika daftar antrian belum ada
  };

  return (
    <div className="edit-antrian-page">
      <Navbar />

      <div className="container">
        <button className="back-link" onClick={handleBack}>
          ← Kembali ke Daftar Antrian
        </button>

        <h1 className="title">Edit Data Antrian</h1>
        <p className="subtitle">
          Perbarui data pelanggan atau kendaraan pada antrian yang sudah ada
        </p>

        <div className="form-card">
          <h2 className="form-title">Formulir Edit Antrian</h2>
          <p className="form-subtitle">
            Silakan ubah data di bawah sesuai kebutuhan
          </p>

          <form>
            <div className="form-row">
              <div className="form-group">
                <label>Nama Pelanggan*</label>
                <input type="text" defaultValue="Andi Wijaya" />
              </div>
              <div className="form-group">
                <label>Nomor Hp*</label>
                <input type="text" defaultValue="081234567890" />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Plat Nomor*</label>
                <input type="text" defaultValue="B 1234 ABC" />
              </div>
              <div className="form-group">
                <label>Jenis Mobil*</label>
                <input type="text" defaultValue="Toyota Avanza" />
              </div>
            </div>

            <div className="form-group">
              <label>Tanggal Service*</label>
              <input type="date" defaultValue="2025-07-03" />
            </div>

            <div className="form-group">
              <label>Keterangan</label>
              <textarea defaultValue="Service rutin dan ganti oli." />
            </div>

            <div className="button-group">
              <button type="submit" className="btn-save">💾 Simpan Perubahan</button>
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

export default EditAntrian;
