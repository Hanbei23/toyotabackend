import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminNavbar from "../components/AdminNavbar";
import Footer from "../components/footer";
import { useQueues } from "../context/QueueContext";
import "../assets/css/editStatusAntrian.css";
import moment from "moment";

const EditStatus = () => {
  const { queues, setQueues } = useQueues();
  const [localQueues, setLocalQueues] = useState([]);
  const [filteredQueues, setFilteredQueues] = useState([]);
  const [selectedDate, setSelectedDate] = useState(moment().format("YYYY-MM-DD"));
  const [alert, setAlert] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  useEffect(() => {
    setLocalQueues(queues);
  }, [queues]);

  useEffect(() => {
    const filtered = localQueues.filter(
      (q) => moment(q.tanggalServis).format("YYYY-MM-DD") === selectedDate
    );
    setFilteredQueues(filtered);
  }, [localQueues, selectedDate]);

  const handleStatusChange = (id, newStatus) => {
    const updated = localQueues.map((q) =>
      q.id === id ? { ...q, status: newStatus } : q
    );
    setLocalQueues(updated);
  };

  const handleSave = () => {
    setQueues(localQueues);
    setAlert({ type: "success", message: "Status antrian berhasil disimpan!" });
    setTimeout(() => navigate("/dashboard"), 1500);
  };

  const handleCancel = () => {
    setAlert({ type: "info", message: "Perubahan dibatalkan." });
    setTimeout(() => navigate("/dashboard"), 1500);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Menunggu":
        return "status-waiting";
      case "Selesai":
        return "status-done";
      case "Sudah Diambil":
        return "status-picked";
      default:
        return "";
    }
  };

  return (
    <div className="edit-status-wrapper">
      <AdminNavbar activeMenu="Edit Status" />

      <main className="edit-status-container">
        <h1 className="page-title">Edit Status Antrian</h1>
        <p className="page-subtitle">Kelola status antrian pelanggan berdasarkan tanggal</p>

        <div className="filter-date">
          <label htmlFor="date">Pilih Tanggal Antrian: </label>
          <input
            type="date"
            id="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>

        {alert && (
          <div className={`alert-box ${alert.type}`}>
            {alert.message}
          </div>
        )}

        {filteredQueues.length === 0 ? (
          <p className="no-data">Tidak ada antrian pada tanggal ini.</p>
        ) : (
          <div className="queue-list">
            {filteredQueues.map((queue) => (
              <div className="queue-card" key={queue.id}>
                <div className="queue-number">#{queue.id}</div>

                <div className="queue-info">
                  <h3>{queue.name}</h3>
                  <p>📞 {queue.phone} | 🚗 {queue.plate}</p>
                </div>

                <div className="queue-status">
                  <span className={`status-badge ${getStatusColor(queue.status)}`}>
                    {queue.status}
                  </span>

                  <select
                    className="status-select"
                    value={queue.status}
                    onChange={(e) => handleStatusChange(queue.id, e.target.value)}
                  >
                    <option value="Menunggu">Menunggu</option>
                    <option value="Selesai">Selesai</option>
                    <option value="Sudah Diambil">Sudah Diambil</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="button-group">
          <button className="cancel-btn" onClick={handleCancel}>
            Batal
          </button>
          <button className="save-btn" onClick={handleSave}>
            Simpan
          </button>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default EditStatus;
