"use client";

import { useState } from "react";
import "../assets/css/dashboard.css";
import AdminNavbar from "../components/AdminNavbar";
import Footer from "../components/footer";

const Dashboard = () => {
  const [activeMenu, setActiveMenu] = useState("Dashboard");

  // Mock data for queue statistics
  const stats = {
    totalAntrian: 3,
    menunggu: 1,
    selesai: 1,
    sudahDiambil: 1,
  };

  // Mock data for queue list
  const queueList = [
    {
      id: 1,
      name: "Deifanneo Putra",
      phone: "091234567890",
      plate: "B 1234 ABC",
      status: "Sudah Diambil",
      statusColor: "blue",
    },
    {
      id: 2,
      name: "Pandu Arga",
      phone: "090987654321",
      plate: "B 4321 ABC",
      status: "Selesai",
      statusColor: "green",
    },
    {
      id: 3,
      name: "Rafli Firmansyah",
      phone: "081234567890",
      plate: "B 2143 ABC",
      status: "Menunggu",
      statusColor: "orange",
    },
  ];

  return (
    <div className="dashboard-wrapper">
      {/* Header */}
      <AdminNavbar
        activeMenu={activeMenu}
        onMenuChange={(menuId, menuLabel) => setActiveMenu(menuLabel)}
      />

      {/* Main Content */}
      <main className="dashboard-main">
        <div className="dashboard-container">
          {/* Title Section */}
          <div className="dashboard-title">
            <h1>Dashboard Antrian</h1>
            <p>Monitoring real-time antrian service Toyota hari ini</p>
          </div>

          {/* Statistics Cards */}
          <div className="stats-grid">
            <div className="stat-card blue">
              <div className="stat-content">
                <div className="stat-label">Total Antrian</div>
                <div className="stat-number">{stats.totalAntrian}</div>
              </div>
            </div>
            <div className="stat-card orange">
              <div className="stat-content">
                <div className="stat-label">Menunggu</div>
                <div className="stat-number">{stats.menunggu}</div>
              </div>
            </div>
            <div className="stat-card green">
              <div className="stat-content">
                <div className="stat-label">Selesai</div>
                <div className="stat-number">{stats.selesai}</div>
              </div>
            </div>
            <div className="stat-card blue">
              <div className="stat-content">
                <div className="stat-label">Sudah Diambil</div>
                <div className="stat-number">{stats.sudahDiambil}</div>
              </div>
            </div>
          </div>

          {/* Queue List Section */}
          <div className="queue-section">
            <div className="queue-header">
              <h2>Semua Antrian Hari Ini</h2>
              <p>
                Daftar lengkap antrian dengan status menunggu, selesai, dan
                sudah diambil
              </p>
            </div>

            <div className="queue-list">
              {queueList.map((queue) => (
                <div key={queue.id} className="queue-item">
                  <div className="queue-number">
                    <span>{queue.id}</span>
                  </div>
                  <div className="queue-content">
                    <div className="queue-main-info">
                      <h3 className="queue-name">{queue.name.split(" ")[0]}</h3>
                      <div
                        className={`queue-status-badge ${queue.statusColor}`}
                      >
                        {queue.status}
                      </div>
                    </div>
                    <div className="queue-details">
                      <div className="queue-detail-item">
                        <span className="detail-label">NAMA</span>
                        <span className="detail-value">{queue.name}</span>
                      </div>
                      <div className="queue-detail-item">
                        <span className="detail-label">NOMOR HP</span>
                        <span className="detail-value">{queue.phone}</span>
                      </div>
                      <div className="queue-detail-item">
                        <span className="detail-label">PLAT NOMOR</span>
                        <span className="detail-value">{queue.plate}</span>
                      </div>
                      <div className="queue-detail-item">
                        <span className="detail-label">STATUS</span>
                        <span
                          className={`detail-value status-${queue.statusColor}`}
                        >
                          {queue.status}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer className="dashboard-footer">
        <div className="footer-container">
          <div className="footer-grid">
            {/* Layanan */}
            <div className="footer-section">
              <h3>Layanan</h3>
              <ul>
                <li>Layanan Ekspres</li>
                <li>Perawatan Terjadwal</li>
                <li>Perbaikan Garansi</li>
                <li>Suku Cadang & Aksesoris</li>
              </ul>
            </div>

            {/* Dukungan */}
            <div className="footer-section">
              <h3>Dukungan</h3>
              <ul>
                <li>Status Antrian</li>
                <li>Riwayat Layanan</li>
                <li>Pemesanan Janji Temu</li>
                <li>Dukungan Pelanggan</li>
              </ul>
            </div>

            {/* Kontak */}
            <div className="footer-section">
              <h3>Kontak</h3>
              <div className="contact-info">
                <div className="contact-item">
                  <span>📞</span>
                  <span>(021) 5512730 TOYOTA-1</span>
                </div>
                <div className="contact-item">
                  <span>📧</span>
                  <span>tunas.toyota.tangerang</span>
                </div>
                <div className="contact-item">
                  <span>📍</span>
                  <span>
                    Jl. Raya Merdeka No.8, RT.001/
                    <br />
                    RW.002, Cimone Jaya, Kec.
                    <br />
                    Karawaci, Kota Tangerang, Banten
                    <br />
                    15114
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© 2025 Toyota Service. Hak cipta dilindungi.</p>
          </div>
        </div>
      </Footer>
    </div>
  );
};

export default Dashboard;
