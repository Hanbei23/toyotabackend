"use client";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminNavbar from "../components/AdminNavbar";
import Footer from "../components/footer";
import "../assets/css/editStatusAntrian.css";
import moment from "moment";
import api from "../api";
import { Phone, Car } from "lucide-react";

const EditStatus = () => {
  const [queues, setQueues] = useState([]);
  const [selectedDate, setSelectedDate] = useState(moment().format("YYYY-MM-DD"));
  const [alert, setAlert] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");
  }, [navigate]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get(`/antrian/tanggal?tanggal=${selectedDate}`);
        const data = response.data.data;
        const mapped = data.map((item) => ({
          _id: item._id,
          id: item.nomorAntrian,
          name: item.nama,
          phone: item.noHp,
          plate: item.platNomor,
          status: item.status, // simpan status asli
          displayStatus: mapDisplayStatus(item.status),
          vehicleColor: item.pengerjaan || "putih",
          waitingTime: item.waitingTime || 0,
          createdAt: item.createdAt || new Date().toISOString(),
        }));
        setQueues(mapped);
      } catch (error) {
        console.error("Gagal ambil data antrian:", error);
        setQueues([]);
      }
    };
    fetchData();
  }, [selectedDate]);

  const mapDisplayStatus = (status) => {
    switch (status.toLowerCase()) {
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

  const reverseDisplayStatus = (displayStatus) => {
    switch (displayStatus) {
      case "Process":
        return "menunggu";
      case "Finish":
        return "selesai";
      case "Taken":
        return "sudah diambil";
      default:
        return displayStatus.toLowerCase();
    }
  };

  const handleStatusChange = (id, newDisplayStatus) => {
    const updated = queues.map((q) =>
      q.id === id ? { ...q, displayStatus: newDisplayStatus } : q
    );
    setQueues(updated);
  };

  const handleVehicleColorChange = (id, newColor) => {
    const updated = queues.map((q) =>
      q.id === id ? { ...q, vehicleColor: newColor } : q
    );
    setQueues(updated);
  };

  const handleSave = async () => {
    try {
      for (const q of queues) {
        const status = reverseDisplayStatus(q.displayStatus);
        const updateData = {
          status,
          pengerjaan: q.vehicleColor,
        };
        console.log(`PUT /antrian/nomor/${q._id} =>`, updateData);
        await api.put(`/antrian/nomor/${q._id}`, updateData);
      }
      setAlert({ type: "success", message: "Status berhasil disimpan!" });
      setTimeout(() => navigate("/dashboard"), 1500);
    } catch (error) {
      console.error("Gagal menyimpan status:", error);
      setAlert({ type: "error", message: "Gagal menyimpan ke server." });
    }
  };

  const handleCancel = () => {
    setAlert({ type: "info", message: "Perubahan dibatalkan." });
    setTimeout(() => navigate("/dashboard"), 1500);
  };

  return (
    <div className="page-wrapper">
      <AdminNavbar activeMenu="Edit Status" />

      <div className="container">
        <div className="main-header">
          <div className="title-group">
            <h1 className="main-title">Edit Status Antrian</h1>
            <p className="main-subtitle">
              Kelola status antrian pelanggan berdasarkan tanggal
            </p>
          </div>

          <div className="date-input-group">
            <label className="date-label">Pilih Tanggal:</label>
            <div className="date-input-wrapper">
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
              <span className="calendar-icon">📅</span>
            </div>
          </div>
        </div>

        {alert && <div className={`alert ${alert.type}`}>{alert.message}</div>}

        {queues.length === 0 ? (
          <div className="empty-state">
            <p>Tidak ada antrian pada tanggal ini.</p>
          </div>
        ) : (
          <div className="queue-grid">
            {queues.map((queue) => {
              const isRed = queue.vehicleColor === "merah";
              return (
                <div
                  key={queue._id}
                  className={`queue-card ${isRed ? "red-border" : ""}`}
                >
                  <div className="card-header-top">
                    <div
                      className={`queue-number-badge ${
                        isRed ? "red-badge" : "white-badge"
                      }`}
                    >
                      {queue.id}
                    </div>
                  </div>

                  <div className="customer-details-section">
                    <h2 className="customer-name">{queue.name}</h2>
                    <div className="customer-contact">
                      <span className="contact-item">
                        <Phone className="icon" />
                        {queue.phone}
                      </span>
                      <span className="contact-item">
                        <Car className="icon" />
                        {queue.plate}
                      </span>
                    </div>
                  </div>

                  <div className="status-controls">
                    <div className="control-item">
                      <label>STATUS</label>
                      <select
                        className="dustom-dropdown"
                        value={queue.displayStatus}
                        onChange={(e) =>
                          handleStatusChange(queue.id, e.target.value)
                        }
                      >
                        <option value="Process">Process</option>
                        <option value="Finish">Finish</option>
                        <option value="Taken">Taken</option>
                      </select>
                    </div>

                    <div className="control-item">
                      <label>KONDISI KENDARAAN</label>
                      <select
                        className="ustom-dropdown"
                        value={queue.vehicleColor}
                        onChange={(e) =>
                          handleVehicleColorChange(queue.id, e.target.value)
                        }
                      >
                        <option value="putih">Dikerjakan</option>
                        <option value="merah">Belum Dikerjakan</option>
                      </select>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="action-buttons-group">
          <button className="btn-action btn-cancel" onClick={handleCancel}>
            BATAL
          </button>
          <button className="btn-action btn-save" onClick={handleSave}>
            SIMPAN
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default EditStatus;
