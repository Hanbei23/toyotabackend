import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/tambahAntrian.css";
import AdminNavbar from "../components/AdminNavbar";
import Footer from "../components/footer";
import api from "../api";

// Toast
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Context
import { useQueues } from "../context/QueueContext";

const TambahAntrian = () => {
  const navigate = useNavigate();
  const { addQueue } = useQueues();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  const [formData, setFormData] = useState({
    nama: "",
    noHp: "",
    platNomor: "",
    jenisMobil: "",
    tanggalServis: "",
    keterangan: "",
    oli: "",
    jamSelesai: "", // ✅
  });


  const [loading, setLoading] = useState(false);

  const handleCancel = () => {
    setFormData({
      nama: "",
      noHp: "",
      platNomor: "",
      jenisMobil: "",
      tanggalServis: "",
      keterangan: "",
      oli: "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { nama, noHp, platNomor, jenisMobil, tanggalServis, oli } =
      formData;

    if (
      !nama ||
      !noHp ||
      !platNomor ||
      !jenisMobil ||
      !tanggalServis ||
      !oli
    ) {
      toast.warn("⚠️ Semua field wajib diisi!");
      return;
    }

    try {
      setLoading(true);
      const response = await api.post("/antrian/add", formData);
      addQueue(response.data);
      toast.success("✅ Antrian berhasil ditambahkan!");
      setTimeout(() => navigate("/dashboard"), 1000);
    } catch (error) {
      console.error(error);
      const msg = error.response?.data?.message || "Gagal menambahkan antrian";
      toast.error("❌ " + msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="tambah-antrian-page">
      <AdminNavbar />

      <div className="container">
        <h1 className="title">Tambah Antrian Baru</h1>
        <p className="subtitle">
          Masukkan data pelanggan dan kendaraan untuk mendaftarkan antrian
          service Toyota
        </p>

        <div className="form-card">
          <h2 className="form-title">Formulir Pendaftaran Antrian</h2>
          <p className="form-subtitle">
            Lengkapi semua data yang diperlukan untuk mendaftarkan antrian
            service kendaraan
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Nama Pelanggan*</label>
                <input
                  type="text"
                  name="nama"
                  placeholder="Masukkan nama lengkap"
                  value={formData.nama}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Nomor Hp*</label>
                <input
                  type="text"
                  name="noHp"
                  placeholder="08xxxxxxxxxx"
                  value={formData.noHp}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Plat Nomor*</label>
                <input
                  type="text"
                  name="platNomor"
                  placeholder="B 1234 ABC"
                  value={formData.platNomor}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Jenis Mobil*</label>
                <input
                  type="text"
                  name="jenisMobil"
                  placeholder="Contoh: Toyota Avanza"
                  value={formData.jenisMobil}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Jenis Oli*</label>
                <select
                  name="oli"
                  value={formData.oli}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="">-- Pilih Jenis Oli --</option>
                  <option value="gold">🟨 Gold</option>
                  <option value="synthetic">⚪ Synthetic</option>
                  <option value="full synthtic">🟩 Full Synthetic</option>
                </select>
              </div>

              <div className="form-group">
                <label>Tanggal Servis*</label>
                <input
                  type="date"
                  name="tanggalServis"
                  value={formData.tanggalServis}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>
            </div>
            <div className="form-group">
              <label>Jam Estimasi Selesai</label>
              <input
                type="time"
                name="jamSelesai"
                value={formData.jamSelesai}
                onChange={handleChange}
                className="input-field"
                placeholder="Contoh: 14:30"
              />
            </div>

            <div className="form-group">
              <label>Keterangan</label>
              <textarea
                name="keterangan"
                placeholder="(opsional)"
                value={formData.keterangan}
                onChange={handleChange}
                className="textarea-field"
              ></textarea>
            </div>

            <div className="button-group">
              <button type="submit" className="btn-save" disabled={loading}>
                {loading ? "⏳ Menyimpan..." : " Simpan Antrian"}
              </button>
              <button
                type="button"
                className="btn-cancel"
                onClick={handleCancel}
              >
                Batal
              </button>
            </div>
          </form>
        </div>
      </div>

      <Footer />
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default TambahAntrian;
