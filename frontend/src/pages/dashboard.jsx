import { useQueues } from "../context/QueueContext";
import AdminNavbar from "../components/AdminNavbar";
import Footer from "../components/footer";
import "../assets/css/dashboard.css";
import { BarChart, Users, CheckCircle, Clock } from "lucide-react";

const Dashboard = () => {
  const { queues } = useQueues();

  const stats = {
    totalAntrian: queues.length,
    menunggu: queues.filter((q) => q.status === "Menunggu").length,
    selesai: queues.filter((q) => q.status === "Selesai").length,
    sudahDiambil: queues.filter((q) => q.status === "Sudah Diambil").length,
  };

  return (
    <div className="dashboard-wrapper">
      <AdminNavbar activeMenu="Dashboard" />

      <main className="dashboard-container">
        <div className="dashboard-title">
          <h1>Dashboard Antrian</h1>
          <p>Monitoring real-time antrian service Toyota hari ini</p>
        </div>

        <div className="dashboard-stats">
          <div className="stat-card">
            <span className="stat-label">Total Antrian</span>
            <span className="stat-value total">{stats.totalAntrian}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Menunggu</span>
            <span className="stat-value waiting">{stats.menunggu}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Selesai</span>
            <span className="stat-value selesai">{stats.selesai}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Sudah Diambil</span>
            <span className="stat-value diambil">{stats.sudahDiambil}</span>
          </div>
        </div>

        <div className="queue-list">
          <h2 className="section-heading">Semua Antrian Hari Ini</h2>
          <p className="queue-subtitle">
            Daftar lengkap antrian dengan status menunggu, selesai, dan sudah diambil
          </p>

          {queues.map((queue, index) => (
            <div className="queue-card" key={queue.id}>
              <div className="queue-id">{index + 1}</div>
              <div className="queue-data">
                <strong className="queue-name">{queue.name}</strong>
                <p>Nama: {queue.name}</p>
                <p>Nomor HP: {queue.phone}</p>
                <p>Plat Nomor: {queue.plate}</p>
              </div>
              <div className={`badge ${queue.status.toLowerCase().replace(/\s/g, "-")}`}>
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
