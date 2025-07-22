"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/displayuser.css";
// import api from "../api"; // Comment out or remove the real API import for now
import Swal from "sweetalert2";

// Mock API instance for demonstration. In a real app, this would be your actual API client.
// For Next.js, consider using Server Actions or Route Handlers for data fetching.
const mockApi = {
  get: async (url) => {
    if (url === "/antrian/display") {
      // Simulating data from admin input (tanggalServis and estimasi)
      return {
        data: {
          data: [
            {
              nomorAntrian: 1,
              status: "menunggu",
              platNomor: "B 1234 CD",
              pengerjaan: "white",
              oli: "synthetic",
              tanggalServis: "2025-07-22", // Tanggal servis
              estimasi: "10:00", // Jam estimasi selesai
            },
            {
              nomorAntrian: 2,
              status: "menunggu",
              platNomor: "B 5678 EF",
              pengerjaan: "white",
              oli: "full synthtic",
              tanggalServis: "2025-07-22",
              estimasi: "11:30",
            },
            {
              nomorAntrian: 3,
              status: "menunggu",
              platNomor: "B 9012 GH",
              pengerjaan: "white",
              oli: "synthetic",
              tanggalServis: "2025-07-22",
              estimasi: "12:45",
            },
            {
              nomorAntrian: 4,
              status: "menunggu",
              platNomor: "B 1111 AA",
              pengerjaan: "white",
              oli: "gold",
              tanggalServis: "2025-07-22",
              estimasi: "14:00",
            },
            {
              nomorAntrian: 5,
              status: "menunggu",
              platNomor: "B 2222 BB",
              pengerjaan: "white",
              oli: "synthetic",
              tanggalServis: "2025-07-22",
              estimasi: "15:15",
            },
            {
              nomorAntrian: 6,
              status: "menunggu",
              platNomor: "B 3333 CC",
              pengerjaan: "white",
              oli: "full synthtic",
              tanggalServis: "2025-07-22",
              estimasi: "16:30",
            },
            {
              nomorAntrian: 7,
              status: "menunggu",
              platNomor: "B 4444 DD",
              pengerjaan: "white",
              oli: "gold",
              tanggalServis: "2025-07-22",
              estimasi: "17:45",
            },
          ],
        },
      }
    }
    if (url === "/link/video") {
      return {
        data: {
          data: {
            url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", // Example YouTube URL
          },
        },
      }
    }
    return { data: { data: [] } }
  },
}

const Display = () => {
  const navigate = useNavigate();
  const [currentQueue, setCurrentQueue] = useState(1);
  const [rotationSpeed, setRotationSpeed] = useState(3);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showSettings, setShowSettings] = useState(false);
  const [showVideoInput, setShowVideoInput] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  const [tempVideoUrl, setTempVideoUrl] = useState("");
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [queueData, setQueueData] = useState({});
  const rotationTimerRef = useRef(null);
  const dataRefreshTimerRef = useRef(null);
  const clockTimerRef = useRef(null);
  const latestQueueData = useRef(queueData); // Ref to hold the latest queueData for rotation

  // Update latestQueueData ref whenever queueData changes
  useEffect(() => {
    latestQueueData.current = queueData;
  }, [queueData]);

  // Update current time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    clockTimerRef.current = timer;
    return () => clearInterval(timer);
  }, []);

  // Fungsi untuk fetch data antrian - dibuat sebagai useCallback agar stabil
  const fetchQueueData = useCallback(async () => {
    try {
      const res = await mockApi.get("/antrian/display");
      const backendData = res.data.data;
      const newQueueData = {};

      backendData.forEach((item) => {
        const nomor = item.nomorAntrian;
        const status =
          item.status === "menunggu"
            ? "PROCESS"
            : item.status === "selesai"
            ? "FINISH"
            : "TAKEN";
        const oilType =
          item.oli === "synthetic"
            ? "gray"
            : item.oli === "full synthtic"
            ? "green"
            : "gold";

        // Calculate finishTime based on tanggalServis and estimasi from mock data
        // Assuming tanggalServis is "YYYY-MM-DD" and estimasi is "HH:MM"
        const finishTime = new Date(
          `${item.tanggalServis}T${item.estimasi}:00`
        );

        newQueueData[nomor] = {
          status: status,
          plateNumber: item.platNomor,
          oil: oilType,
          finishTime: finishTime, // Now consistent based on admin input
        };
      });
      setQueueData(newQueueData);
    } catch (err) {
      console.error("Gagal fetch antrian:", err);
    }
  }, []);

  // Initial data fetch dan setup auto refresh setiap detik
  useEffect(() => {
    fetchQueueData();
    const refreshTimer = setInterval(() => {
      fetchQueueData();
    }, 1000);
    dataRefreshTimerRef.current = refreshTimer;
    return () => {
      if (dataRefreshTimerRef.current) {
        clearInterval(dataRefreshTimerRef.current);
      }
    };
  }, [fetchQueueData]);

  // Fetch video URL (hanya sekali saat component mount)
  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const res = await mockApi.get("/link/video");
        const url = res.data?.data?.url;
        if (url) {
          setVideoUrl(url);
          setIsVideoReady(true);
        }
      } catch (err) {
        console.error("Gagal fetch video:", err);
      }
    };
    fetchVideo();
  }, []);

  // Auto rotation untuk antrian - FIXED: Hanya restart saat rotationSpeed berubah
  useEffect(() => {
    // Clear existing rotation timer
    if (rotationTimerRef.current) {
      clearInterval(rotationTimerRef.current);
    }

    // Don't start rotation if speed is 0 or less
    if (rotationSpeed <= 0) {
      return;
    }

    const rotationTimer = setInterval(() => {
      setCurrentQueue((prev) => {
        // Use the latest queueData from the ref
        const currentAvailableQueues = Object.keys(latestQueueData.current)
          .map(Number)
          .sort((a, b) => a - b);

        if (currentAvailableQueues.length === 0) {
          return prev; // No queues to rotate
        }

        // If the previously displayed queue is no longer available, default to the first one
        if (!currentAvailableQueues.includes(prev)) {
          return currentAvailableQueues[0];
        }

        const currentIndex = currentAvailableQueues.indexOf(prev);
        const nextIndex = (currentIndex + 1) % currentAvailableQueues.length;
        return currentAvailableQueues[nextIndex];
      });
    }, rotationSpeed * 1000);
    rotationTimerRef.current = rotationTimer;

    // Cleanup function
    return () => {
      if (rotationTimerRef.current) {
        clearInterval(rotationTimerRef.current);
      }
    };
  }, [rotationSpeed]); // Only depends on rotationSpeed now

  // Separate effect untuk handle queue data changes tanpa mengganggu rotation
  useEffect(() => {
    const availableQueues = Object.keys(queueData)
      .map(Number)
      .sort((a, b) => a - b);

    if (availableQueues.length > 0) {
      // If currentQueue is not in the new available queues, or if it's the only one
      if (
        !availableQueues.includes(currentQueue) ||
        availableQueues.length === 1
      ) {
        setCurrentQueue(availableQueues[0]);
      }
    } else {
      // If no queues are available, reset currentQueue
      setCurrentQueue(null);
    }
  }, [queueData, currentQueue]);

  useEffect(() => {
    return () => {
      if (rotationTimerRef.current) clearInterval(rotationTimerRef.current);
      if (dataRefreshTimerRef.current)
        clearInterval(dataRefreshTimerRef.current);
      if (clockTimerRef.current) clearInterval(clockTimerRef.current);
    };
  }, []);

  // Get oil color based on type - FIXED: Warna oli disesuaikan agar lebih terlihat dan emas tidak terlalu kuning
  const getOilColor = (type) => {
    switch (type) {
      case "gold":
        return "#DAA520"; // Goldenrod (lebih kaya, tidak terlalu kuning)
      case "green":
        return "#1565C0"; // Darker Blue (untuk Full Synthetic, lebih menonjol)
      case "gray":
        return "#4CAF50"; // Medium Green (untuk Synthetic, lebih menonjol)
      default:
        return "#DAA520";
    }
  };

  // Get oil type display text
  const getOilTypeText = (oilType) => {
    switch (oilType) {
      case "gold":
        return "Gold Full Synthetic";
      case "green":
        return "Full Synthetic";
      case "gray":
        return "Synthetic";
      default:
        return "Gold Full Synthetic";
    }
  };

  // Format time
  const formatTime = (date) => {
    return date.toLocaleTimeString("id-ID", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  // Format estimated completion time (HH:MM)
  const formatEstimatedTime = (date) => {
    if (!date) return "N/A";
    return date.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Handle back to queue search
  const handleBackToQueue = () => {
    navigate("/antrianPages");
  };

  // Handle video URL change
  const handleVideoChange = () => {
    if (tempVideoUrl.trim()) {
      setVideoUrl(tempVideoUrl);
      setIsVideoReady(true);
      setShowVideoInput(false);
      setTempVideoUrl("");
    }
  };

  // Convert YouTube URL to embeddable format
  const getEmbedUrl = (url) => {
    if (!url) return "";
    try {
      // Handle youtube.com/watch?v= format
      if (url.includes("youtube.com/watch?v=")) {
        const videoId = url.split("v=")[1].split("&")[0];
        return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=1&modestbranding=1&rel=0`;
      }
      // Handle youtu.be/ format
      if (url.includes("youtu.be/")) {
        const videoId = url.split("youtu.be/")[1].split("?")[0];
        return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=1&modestbranding=1&rel=0`;
      }
      // Handle youtube.com/embed/ format (already embedded)
      if (url.includes("youtube.com/embed/")) {
        return url;
      }
      return url;
    } catch (error) {
      console.error("Error converting YouTube URL:", error);
      return url;
    }
  };

  // Get dynamic main section color based on oil type
  const getMainSectionClass = (queueData) => {
    if (!queueData || !queueData.oil) {
      return "main-section-default";
    }
    const oilClasses = {
      gold: "main-section-gold",
      green: "main-section-green",
      gray: "main-section-gray",
    };
    return oilClasses[queueData.oil] || "main-section-default";
  };

  // Get sliding window of queues for bottom display
  const getOtherQueues = () => {
    // Fix: Proper numeric sorting instead of string sorting
    const availableQueues = Object.keys(queueData)
      .map(Number)
      .sort((a, b) => a - b);
    if (availableQueues.length <= 6) {
      // If 6 or fewer queues, show all except current
      return availableQueues.filter((num) => num !== currentQueue);
    }
    // For more than 6 queues, implement sliding window
    const currentIndex = availableQueues.indexOf(currentQueue);
    const otherQueues = [];
    // Get 5 queues around the current queue (sliding window)
    for (let i = 1; i <= 5; i++) {
      const nextIndex = (currentIndex + i) % availableQueues.length;
      otherQueues.push(availableQueues[nextIndex]);
    }
    return otherQueues;
  };

  // Get bottom card class based on oil type and status
  const getBottomCardClass = (queueInfo) => {
    const baseClass = "bottom-card";
    // Jika status FINISH atau TAKEN, tambahkan kelas border saja
    if (queueInfo.status === "FINISH") {
      return `${baseClass} card-border-finish`;
    }
    if (queueInfo.status === "TAKEN") {
      return `${baseClass} card-border-taken`;
    }
    // Untuk status lain, gunakan warna oli
    if (queueInfo && queueInfo.oil) {
      const oilClasses = {
        gold: "card-gold",
        green: "card-green",
        gray: "card-gray",
      };
      return `${baseClass} ${oilClasses[queueInfo.oil] || "card-default"}`;
    }
    return `${baseClass} card-default`;
  };

  // Professional Oil Drop Component
  const ProfessionalOilDrop = ({
    oilType = "gold",
    size = "large",
    queueId,
  }) => {
    const isLarge = size === "large";
    const width = isLarge ? 40 : 16;
    const height = isLarge ? 52 : 21;
    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="oil-drop"
      >
        <defs>
          <linearGradient
            id={`oilGradient-${queueId}`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor={getOilColor(oilType)}
              stopOpacity="1"
            />
            <stop
              offset="100%"
              stopColor={getOilColor(oilType)}
              stopOpacity="0.85"
            />
          </linearGradient>
          <radialGradient id={`oilShine-${queueId}`} cx="35%" cy="30%" r="30%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>
        </defs>
        <path
          d={
            isLarge
              ? "M20 6 C26 12, 32 22, 32 32 C32 41, 26.5 46, 20 46 C13.5 46, 8 41, 8 32 C8 22, 14 12, 20 6 Z"
              : "M8 2.5 C10.5 5, 13 9, 13 13 C13 16.5, 10.75 18.5, 8 18.5 C5.25 18.5, 3 16.5, 3 13 C3 9, 5.5 5, 8 2.5 Z"
          }
          fill={`url(#oilGradient-${queueId})`}
        />
        <ellipse
          cx={isLarge ? "22" : "9"}
          cy={isLarge ? "18" : "7"}
          rx={isLarge ? "3" : "1.25"}
          ry={isLarge ? "4" : "1.5"}
          fill={`url(#oilShine-${queueId})`}
        />
      </svg>
    );
  };

  // Professional Car Component (always white, no overdue styling)
  const ProfessionalCarIcon = ({ size = "large" }) => {
    const isLarge = size === "large";
    const viewBox = isLarge ? "0 0 180 108" : "0 0 80 48";
    const className = isLarge ? "car-icon-large" : "car-icon-small";
    const fillColor = "rgba(255,255,255,0.95)"; // Always white

    return (
      <svg viewBox={viewBox} className={className}>
        <defs>
          <linearGradient
            id={`carBodyGradient-${size}-white`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor={fillColor} />
            <stop offset="100%" stopColor={fillColor} stopOpacity="0.9" />
          </linearGradient>
          <linearGradient
            id={`windowGradient-${size}`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="rgba(255,255,255,0.1)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.05)" />
          </linearGradient>
        </defs>
        <path
          d={
            isLarge
              ? "M 36 58 L 144 58 L 140 76 L 40 76 Z"
              : "M 16 26 L 64 26 L 62 34 L 18 34 Z"
          }
          fill={`url(#carBodyGradient-${size}-white)`}
          stroke="rgba(0,0,0,0.1)"
          strokeWidth="0.5"
        />
        <path
          d={
            isLarge
              ? "M 50 58 L 130 58 L 121 40 L 59 40 Z"
              : "M 22 26 L 58 26 L 54 18 L 26 18 Z"
          }
          fill={`url(#carBodyGradient-${size}-white)`}
          stroke="rgba(0,0,0,0.1)"
          strokeWidth="0.5"
        />
        <path
          d={
            isLarge
              ? "M 54 56 L 126 56 L 119 43 L 61 43 Z"
              : "M 24 25 L 56 25 L 53 19 L 27 19 Z"
          }
          fill={`url(#windowGradient-${size})`}
          stroke="rgba(0,0,0,0.05)"
          strokeWidth="0.5"
        />
        <circle
          cx={isLarge ? "59" : "26"}
          cy={isLarge ? "76" : "34"}
          r={isLarge ? "7" : "3"}
          fill="#2D3748"
        />
        <circle
          cx={isLarge ? "121" : "54"}
          cy={isLarge ? "76" : "34"}
          r={isLarge ? "7" : "3"}
          fill="#2D3748"
        />
        <circle
          cx={isLarge ? "59" : "26"}
          cy={isLarge ? "76" : "34"}
          r={isLarge ? "4.5" : "2"}
          fill="#4A5568"
        />
        <circle
          cx={isLarge ? "121" : "54"}
          cy={isLarge ? "76" : "34"}
          r={isLarge ? "4.5" : "2"}
          fill="#4A5568"
        />
        <circle
          cx={isLarge ? "144" : "64"}
          cy={isLarge ? "63" : "28"}
          r={isLarge ? "3.5" : "1.5"}
          fill="rgba(255,255,255,0.9)"
        />
        <circle
          cx={isLarge ? "144" : "64"}
          cy={isLarge ? "71" : "32"}
          r={isLarge ? "3.5" : "1.5"}
          fill="rgba(255,255,255,0.9)"
        />
        <rect
          x={isLarge ? "140" : "62"}
          y={isLarge ? "65" : "29"}
          width={isLarge ? "4" : "2"}
          height={isLarge ? "4" : "2"}
          fill={fillColor}
          opacity="0.8"
        />
      </svg>
    );
  };

  // Get current queue data
  const currentQueueData = queueData[currentQueue];

  return (
    <div className="display-container">
      {/* Header */}
      <div className="header">
        <div className="header-left">
          <div className="toyota-logo">
            <img
              src="https://logos-world.net/wp-content/uploads/2020/04/Toyota-Logo.png"
              alt="Toyota Logo"
              className="toyota-logo-img"
            />
          </div>
          <div className="header-text">
            <div className="service-center-title">TOYOTA SERVICE CENTER</div>
            <div className="digital-system-subtitle">Digital Queue System</div>
          </div>
        </div>
        <div className="header-right">
          <div className="date">24 Juni 2025</div>
          <div className="time">{formatTime(currentTime)}</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Left Section - Current Queue */}
        <div
          className={`main-section ${getMainSectionClass(currentQueueData)}`}
        >
          <div className="queue-number">{currentQueue}</div>
          <div className="main-center">
            <div className="license-plate">
              <div className="plate-text">
                {currentQueueData?.plateNumber || "..."}
              </div>
            </div>
            <div className="car-container">
              <ProfessionalCarIcon size="large" />
            </div>
            <div className="status-text">
              {currentQueueData?.status || "LOADING"}
            </div>
            {currentQueueData?.finishTime && (
              <div className="estimated-completion-time-main">
                Estimasi Selesai:{" "}
                {formatEstimatedTime(currentQueueData.finishTime)}
              </div>
            )}
          </div>
          <div className="oil-drop-container">
            {currentQueueData && (
              <>
                <ProfessionalOilDrop
                  oilType={currentQueueData.oil}
                  size="large"
                  queueId={`main-${currentQueue}`}
                />
                <div className="oil-type-text">
                  {getOilTypeText(currentQueueData.oil)}
                </div>
              </>
            )}
          </div>
        </div>
        {/* Right Section - YouTube Video */}
        <div className="youtube-section">
          {isVideoReady && videoUrl ? (
            <iframe
              src={getEmbedUrl(videoUrl)}
              className="youtube-iframe"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              onError={() => {
                console.error("YouTube iframe error");
                setIsVideoReady(false);
              }}
              onLoad={() => {
                console.log("YouTube iframe loaded successfully");
              }}
            />
          ) : (
            <div className="youtube-placeholder">
              <div className="youtube-logo-container">
                <div className="youtube-play-button">
                  <div className="play-triangle"></div>
                </div>
                <span className="youtube-text">YouTube</span>
              </div>
              <p className="youtube-instruction">
                Click &quot;Ganti Video&quot; to add YouTube content
              </p>
            </div>
          )}
        </div>
      </div>
      {/* Bottom Queue Cards */}
      <div className="bottom-section">
        <div className="bottom-cards-container">
          {getOtherQueues().map((num) => {
            const queueInfo = queueData[num];
            if (!queueInfo) return null;
            return (
              <div key={num} className={getBottomCardClass(queueInfo)}>
                <div className="card-queue-number">{num}</div>
                <div className="card-oil-drop">
                  <ProfessionalOilDrop
                    oilType={queueInfo.oil}
                    size="small"
                    queueId={`card-${num}`}
                  />
                </div>
                <div className="card-content">
                  <div className="card-license-plate">
                    {queueInfo.plateNumber}
                  </div>
                  <div className="card-car-container">
                    <ProfessionalCarIcon size="small" />
                  </div>
                  <div className="card-status">{queueInfo.status}</div>
                  {queueInfo.finishTime && (
                    <div className="estimated-completion-time-card">
                      Selesai: {formatEstimatedTime(queueInfo.finishTime)}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* Footer */}
      <div className="footer">
        <button className="footer-button" onClick={handleBackToQueue}>
          ← Kembali ke Pencarian Antrian
        </button>
        <button
          className="footer-button"
          onClick={() => setShowSettings(!showSettings)}
        >
          ⚙️ Auto: {rotationSpeed}s
        </button>
        <button
          className="footer-button"
          onClick={() => setShowVideoInput(!showVideoInput)}
        >
          📹 Ganti Video
        </button>
      </div>
      {/* Settings Panel */}
      {showSettings && (
        <div className="modal-overlay">
          <div className="settings-modal">
            <h3 className="modal-title">Pengaturan Rotasi Antrian & Overdue</h3>
            <div className="settings-content">
              <label className="settings-label">Kecepatan Rotasi:</label>
              <div className="speed-buttons">
                {[1, 2, 3, 4, 5, 10].map((speed) => (
                  <button
                    key={`rot-${speed}`}
                    className={`speed-button ${
                      rotationSpeed === speed ? "active" : ""
                    }`}
                    onClick={() => setRotationSpeed(speed)}
                  >
                    {speed}s
                  </button>
                ))}
              </div>
              <label className="settings-label mt-4">
                Ambang Batas Overdue:
              </label>
              <div className="speed-buttons">
                {[1, 1.5, 2].map((hours) => (
                  <button
                    key={`overdue-${hours}`}
                    className={`speed-button ${
                      overdueThresholdHours === hours ? "active" : ""
                    }`}
                    onClick={() => setOverdueThresholdHours(hours)}
                  >
                    {hours} Jam
                  </button>
                ))}
              </div>
            </div>
            <div className="modal-actions">
              <button
                className="close-button"
                onClick={() => setShowSettings(false)}
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Video Input Panel */}
      {showVideoInput && (
        <div className="modal-overlay">
          <div className="video-modal">
            <h3 className="modal-title">Ganti Video YouTube</h3>
            <div className="video-input-content">
              <label className="video-input-label">URL YouTube:</label>
              <input
                type="url"
                value={tempVideoUrl}
                onChange={(e) => setTempVideoUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
                className="video-input"
              />
              <p className="video-input-help">
                Masukkan URL YouTube yang valid (contoh:{" "}
                {"https://www.youtube.com/watch?v=dQw4w9WgXcQ"})
              </p>
            </div>
            <div className="modal-actions">
              <button className="apply-button" onClick={handleVideoChange}>
                Terapkan Video
              </button>
              <button
                className="cancel-button"
                onClick={() => {
                  setShowVideoInput(false);
                  setTempVideoUrl("");
                }}
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Display;