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
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showSettings, setShowSettings] = useState(false);
  const [showVideoInput, setShowVideoInput] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  const [tempVideoUrl, setTempVideoUrl] = useState("");
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [queueData, setQueueData] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isUpdatingVideo, setIsUpdatingVideo] = useState(false);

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

  // Fungsi untuk mendapatkan teks status yang akan ditampilkan
  const getStatusDisplayText = (status) => {
    switch (status) {
      case "PROCESS":
        return "Belum Dikerjakan";
      case "FINISH":
        return "Dikerjakan";
      case "DELIVERY":
        return "Finish";
      case "LATE":
        return "LATE";
      default:
        return status;
    }
  };

  // Fungsi untuk fetch data antrian dari backend
  const fetchQueueData = useCallback(async () => {
    try {
      setError(null);
      const response = await api.get("/antrian/display");
      const backendData = response.data.data;

      console.log("Backend data:", backendData); // Debug log

      const newQueueData = {};
      backendData.forEach((item) => {
        const nomor = item.nomorAntrian;

       // Map status dari backend ke format frontend
        const now = new Date();
        let status = "PROCESS";

        // Deteksi jika lebih dari 1 jam dan masih menunggu
        const createdAt = item.createdAt ? new Date(item.createdAt) : null;
        if (
          item.status === "menunggu" &&
          createdAt &&
          now - createdAt > 60 * 60 * 1000
        ) {
          status = "LATE";
        } else if (item.status === "selesai") {
          status = "FINISH";
        } else if (item.status === "sudah diambil") {
          status = "DELIVERY";
        }

        // Map tipe oli dari backend ke warna
        const oilType =
          item.oli === "synthetic"
            ? "gray"
            : item.oli === "full synthetic" || item.oli === "full synthtic"
            ? "green"
            : item.oli === "gold"
            ? "gold"
            : "gray";

        // Parse estimasi waktu selesai
        let finishTime = null;
        if (item.estimasi) {
          // Jika estimasi dalam format "HH:MM", gabungkan dengan tanggal hari ini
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

        // Debug log untuk setiap item
        console.log(
          `Queue ${nomor}: Backend oli="${
            item.oli
          }" -> Frontend oil="${oilType}" -> Color="${getOilColor(oilType)}"`
        );
      });

      setQueueData(newQueueData);
      setIsLoading(false);
    } catch (err) {
      console.error("Error fetching queue data:", err);
      setError("Gagal mengambil data antrian. Periksa koneksi server.");
      setIsLoading(false);

      // Show error notification
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Gagal mengambil data antrian dari server",
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });
    }
  }, []);

  // Fungsi untuk fetch video URL dari backend
  const fetchVideoUrl = useCallback(async () => {
    try {
      console.log("Fetching video URL from backend...");
      const response = await api.get("/link/video");
      const url = response.data?.data?.url;

      console.log("Video URL response:", response.data);

      if (url) {
        setVideoUrl(url);
        setIsVideoReady(true);
        console.log("Video URL loaded:", url);
      } else {
        // Jika tidak ada video di database, gunakan default
        const defaultVideoUrl = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";
        setVideoUrl(defaultVideoUrl);
        setIsVideoReady(true);
        console.log("Using default video URL");
      }
    } catch (err) {
      console.error("Error fetching video URL:", err);
      // Jika error, gunakan video default
      const defaultVideoUrl = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";
      setVideoUrl(defaultVideoUrl);
      setIsVideoReady(true);

      // Show warning if it's not a 404 (which means no video set yet)
      if (err.response?.status !== 404) {
        Swal.fire({
          icon: "warning",
          title: "Peringatan",
          text: "Gagal mengambil video dari server, menggunakan video default",
          toast: true,
          position: "top-end",
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
        });
      }
    }
  }, []);

  // Fungsi untuk update video URL ke backend
  const updateVideoUrl = useCallback(async (newUrl) => {
    try {
      setIsUpdatingVideo(true);
      console.log("Updating video URL:", newUrl);

      const response = await api.put("/link/video", {
        url: newUrl,
      });

      console.log("Update video response:", response.data);

      if (response.data.message) {
        Swal.fire({
          icon: "success",
          title: "Berhasil",
          text: response.data.message,
          toast: true,
          position: "top-end",
          showConfirmButton: false,
          timer: 2000,
          timerProgressBar: true,
        });

        // Update local state
        setVideoUrl(newUrl);
        setIsVideoReady(true);
        return true;
      }
    } catch (err) {
      console.error("Error updating video URL:", err);

      let errorMessage = "Gagal memperbarui video";
      if (err.response?.data?.message) {
        errorMessage = err.response.data.message;
      } else if (err.response?.status === 401) {
        errorMessage = "Unauthorized: Silakan login kembali";
      } else if (err.response?.status === 400) {
        errorMessage = "URL video tidak valid";
      }

      Swal.fire({
        icon: "error",
        title: "Error",
        text: errorMessage,
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });

      return false;
    } finally {
      setIsUpdatingVideo(false);
    }
  }, []);

  // Initial data fetch dan setup auto refresh setiap 5 detik
  useEffect(() => {
    fetchQueueData();
    const refreshTimer = setInterval(() => {
      fetchQueueData();
    }, 5000); // Refresh setiap 5 detik untuk mengurangi beban server
    dataRefreshTimerRef.current = refreshTimer;

    return () => {
      if (dataRefreshTimerRef.current) {
        clearInterval(dataRefreshTimerRef.current);
      }
    };
  }, [fetchQueueData]);

  // Fetch video URL saat komponen dimount
  useEffect(() => {
    fetchVideoUrl();
  }, [fetchVideoUrl]);

  // Auto rotation untuk antrian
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

  // Validate YouTube URL
  const isValidYouTubeUrl = (url) => {
    if (!url) return false;
    const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+/;
    return youtubeRegex.test(url);
  };

  // ✅ PERBAIKAN: Warna oli yang sesuai dengan background CSS
  const getOilColor = (type) => {
    switch (type) {
      case "gold":
        return "#DAA520"; // Emas untuk Gold Full Synthetic
      case "green":
        return "#1565C0"; // Biru untuk Full Synthetic (sesuai background biru)
      case "gray":
        return "#4CAF50"; // Hijau untuk Synthetic (sesuai background hijau)
      default:
        return "#DAA520"; // Default emas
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

  // Format estimated completion time
  const formatEstimatedTime = (date) => {
    if (!date) return "N/A";
    return date.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Handle back to queue search
  const handleBackToQueue = () => {
    navigate("/dashboard");
  };

  // Handle video URL change with backend integration
  const handleVideoChange = async () => {
    if (!tempVideoUrl.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Peringatan",
        text: "URL video tidak boleh kosong",
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 2000,
        timerProgressBar: true,
      });
      return;
    }

    // Validate YouTube URL
    if (!isValidYouTubeUrl(tempVideoUrl)) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "URL harus berupa link YouTube yang valid",
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });
      return;
    }

    // Update video URL to backend
    const success = await updateVideoUrl(tempVideoUrl);

    if (success) {
      setShowVideoInput(false);
      setTempVideoUrl("");
    }
  };

  // Convert YouTube URL to embeddable format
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

  // ✅ PERBAIKAN: Get bottom card class based on oil type and status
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
    } else if (queueInfo.status === "LATE") {
      statusClass = "card-status-late"; // ⬅️ tambahkan ini
    }

    // Gabungkan semua class
    const finalClass = `${baseClass} ${oilClass} ${statusClass}`.trim();

    // Debug log untuk memastikan class yang benar
    console.log(
      `Queue ${queueInfo.plateNumber}: Oil=${queueInfo.oil}, Status=${
        queueInfo.status
      }, Classes=${finalClass}, Color=${getOilColor(queueInfo.oil)}`
    );

    return finalClass;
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
  const ProfessionalCarIcon = ({ size = "large", status }) => {
    const isLarge = size === "large";
    const viewBox = isLarge ? "0 0 180 108" : "0 0 80 48";
    const className = isLarge ? "car-icon-large" : "car-icon-small";

    // 🔴 Jika status LATE, warnai merah
    const fillColor = status === "LATE" ? "#FF0000" : "rgba(255,255,255,0.95)";

    return (
      <svg viewBox={viewBox} className={className}>
        <defs>
          <linearGradient
            id={`carBodyGradient-${size}-${status}`}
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
          fill={`url(#carBodyGradient-${size}-${status})`}
          stroke="rgba(0,0,0,0.1)"
          strokeWidth="0.5"
        />
        <path
          d={
            isLarge
              ? "M 50 58 L 130 58 L 121 40 L 59 40 Z"
              : "M 22 26 L 58 26 L 54 18 L 26 18 Z"
          }
          fill={`url(#carBodyGradient-${size}-${status})`}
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
      <div className="display-container loading-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p></p>
        </div>
      </div>
    );
  }

  // Error state
  if (error && Object.keys(queueData).length === 0) {
    return (
      <div className="display-container error-container">
        <div className="error-message">
          <h2>⚠️ Koneksi Bermasalah</h2>
          <p>{error}</p>
          <button onClick={fetchQueueData} className="retry-button">
            Coba Lagi
          </button>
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
          <div className="date">
            {currentTime.toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </div>
          <div className="time">{formatTime(currentTime)}</div>
        </div>
      </div>

      {/* Connection Status Indicator */}
      <div className={`connection-status ${error ? "error" : "connected"}`}>
        <span className="status-dot"></span>
        {error ? "Koneksi Bermasalah" : ""}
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
              <ProfessionalCarIcon
                size="large"
                status={currentQueueData?.status}
              />
            </div>
            <div className="status-text">
              {getStatusDisplayText(currentQueueData?.status) || "LOADING"}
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
                    <ProfessionalCarIcon
                      size="small"
                      status={queueInfo?.status}
                    />
                  </div>
                  <div className="card-status">{getStatusDisplayText(queueInfo.status)}</div>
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
          ← Kembali ke Dashboard
        </button>
        <button
          className="footer-button"
          onClick={() => setShowSettings(!showSettings)}
        >
          ⚙️ Auto: {rotationSpeed}s
        </button>
        <button
          className="footer-button"
          onClick={() => setShowVideoInput(true)}
        >
          📺 Ganti Video
        </button>
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <div className="modal-overlay">
          <div className="settings-modal">
            <h3 className="modal-title">Pengaturan Rotasi Antrian</h3>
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
                disabled={isUpdatingVideo}
              />
              <p className="video-input-help">
                Masukkan URL YouTube yang valid (youtube.com atau youtu.be)
              </p>
              {isUpdatingVideo && (
                <div className="updating-indicator">
                  <div className="updating-spinner"></div>
                  <span>Memperbarui video...</span>
                </div>
              )}
            </div>
            <div className="modal-actions">
              <button
                className="apply-button"
                onClick={handleVideoChange}
                disabled={isUpdatingVideo || !tempVideoUrl.trim()}
              >
                {isUpdatingVideo ? "Memperbarui..." : "Terapkan Video"}
              </button>
              <button
                className="cancel-button"
                onClick={() => {
                  setShowVideoInput(false);
                  setTempVideoUrl("");
                }}
                disabled={isUpdatingVideo}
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