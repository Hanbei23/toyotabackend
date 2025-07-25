"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/displayuser.css";
import api from "../api";
import Swal from "sweetalert2";

const Display = () => {
  const navigate = useNavigate();
  const [currentQueue, setCurrentQueue] = useState(1);
  const [rotationSpeed, setRotationSpeed] = useState(3);
  const [overdueThresholdHours, setOverdueThresholdHours] = useState(2);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showSettings, setShowSettings] = useState(false);
  const [showVideoInput, setShowVideoInput] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  const [tempVideoUrl, setTempVideoUrl] = useState("");
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [queueData, setQueueData] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const rotationTimerRef = useRef(null);
  const dataRefreshTimerRef = useRef(null);
  const clockTimerRef = useRef(null);
  const latestQueueData = useRef(queueData);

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

  // Fungsi untuk fetch data antrian dari backend
  const fetchQueueData = useCallback(async () => {
    try {
      setError(null);
      const res = await api.get("/antrian/displayUser");
      const backendData = res.data.data;
      const newQueueData = {};

      backendData.forEach((item) => {
        const nomor = item.nomorAntrian;

        // Map status dari backend ke format display
        let status;
        switch (item.status) {
          case "menunggu":
            status = "PROCESS";
            break;
          case "selesai":
            status = "FINISH";
            break;
          case "diambil":
            status = "DELIVERY";
            break;
          default:
            status = "PROCESS";
        }

        // Map oil type dari backend ke warna
        let oilType;
        switch (item.oli) {
          case "synthetic":
            oilType = "gray";
            break;
          case "full synthtic":
          case "full synthetic":
            oilType = "green";
            break;
          case "gold":
            oilType = "gold";
            break;
          default:
            oilType = "gray";
        }

        // Parse estimasi waktu selesai
        let finishTime = null;
        if (item.estimasi) {
          const today = new Date();
          const [hours, minutes] = item.estimasi.split(":");
          finishTime = new Date(
            today.getFullYear(),
            today.getMonth(),
            today.getDate(),
            Number.parseInt(hours),
            Number.parseInt(minutes)
          );
        }

        newQueueData[nomor] = {
          status: status,
          plateNumber: item.platNomor,
          oil: oilType,
          finishTime: finishTime,
        };
      });

      setQueueData(newQueueData);
      setIsLoading(false);
    } catch (err) {
      console.error("Gagal fetch antrian:", err);
      setError("Gagal mengambil data antrian");
      setIsLoading(false);

      Swal.fire({
        icon: "error",
        title: "Koneksi Error",
        text: "Gagal mengambil data antrian dari server",
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 3000,
      });
    }
  }, []);

  // Initial data fetch dan setup auto refresh setiap 5 detik
  useEffect(() => {
    fetchQueueData();
    const refreshTimer = setInterval(() => {
      fetchQueueData();
    }, 5000);
    dataRefreshTimerRef.current = refreshTimer;
    return () => {
      if (dataRefreshTimerRef.current) {
        clearInterval(dataRefreshTimerRef.current);
      }
    };
  }, [fetchQueueData]);

  // Fetch video URL dari backend
  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const res = await api.get("/link/video");
        const url = res.data?.data?.url;
        if (url) {
          setVideoUrl(url);
          setIsVideoReady(true);
        }
      } catch (err) {
        console.error("Gagal fetch video:", err);
        setVideoUrl("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
        setIsVideoReady(true);
      }
    };
    fetchVideo();
  }, []);

  // Auto rotation logic
  useEffect(() => {
    if (rotationTimerRef.current) {
      clearInterval(rotationTimerRef.current);
    }
    if (rotationSpeed <= 0) {
      return;
    }
    const rotationTimer = setInterval(() => {
      setCurrentQueue((prev) => {
        const currentAvailableQueues = Object.keys(latestQueueData.current)
          .map(Number)
          .sort((a, b) => a - b);
        if (currentAvailableQueues.length === 0) {
          return prev;
        }
        if (!currentAvailableQueues.includes(prev)) {
          return currentAvailableQueues[0];
        }
        const currentIndex = currentAvailableQueues.indexOf(prev);
        const nextIndex = (currentIndex + 1) % currentAvailableQueues.length;
        return currentAvailableQueues[nextIndex];
      });
    }, rotationSpeed * 1000);
    rotationTimerRef.current = rotationTimer;
    return () => {
      if (rotationTimerRef.current) {
        clearInterval(rotationTimerRef.current);
      }
    };
  }, [rotationSpeed]);

  // Handle queue data changes
  useEffect(() => {
    const availableQueues = Object.keys(queueData)
      .map(Number)
      .sort((a, b) => a - b);
    if (availableQueues.length > 0) {
      if (
        !availableQueues.includes(currentQueue) ||
        availableQueues.length === 1
      ) {
        setCurrentQueue(availableQueues[0]);
      }
    } else {
      setCurrentQueue(null);
    }
  }, [queueData, currentQueue]);

  // Cleanup timers
  useEffect(() => {
    return () => {
      if (rotationTimerRef.current) clearInterval(rotationTimerRef.current);
      if (dataRefreshTimerRef.current)
        clearInterval(dataRefreshTimerRef.current);
      if (clockTimerRef.current) clearInterval(clockTimerRef.current);
    };
  }, []);

  // Helper functions
  const getOilColor = (type) => {
    switch (type) {
      case "gold":
        return "#DAA520";
      case "green":
        return "#1565C0";
      case "gray":
        return "#4CAF50";
      default:
        return "#DAA520";
    }
  };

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

  const formatTime = (date) => {
    return date.toLocaleTimeString("id-ID", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  const formatEstimatedTime = (date) => {
    if (!date) return "N/A";
    return date.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getCurrentDate = () => {
    const today = new Date();
    return today.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const handleBackToQueue = () => {
    navigate("/antrianPages");
  };

  const handleVideoChange = async () => {
    if (tempVideoUrl.trim()) {
      try {
        setVideoUrl(tempVideoUrl);
        setIsVideoReady(true);
        setShowVideoInput(false);
        setTempVideoUrl("");

        Swal.fire({
          icon: "success",
          title: "Video Updated",
          text: "Video berhasil diperbarui",
          toast: true,
          position: "top-end",
          showConfirmButton: false,
          timer: 2000,
        });
      } catch (err) {
        console.error("Gagal update video:", err);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Gagal memperbarui video",
          toast: true,
          position: "top-end",
          showConfirmButton: false,
          timer: 3000,
        });
      }
    }
  };

  const getEmbedUrl = (url) => {
    if (!url) return "";
    try {
      if (url.includes("youtube.com/watch?v=")) {
        const videoId = url.split("v=")[1].split("&")[0];
        return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=1&modestbranding=1&rel=0`;
      }
      if (url.includes("youtu.be/")) {
        const videoId = url.split("youtu.be/")[1].split("?")[0];
        return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=1&modestbranding=1&rel=0`;
      }
      if (url.includes("youtube.com/embed/")) {
        return url;
      }
      return url;
    } catch (error) {
      console.error("Error converting YouTube URL:", error);
      return url;
    }
  };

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

  const getOtherQueues = () => {
    const availableQueues = Object.keys(queueData)
      .map(Number)
      .sort((a, b) => a - b);
    if (availableQueues.length <= 6) {
      return availableQueues.filter((num) => num !== currentQueue);
    }
    const currentIndex = availableQueues.indexOf(currentQueue);
    const otherQueues = [];
    for (let i = 1; i <= 5; i++) {
      const nextIndex = (currentIndex + i) % availableQueues.length;
      otherQueues.push(availableQueues[nextIndex]);
    }
    return otherQueues;
  };

  // ✅ PERBAIKAN: Fungsi yang sudah diperbaiki
  const getBottomCardClass = (queueInfo) => {
    const baseClass = "bottom-card";

    // Tentukan class berdasarkan warna oli terlebih dahulu
    let oilClass = "card-default";
    if (queueInfo && queueInfo.oil) {
      const oilClasses = {
        gold: "card-gold",
        green: "card-green",
        gray: "card-gray",
      };
      oilClass = oilClasses[queueInfo.oil] || "card-default";
    }

    // Tambahkan class status sebagai modifier
    let statusClass = "";
    if (queueInfo.status === "FINISH") {
      statusClass = "card-status-finish";
    } else if (queueInfo.status === "DELIVERY") {
      statusClass = "card-status-delivery";
    }

    // Gabungkan semua class
    return `${baseClass} ${oilClass} ${statusClass}`.trim();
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

  // Professional Car Component
  const ProfessionalCarIcon = ({ size = "large" }) => {
    const isLarge = size === "large";
    const viewBox = isLarge ? "0 0 180 108" : "0 0 80 48";
    const className = isLarge ? "car-icon-large" : "car-icon-small";
    const fillColor = "rgba(255,255,255,0.95)";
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

  // Loading state
  if (isLoading) {
    return (
      <div className="display-container">
        <div className="loading-overlay">
          <div className="loading-spinner"></div>
          <p>Memuat data antrian...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error && Object.keys(queueData).length === 0) {
    return (
      <div className="display-container">
        <div className="error-overlay">
          <div className="error-message">
            <h3>Koneksi Error</h3>
            <p>{error}</p>
            <button onClick={fetchQueueData} className="retry-button">
              Coba Lagi
            </button>
          </div>
        </div>
      </div>
    );
  }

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
          <div className="date">{getCurrentDate()}</div>
          <div className="time">{formatTime(currentTime)}</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Left Section - Current Queue */}
        <div
          className={`main-section ${getMainSectionClass(currentQueueData)}`}
        >
          <div className="queue-number">{currentQueue || "..."}</div>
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
                Click "Ganti Video" untuk menambah konten YouTube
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
                Masukkan URL YouTube yang valid (contoh:
                https://www.youtube.com/watch?v=dQw4w9WgXcQ)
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
