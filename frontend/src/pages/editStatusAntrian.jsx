import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminNavbar from "../components/AdminNavbar";
import Footer from "../components/footer";
import "../assets/css/editStatusAntrian.css";
import moment from "moment";
import api from "../api"; // Axios instance

const EditStatus = () => {
  const [queues, setQueues] = useState([]);
  const [selectedDate, setSelectedDate] = useState(moment().format("YYYY-MM-DD"));
  const [alert, setAlert] = useState(null);
  const navigate = useNavigate();

  // Cek token login
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");
  }, [navigate]);

  // Ambil data antrian dari backend berdasarkan tanggal
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get(`/antrian/tanggal?tanggal=${selectedDate}`);
        const data = response.data.data;

        const mapped = data.map((item) => ({
          _id: item._id, // penting untuk PUT by Mongo ID
          id: item.nomorAntrian,
          name: item.nama,
          phone: item.noHp,
          plate: item.platNomor,
          status: mapStatus(item.status),
        }));

        setQueues(mapped);
      } catch (error) {
        console.error("Gagal ambil data antrian:", error);
        setQueues([]);
      }
    };

    fetchData();
  }, [selectedDate]);

  // Ubah status untuk tampilan
  const mapStatus = (status) => {
    switch (status) {
      case "menunggu": return "Menunggu";
      case "selesai": return "Selesai";
      case "sudah diambil": return "Sudah Diambil";
      default: return status;
    }
  };

  // Ubah status untuk backend
  const reverseMapStatus = (status) => {
    switch (status) {
      case "Menunggu": return "menunggu";
      case "Selesai": return "selesai";
      case "Sudah Diambil": return "sudah diambil";
      default: return status.toLowerCase();
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Menunggu": return "status-waiting";
      case "Selesai": return "status-done";
      case "Sudah Diambil": return "status-picked";
      default: return "";
    }
  };

  const handleStatusChange = (id, newStatus) => {
    const updated = queues.map((q) =>
      q.id === id ? { ...q, status: newStatus } : q
    );
    setQueues(updated);
  };

  const handleSave = async () => {
    try {
      for (const q of queues) {
        const status = reverseMapStatus(q.status);
        console.log(`PUT /antrian/nomor/${q._id} => { status: "${status}" }`);
        await api.put(`/antrian/nomor/${q._id}`, { status });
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

        {queues.length === 0 ? (
          <p className="no-data">Tidak ada antrian pada tanggal ini.</p>
        ) : (
          <div className="queue-list">
            {queues.map((queue) => (
              <div className="queue-card" key={queue._id}>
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
          <button className="cancel-btn" onClick={handleCancel}>Batal</button>
          <button className="save-btn" onClick={handleSave}>Simpan</button>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default EditStatus;
