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
  const [selectedQueue, setSelectedQueue] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split('T')[0]
  ); // Default to today's date
  const [stats, setStats] = useState({
    totalAntrian: 0,
    menunggu: 0,
    selesai: 0,
    sudahDiambil: 0,
  });

  // ✅ Amankan status
  const mapStatus = (status) => {
    if (!status || typeof status !== "string") return "❓ Tidak Diketahui";
    switch (status.toLowerCase()) {
      case "menunggu":
        return "Belum Dikerjakan";
      case "selesai":
        return "Dikerjakan";
      case "sudah diambil":
        return "Finish";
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

  const fetchAntrian = async (date = null) => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      let endpoint = "/antrian/now";
      
      // If a specific date is selected, use the tanggal endpoint
      if (date && date !== new Date().toISOString().split('T')[0]) {
        endpoint = `/antrian/tanggal?tanggal=${date}`;
      }

      const response = await api.get(endpoint, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      // Handle different response structures
      let data, summary, total;
      
      if (response.data.data) {
        // Structure: { data: [...], summary: {...}, total: number }
        data = response.data.data;
        summary = response.data.summary || {};
        total = response.data.total || 0;
      } else if (Array.isArray(response.data)) {
        // Structure: [...]  (direct array)
        data = response.data;
        summary = {};
        total = data.length;
      } else {
        // Other structure
        data = response.data.antrian || response.data.result || [];
        summary = response.data.summary || {};
        total = response.data.total || data.length;
      }

      const mapped = (data || []).map((item) => ({
        id: item._id,
        name: item.nama,
        phone: item.noHp,
        plate: item.platNomor,
        nomorAntrian: item.nomorAntrian,
        status: item.status || "unknown",
        displayStatus: mapStatus(item.status),
        // Add more details that might be available
        createdAt: item.createdAt,
        updatedAt: item.updatedAt,
        jenisCuci: item.jenisCuci,
        harga: item.harga,
        catatan: item.catatan,
      }));

      // Calculate summary if not provided by backend
      if (!summary.menunggu && !summary.selesai && !summary.sudahDiambil) {
        const calculatedSummary = mapped.reduce((acc, item) => {
          const status = item.status.toLowerCase();
          if (status === 'menunggu') acc.menunggu++;
          else if (status === 'selesai') acc.selesai++;
          else if (status === 'sudah diambil') acc.sudahDiambil++;
          return acc;
        }, { menunggu: 0, selesai: 0, sudahDiambil: 0 });
        
        summary = calculatedSummary;
      }

      setQueues(mapped);
      setStats({
        totalAntrian: total || mapped.length,
        menunggu: summary.menunggu || 0,
        selesai: summary.selesai || 0,
        sudahDiambil: summary.sudahDiambil || 0,
      });
    } catch (error) {
      console.error("Gagal memuat antrian:", error);
      console.error("Response data:", error.response?.data); // Debug log
      Swal.fire("Error", "Gagal memuat data antrian", "error");
      
      // Set empty state on error
      setQueues([]);
      setStats({
        totalAntrian: 0,
        menunggu: 0,
        selesai: 0,
        sudahDiambil: 0,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isAuthenticated) return;
    fetchAntrian(selectedDate);
  }, [isAuthenticated, selectedDate]);

  const handleDateChange = (event) => {
    const newDate = event.target.value;
    setSelectedDate(newDate);
    // fetchAntrian will be called automatically due to useEffect dependency
  };

  const handleShowDetail = async (id) => {
    try {
      const response = await api.get(`/antrian/detail/${id}`);

      setSelectedQueue({
        id: response.data._id,
        name: response.data.nama,
        phone: response.data.noHp,
        plate: response.data.platNomor,
        carType: response.data.jenisMobil,
        tanggalServis: response.data.tanggalServis,
        keterangan: response.data.keterangan,
        nomorAntrian: response.data.nomorAntrian,
        status: response.data.status,
        oli: response.data.oli,
        estimasi: response.data.estimasi,
        displayStatus: mapStatus(response.data.status),
      });

      setShowDetailModal(true);
    } catch (error) {
      console.error("Gagal mengambil detail antrian:", error);
      Swal.fire("Error", "Gagal mengambil detail antrian", "error");
    }
  };

  const handleCloseDetail = () => {
    setSelectedQueue(null);
    setShowDetailModal(false);
  };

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

        // Update stats after deletion
        setStats(prevStats => ({
          ...prevStats,
          totalAntrian: prevStats.totalAntrian - 1,
          // You might need to adjust other counters based on the deleted item's status
        }));

        Swal.fire("Berhasil!", "Data antrian berhasil dihapus.", "success");
      } catch (error) {
        console.error("Gagal menghapus antrian:", error);
        Swal.fire("Gagal!", "Terjadi kesalahan saat menghapus.", "error");
      }
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Tidak tersedia";
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatCurrency = (amount) => {
    if (!amount) return "Tidak tersedia";
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
    }).format(amount);
  };

  const formatDateForDisplay = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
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
        
        {/* Date Filter Section */}
        <div className="date-filter-section">
          <div className="date-filter-container">
            <label htmlFor="dateFilter" className="date-filter-label">
              📅 Pilih Tanggal:
            </label>
            <input
              type="date"
              id="dateFilter"
              value={selectedDate}
              onChange={handleDateChange}
              className="date-filter-input"
            />
            <span className="selected-date-display">
              {formatDateForDisplay(selectedDate)}
            </span>
          </div>
        </div>
      
        <div className="stats-row">
          <div className="stat-card sky">
            <span className="label">Total Antrian</span>
            <div className="value">{stats.totalAntrian}</div>
          </div>
          <div className="stat-card orange">
            <span className="label">Belum Dikerjakan</span>
            <div className="value">{stats.menunggu}</div>
          </div>
          <div className="stat-card green">
            <span className="label">Dikerjakan</span>
            <div className="value">{stats.selesai}</div>
          </div>
          <div className="stat-card blue">
            <span className="label">Finish</span>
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
              <div className="action-buttons">
                <button 
                  className="btn-detail" 
                  onClick={() => handleShowDetail(queue.id)}
                >
                  Detail
                </button>
                <button 
                  className="btn-delete" 
                  onClick={() => handleDelete(queue.id)}
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}
          {queues.length === 0 && (
            <div className="empty-queue-message">
              <p>📋 Tidak ada antrian pada tanggal {formatDateForDisplay(selectedDate)}.</p>
            </div>
          )}
        </div>
      </main>
      <Footer />

      {/* Detail Modal */}
      {showDetailModal && selectedQueue && (
        <div className="modal-overlay" onClick={handleCloseDetail}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Detail Antrian</h2>
              <button className="modal-close" onClick={handleCloseDetail}>
                &times;
              </button>
            </div>
            
            <div className="modal-body">
                <h3>Informasi Pelanggan</h3>
                  <div className="detail-row thick-border">
                    </div>
              <div className="detail-row">
                <span className="detail-label">Nama:</span>
                <span className="detail-value">{selectedQueue.name}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Nomor HP:</span>
                <span className="detail-value">{selectedQueue.phone}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Plat Nomor:</span>
                <span className="detail-value">{selectedQueue.plate}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Jenis Mobil:</span>
                <span className="detail-value">{selectedQueue.carType}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Keterangan:</span>
                <span className="detail-value">{selectedQueue.keterangan}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Nomor Antrian:</span>
                <span className="detail-value">{selectedQueue.nomorAntrian}</span>
              </div>
            </div>
            <div className="modal-body">
              <h3>Detail Layanan</h3>
                  <div className="detail-row thick-border">
                    </div>
              <div className="detail-row">
                <span className="detail-label">Status:</span>
                <span className="detail-value">{selectedQueue.displayStatus}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Jenis Oli:</span>
                <span className="detail-value">{selectedQueue.oli || "Tidak tersedia"}</span>
              </div>
            </div>
            <div className="modal-body">
              <h3>Waktu</h3>
                  <div className="detail-row thick-border">
                    </div>
              <div className="detail-row">
                <span className="detail-label">Estimasi:</span>
                <span className="detail-value">{selectedQueue.estimasi || "Tidak tersedia"}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Tanggal Servis:</span>
                <span className="detail-value">
                  {formatDate(selectedQueue.tanggalServis)}
                </span>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-close" onClick={handleCloseDetail}>
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;