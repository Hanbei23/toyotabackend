import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import AdminNavbar from "../components/AdminNavbar";
import Footer from "../components/footer";
import api from "../api";
import "../assets/css/dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [queues, setQueues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalAntrian: 0,
    menunggu: 0,
    proses: 0,
    sudahDiambil: 0,
  });

  // ✅ Amankan status
  const mapStatus = (status) => {
    if (!status || typeof status !== "string") return "❓ Tidak Diketahui";
    switch (status.toLowerCase()) {
      case "menunggu":
        return "Diterima";
      case "proses":
        return "Sedang Dikerjakan";
      case "sudah diambil":
        return "Selesai";
      default:
        return "❓ Tidak Diketahui";
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setIsAuthenticated(false);
      navigate("/login");
      return;
    }
    setIsAuthenticated(true);
  }, [navigate]);

  useEffect(() => {
    if (!isAuthenticated) return;

    const fetchAntrian = async () => {
      try {
        const response = await api.get("/antrian/now");
        const { data, summary, total } = response.data;

        const mapped = data.map((item) => ({
          id: item._id,
          name: item.nama,
          phone: item.noHp,
          plate: item.platNomor,
          nomorAntrian: item.nomorAntrian,
          status: item.status || "unknown",
          displayStatus: mapStatus(item.status),
        }));

        setQueues(mapped);
        setStats({
        totalAntrian: total ?? 0,
        menunggu: summary.menunggu ?? 0,
        proses: summary.proses ?? 0,
        sudahDiambil: summary.sudahDiambil ?? 0, 
        });
      } catch (error) {
        console.error("Gagal memuat antrian:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAntrian();
  }, [isAuthenticated]);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Yakin ingin menghapus?",
      text: "Data antrian ini akan dihapus secara permanen.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya, hapus!",
      cancelButtonText: "Batal",
    });

    if (result.isConfirmed) {
      try {
        const token = localStorage.getItem("token");
        await api.delete(`/antrian/nomor/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const updated = queues.filter((q) => q.id !== id);
        setQueues(updated);

        Swal.fire("Berhasil!", "Data antrian berhasil dihapus.", "success");
      } catch (error) {
        console.error("Gagal menghapus antrian:", error);
        Swal.fire("Gagal!", "Terjadi kesalahan saat menghapus.", "error");
      }
    }
  };

  if (isAuthenticated === null) {
    return (
      <div className="dashboard-wrapper">
        <p>⏳ Memeriksa autentikasi...</p>
      </div>
    );
  }

  if (isAuthenticated === false) {
    return null;
  }

  if (loading) {
    return (
      <div className="dashboard-wrapper">
        <AdminNavbar activeMenu="Dashboard" />
        <main className="dashboard-container">
          <p>⏳ Memuat data antrian...</p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="dashboard-wrapper">
      <AdminNavbar activeMenu="Dashboard" />
      <main className="dashboard-container">
        <h1>Dashboard Antrian</h1>

        <div className="stats-row">
          <div className="stat-card sky">
            <span className="label">Total Antrian</span>
            <div className="value">{stats.totalAntrian}</div>
          </div>
          <div className="stat-card orange">
            <span className="label">Diterima</span>
            <div className="value">{stats.menunggu}</div>
          </div>
          <div className="stat-card green">
            <span className="label">Sedang Dikerjakan</span>
            <div className="value">{stats.proses}</div>
          </div>
          <div className="stat-card blue">
            <span className="label">Selesai</span>
            <div className="value">{stats.sudahDiambil}</div>
          </div>
        </div>

        <div className="queue-list">
          {queues.map((queue) => (
            <div className="queue-card" key={queue.id}>
              <div className="queue-id">{queue.nomorAntrian}</div>
              <div className="queue-data">
                <strong>{queue.name}</strong>
                <p>Nomor HP: {queue.phone}</p>
                <p>Plat Nomor: {queue.plate}</p>
              </div>
              <div
                className={`badge ${
                  queue.status
                    ? queue.status.toLowerCase().replace(/\s/g, "-")
                    : "unknown"
                }`}
              >
                {queue.displayStatus}
              </div>
              <button className="btn-delete" onClick={() => handleDelete(queue.id)}>
                Hapus
              </button>
            </div>
          ))}
          {queues.length === 0 && <p>Tidak ada antrian hari ini.</p>}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;
