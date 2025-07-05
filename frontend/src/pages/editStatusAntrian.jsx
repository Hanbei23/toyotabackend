import React, { useState } from "react";
import "../assets/css/editStatusAntrian.css";

const dataAntrian = [
  {
    id: 1,
    nama: "Deifanneo",
    telp: "091234567890",
    plat: "B 1234 ABC",
    status: "Sudah diambil",
  },
  {
    id: 2,
    nama: "Pandu Arga",
    telp: "089876543321",
    plat: "B 4321 ABC",
    status: "Selesai",
  },
  {
    id: 3,
    nama: "Rafli Firmansyah",
    telp: "081234567890",
    plat: "B 2143 ABC",
    status: "Menunggu",
  },
];

const statusOptions = ["Menunggu", "Selesai", "Sudah diambil"];

const EditStatusAntrian = () => {
  const [antrian, setAntrian] = useState(dataAntrian);
  const [edited, setEdited] = useState(false);

  const handleStatusChange = (id, newStatus) => {
    const updated = antrian.map((item) =>
      item.id === id ? { ...item, status: newStatus } : item
    );
    setAntrian(updated);
    setEdited(true);
  };

  const handleSimpan = () => {
    // Simpan perubahan ke server jika ada
    console.log("Disimpan:", antrian);
    setEdited(false);
  };

  const handleBatal = () => {
    setAntrian(dataAntrian);
    setEdited(false);
  };

  return (
    <div className="edit-antrian-page">
      <h2>Edit Status Antrian</h2>
      <p>Ubah status antrian service untuk setiap pelanggan</p>

      {edited && (
        <div className="notif-edited">
          🔵 Ada perubahan yang belum disimpan
        </div>
      )}

      <div className="antrian-list">
        <h3>Semua Antrian Hari Ini</h3>
        {antrian.map((item, index) => (
          <div className="antrian-card" key={item.id}>
            <div className="nomor">{index + 1}</div>
            <div className="info">
              <strong>{item.nama}</strong>
              <p>📞 {item.telp} &nbsp;&nbsp; 🚗 {item.plat}</p>
            </div>
            <div className="status-box">
              <span className={`status-label ${item.status.toLowerCase()}`}>
                {item.status}
              </span>
              <select
                value={item.status}
                onChange={(e) => handleStatusChange(item.id, e.target.value)}
              >
                {statusOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ))}
      </div>

      <div className="actions">
        <button className="btn-cancel" onClick={handleBatal}>
          🔁 Batalkan Perubahan
        </button>
        <button className="btn-save" onClick={handleSimpan}>
          💾 Simpan Semua
        </button>
      </div>
    </div>
  );
};

export default EditStatusAntrian;
