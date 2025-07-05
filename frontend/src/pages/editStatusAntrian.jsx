import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminNavbar from "../components/AdminNavbar";
import Footer from "../components/footer";
import { useQueues } from "../context/QueueContext";
import "../assets/css/editStatusAntrian.css";

const EditStatus = () => {
  const { queues, setQueues } = useQueues();
  const [localQueues, setLocalQueues] = useState([]);
  const [alert, setAlert] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    setLocalQueues(queues);
  }, [queues]);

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

  return (
    <div className="edit-status-wrapper">
      <AdminNavbar activeMenu="Edit Status" />

      <main className="edit-status-container">
        <h1 className="page-title">Edit Status Antrian</h1>
        <p className="page-subtitle">Kelola status antrian pelanggan secara efisien</p>

        {alert && (
          <div className={`alert-box ${alert.type}`}>
            {alert.message}
          </div>
        )}

        {localQueues.map((queue) => (
          <div className="queue-card" key={queue.id}>
            <div className="queue-number">#{queue.id}</div>

            <div className="queue-info">
              <h3>{queue.name}</h3>
              <p>📞 {queue.phone} | 🚗 {queue.plate}</p>
            </div>

            <div className="queue-status">
              <span className={`status-label ${queue.status.toLowerCase().replace(/\s/g, "-")}`}>
                {queue.status}
              </span>
              <select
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
