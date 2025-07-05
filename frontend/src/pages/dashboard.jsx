import { useQueues } from "../context/QueueContext";
import AdminNavbar from "../components/AdminNavbar";
import Footer from "../components/footer";
import "../assets/css/dashboard.css";

const Dashboard = () => {
  const { queues, setQueues } = useQueues();

  const stats = {
    totalAntrian: queues.length,
    menunggu: queues.filter((q) => q.status === "Menunggu").length,
    selesai: queues.filter((q) => q.status === "Selesai").length,
    sudahDiambil: queues.filter((q) => q.status === "Sudah Diambil").length,
  };

  const handleDelete = (id) => {
    if (confirm("Yakin ingin menghapus antrian ini?")) {
      const updated = queues.filter((q) => q.id !== id);
      setQueues(updated);
    }
  };

  return (
    <div className="dashboard-wrapper">
      <AdminNavbar activeMenu="Dashboard" />

      <main className="dashboard-container">
        <div className="dashboard-title">
          <h1>Dashboard Antrian</h1>
          <p>Monitoring real-time antrian service Toyota hari ini</p>
        </div>

        <div className="stats-row">
          <div className="stat-card sky">
            <span className="label">Total Antrian</span>
            <div className="value">{stats.totalAntrian}</div>
          </div>
          <div className="stat-card orange">
            <span className="label">Menunggu</span>
            <div className="value">{stats.menunggu}</div>
          </div>
          <div className="stat-card green">
            <span className="label">Selesai</span>
            <div className="value">{stats.selesai}</div>
          </div>
          <div className="stat-card blue">
            <span className="label">Sudah Diambil</span>
            <div className="value">{stats.sudahDiambil}</div>
          </div>
        </div>

        <h2 className="section-title">Semua Antrian Hari Ini</h2>
        <p className="dashboard-sub">
          Daftar lengkap antrian dengan status menunggu, selesai, dan sudah diambil
        </p>

        <div className="queue-list">
          {queues.map((queue) => (
            <div className="queue-card" key={queue.id}>
              <div className="queue-id">{queue.id}</div>

              <div className="queue-data">
                <strong>{queue.name || "Tanpa Nama"}</strong>
                <p>Nama: {queue.name || "-"}</p>
                <p>Nomor HP: {queue.phone || "-"}</p>
                <p>Plat Nomor: {queue.plate || "-"}</p>
              </div>

              <div
                className={`badge ${
                  queue.status.toLowerCase().replace(/\s/g, "-")
                }`}
              >
                {queue.status}
              </div>

                        </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
