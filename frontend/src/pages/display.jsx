import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/display.css";

const Display = () => {
  const navigate = useNavigate();
  const [currentQueue, setCurrentQueue] = useState(1); // Tambahkan ini!
  const [rotationSpeed, setRotationSpeed] = useState(3);
  const [queueData, setQueueData] = useState({
    1: {
      status: "PROCESS",
      color: "white",
      oil: "gold",
      startTime: Date.now(),
    },
    2: {
      status: "FINISH",
      color: "white",
      oil: "green",
      startTime: Date.now() - 300000,
    },
    3: {
      status: "PROCESS",
      color: "white",
      oil: "gray",
      startTime: Date.now() - 180000,
    },
    4: {
      status: "TAKEN",
      color: "white",
      oil: "gray",
      startTime: Date.now() - 600000,
    },
    5: {
      status: "PROCESS",
      color: "white",
      oil: "green",
      startTime: Date.now() - 120000,
    },
    6: {
      status: "PROCESS",
      color: "white",
      oil: "gold",
      startTime: Date.now() - 90000,
    },
  });
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showSettings, setShowSettings] = useState(false);

  // Replace this section:
  // const youtubeVideos = [
  //   "dQw4w9WgXcQ", // Rick Roll
  //   "9bZkp7q19f0", // Gangnam Style
  //   "kJQP7kiw5Fk", // Despacito
  //   "fJ9rUzIMcZQ", // Bohemian Rhapsody
  //   "hTWKbfoikeg", // Smells Like Teen Spirit
  //   "YQHsXMglC9A", // Hello - Adele
  //   "CevxZvSJLk8", // Katy Perry - Roar
  //   "JGwWNGJdvx8", // Shape of You
  // ]

  // const [currentVideoId, setCurrentVideoId] = useState(youtubeVideos[0])

  // With this:
  const [videoUrl, setVideoUrl] = useState(""); // Will be set with provided URL
  const [isVideoReady, setIsVideoReady] = useState(false);

  // Update current time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Auto-rotate queue based on rotation speed
  useEffect(() => {
    const queueTimer = setInterval(() => {
      setCurrentQueue((prev) => (prev >= 6 ? 1 : prev + 1));
    }, rotationSpeed * 1000);

    return () => clearInterval(queueTimer);
  }, [rotationSpeed]);

  // Check for overtime cars (5+ minutes)
  useEffect(() => {
    const overtimeTimer = setInterval(() => {
      const now = Date.now();
      setQueueData((prev) => {
        const updated = { ...prev };
        Object.keys(updated).forEach((key) => {
          const queue = updated[key];
          if (
            queue.status === "PROCESS" &&
            now - queue.startTime >= 5 * 60 * 1000
          ) {
            updated[key] = { ...queue, color: "red" };
          }
        });
        return updated;
      });
    }, 1000);

    return () => clearInterval(overtimeTimer);
  }, []);

  // Remove this useEffect:
  // useEffect(() => {
  //   const videoTimer = setInterval(() => {
  //     const randomIndex = Math.floor(Math.random() * youtubeVideos.length)
  //     setCurrentVideoId(youtubeVideos[randomIndex])
  //   }, 30000)

  //   return () => clearInterval(videoTimer)
  // }, [])

  // Add this function instead:
  const setVideoFromUrl = (url) => {
    setVideoUrl(url);
    setIsVideoReady(true);
  };

  // Get oil color based on type
  const getOilColor = (type) => {
    switch (type) {
      case "gold":
        return "#FFD700";
      case "green":
        return "#22c55e";
      case "gray":
        return "#6b7280";
      default:
        return "#FFD700";
    }
  };

  // Get section background color based on status
  const getSectionColor = (status) => {
    switch (status) {
      case "FINISH":
        return "section-green"; // Green
      case "PROCESS":
        return "section-blue"; // Blue
      case "TAKEN":
        return "section-yellow"; // Yellow
      default:
        return "section-blue";
    }
  };

  // Get status indicator color
  const getStatusColor = (status) => {
    switch (status) {
      case "FINISH":
        return "green";
      case "PROCESS":
        return "blue";
      case "TAKEN":
        return "yellow";
      default:
        return "blue";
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

  // Handle back to queue menu
  const handleBackToQueue = () => {
    router.push("/antrian");
  };

  // Replace handleChangeVideo function:
  const handleChangeVideo = () => {
    // This will be used to refresh/reload the current video
    if (videoUrl) {
      setIsVideoReady(false);
      setTimeout(() => {
        setIsVideoReady(true);
      }, 100);
    }
  };

  // Add function to set video URL (can be called from outside)
  const updateVideoUrl = (newUrl) => {
    setVideoFromUrl(newUrl);
  };

  // Expose function globally for external access
  useEffect(() => {
    window.updateDisplayVideo = updateVideoUrl;
    return () => {
      delete window.updateDisplayVideo;
    };
  }, []);

  // Get current queue data
  const currentQueueData = queueData[currentQueue];

  return (
    <div className="display-container">
      {/* Header */}
      <div className="header">
        <div className="header-left">
          <div className="toyota-logo">
            <div className="toyota-oval-outer">
              <div className="toyota-oval-inner">
                <div className="toyota-symbol">
                  <div className="toyota-ring-outer"></div>
                  <div className="toyota-ring-inner"></div>
                  <div className="toyota-ring-center"></div>
                </div>
              </div>
            </div>
          </div>
          <div className="header-text">
            <div className="service-center">TOYOTA SERVICE CENTER</div>
            <div className="digital-system">Sistem Antrian Digital</div>
          </div>
        </div>
        <div className="header-right">
          <div className="date">24 Juni 2025</div>
          <div className="time">{formatTime(currentTime)}</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Large Process Section */}
        <div className="main-section">
          <div className="queue-number">{currentQueue}</div>

          <div className="main-center">
            <div className="car-container">
              <svg
                viewBox="0 0 240 160"
                className={`car-svg-main ${
                  currentQueueData.color === "red" ? "overtime" : ""
                }`}
              >
                {/* Car shadow */}
                <ellipse
                  cx="120"
                  cy="145"
                  rx="85"
                  ry="8"
                  fill="rgba(0,0,0,0.1)"
                />

                {/* Main car body */}
                <path
                  d="M 60 100 L 180 100 L 175 130 L 65 130 Z"
                  fill={currentQueueData.color}
                />

                {/* Car roof/windshield */}
                <path
                  d="M 75 100 L 165 100 L 155 70 L 85 70 Z"
                  fill={currentQueueData.color}
                />

                {/* Windshield glass with holographic effect */}
                <path
                  d="M 80 95 L 160 95 L 152 75 L 88 75 Z"
                  fill="url(#windshieldGradient)"
                  stroke="rgba(139, 92, 246, 0.5)"
                  strokeWidth="1"
                />

                {/* Gradient definitions */}
                <defs>
                  <linearGradient
                    id="windshieldGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="rgba(139, 92, 246, 0.2)" />
                    <stop offset="50%" stopColor="rgba(139, 92, 246, 0.1)" />
                    <stop offset="100%" stopColor="rgba(139, 92, 246, 0.3)" />
                  </linearGradient>
                  <radialGradient
                    id="headlightGradient"
                    cx="50%"
                    cy="50%"
                    r="50%"
                  >
                    <stop offset="0%" stopColor="rgba(255,255,255,1)" />
                    <stop offset="70%" stopColor="rgba(255,255,255,0.8)" />
                    <stop offset="100%" stopColor="rgba(255,255,255,0.4)" />
                  </radialGradient>
                </defs>

                {/* Front grille */}
                <rect
                  x="175"
                  y="105"
                  width="8"
                  height="20"
                  rx="2"
                  fill={currentQueueData.color}
                />

                {/* Headlights with glow effect */}
                <circle
                  cx="85"
                  cy="115"
                  r="8"
                  fill={currentQueueData.color}
                  stroke="rgba(0,0,0,0.1)"
                  strokeWidth="1"
                />
                <circle
                  cx="155"
                  cy="115"
                  r="8"
                  fill={currentQueueData.color}
                  stroke="rgba(0,0,0,0.1)"
                  strokeWidth="1"
                />
                <circle cx="85" cy="115" r="5" fill="url(#headlightGradient)" />
                <circle
                  cx="155"
                  cy="115"
                  r="5"
                  fill="url(#headlightGradient)"
                />

                {/* Wheels with premium design */}
                <circle cx="90" cy="130" r="12" fill="#1a1a1a" />
                <circle cx="150" cy="130" r="12" fill="#1a1a1a" />
                <circle cx="90" cy="130" r="8" fill="#333" />
                <circle cx="150" cy="130" r="8" fill="#333" />
                <circle cx="90" cy="130" r="4" fill="#666" />
                <circle cx="150" cy="130" r="4" fill="#666" />
                <circle cx="90" cy="130" r="2" fill="#999" />
                <circle cx="150" cy="130" r="2" fill="#999" />

                {/* Car details and reflections */}
                <rect
                  x="95"
                  y="108"
                  width="50"
                  height="2"
                  rx="1"
                  fill="rgba(0,0,0,0.1)"
                />
                <rect
                  x="100"
                  y="112"
                  width="40"
                  height="1"
                  rx="0.5"
                  fill="rgba(0,0,0,0.1)"
                />

                {/* Side mirror */}
                <ellipse
                  cx="75"
                  cy="95"
                  rx="3"
                  ry="2"
                  fill={currentQueueData.color}
                />
                <ellipse
                  cx="165"
                  cy="95"
                  rx="3"
                  ry="2"
                  fill={currentQueueData.color}
                />
              </svg>
            </div>
            <div className="process-label">{currentQueueData.status}</div>
            <div className="elapsed-time">
              {Math.floor((Date.now() - currentQueueData.startTime) / 60000)}{" "}
              menit
            </div>
          </div>

          <div className="oil-container">
            <svg viewBox="0 0 80 100" className="oil-svg-main">
              {/* Oil container shadow */}
              <ellipse cx="45" cy="92" rx="20" ry="3" fill="rgba(0,0,0,0.1)" />

              {/* Gradient definitions for oil */}
              <defs>
                <linearGradient
                  id="oilGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop
                    offset="0%"
                    stopColor={getOilColor(currentQueueData.oil)}
                  />
                  <stop
                    offset="50%"
                    stopColor={getOilColor(currentQueueData.oil)}
                    stopOpacity="0.8"
                  />
                  <stop
                    offset="100%"
                    stopColor={getOilColor(currentQueueData.oil)}
                    stopOpacity="0.6"
                  />
                </linearGradient>
                <radialGradient id="oilShine" cx="30%" cy="30%" r="40%">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                </radialGradient>
              </defs>

              {/* Main oil container body */}
              <path
                d="M 25 40 L 60 40 L 58 85 L 27 85 Z"
                fill="url(#oilGradient)"
              />

              {/* Shine effect */}
              <path
                d="M 25 40 L 60 40 L 58 85 L 27 85 Z"
                fill="url(#oilShine)"
              />

              {/* Container neck */}
              <rect
                x="30"
                y="30"
                width="25"
                height="15"
                rx="2"
                fill={getOilColor(currentQueueData.oil)}
              />

              {/* Container cap */}
              <rect
                x="32"
                y="20"
                width="21"
                height="15"
                rx="3"
                fill={getOilColor(currentQueueData.oil)}
              />
              <rect
                x="34"
                y="22"
                width="17"
                height="3"
                rx="1"
                fill="rgba(0,0,0,0.1)"
              />

              {/* Handle with 3D effect */}
              <path
                d="M 18 50 Q 15 55 15 65 Q 15 75 18 80 L 25 78 Q 22 73 22 65 Q 22 57 25 52 Z"
                fill={getOilColor(currentQueueData.oil)}
              />

              {/* Handle connector */}
              <rect
                x="25"
                y="55"
                width="8"
                height="20"
                rx="2"
                fill={getOilColor(currentQueueData.oil)}
              />

              {/* Premium label */}
              <rect
                x="30"
                y="50"
                width="25"
                height="20"
                rx="2"
                fill="rgba(255,255,255,0.2)"
              />
              <rect
                x="32"
                y="55"
                width="21"
                height="2"
                rx="1"
                fill="rgba(0,0,0,0.1)"
              />
              <rect
                x="32"
                y="60"
                width="15"
                height="2"
                rx="1"
                fill="rgba(0,0,0,0.1)"
              />

              {/* Oil type indicator */}
              <circle cx="50" cy="65" r="3" fill="rgba(255,255,255,0.3)" />
              <text
                x="50"
                y="67"
                textAnchor="middle"
                fontSize="4"
                fill="rgba(0,0,0,0.6)"
              >
                {currentQueueData.oil === "gold"
                  ? "G"
                  : currentQueueData.oil === "green"
                  ? "F"
                  : "S"}
              </text>
            </svg>
          </div>
        </div>

        {/* Replace the YouTube iframe section with a video element: */}
        <div className="youtube-section">
          <div className="video-container-full">
            {isVideoReady ? (
              <video
                src={videoUrl}
                autoPlay
                muted
                loop
                className="video-element-full"
                onError={() => setIsVideoReady(false)}
              />
            ) : (
              <div className="video-placeholder">
                <div className="placeholder-content">
                  <div className="placeholder-icon">🎥</div>
                  <div className="placeholder-text">Video akan dimuat...</div>
                  <div className="placeholder-subtext">Menunggu URL video</div>
                </div>
              </div>
            )}

            <div className="video-overlay">
              <div className="video-brand">
                <div className="video-status">
                  {isVideoReady ? "🔴 LIVE" : "⏸️ STANDBY"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sections */}
      <div className="bottom-sections">
        {[2, 3, 4, 5, 6].map((num) => {
          const queueInfo = queueData[num];
          const isActive = num === currentQueue;

          return (
            <div
              key={num}
              className={`section ${getSectionColor(queueInfo.status)} ${
                isActive ? "active" : ""
              }`}
            >
              <div className="section-number">{num}</div>
              <div className="section-content">
                <svg viewBox="0 0 100 70" className="small-car-svg">
                  <path
                    d="M 20 45 L 80 45 L 78 60 L 22 60 Z"
                    fill={queueInfo.color}
                  />
                  <path
                    d="M 28 45 L 72 45 L 68 35 L 32 35 Z"
                    fill={queueInfo.color}
                  />
                  <path
                    d="M 30 42 L 70 42 L 67 37 L 33 37 Z"
                    fill="rgba(255,255,255,0.3)"
                  />
                  <circle cx="35" cy="52" r="5" fill={queueInfo.color} />
                  <circle cx="65" cy="52" r="5" fill={queueInfo.color} />
                  <circle cx="35" cy="52" r="3" fill="rgba(255,255,255,0.8)" />
                  <circle cx="65" cy="52" r="3" fill="rgba(255,255,255,0.8)" />
                  <circle cx="30" cy="60" r="4" fill="#333" />
                  <circle cx="70" cy="60" r="4" fill="#333" />
                </svg>
                <div className="section-status">{queueInfo.status}</div>
              </div>
              <div
                className={`status-indicator ${getStatusColor(
                  queueInfo.status
                )}`}
              ></div>
              <div className="oil-indicator">
                <svg viewBox="0 0 24 30" className="small-oil-svg">
                  <path
                    d="M 6 12 L 18 12 L 17 26 L 7 26 Z"
                    fill={queueInfo.oil}
                  />
                  <rect
                    x="8"
                    y="8"
                    width="8"
                    height="6"
                    rx="1"
                    fill={queueInfo.oil}
                  />
                  <rect
                    x="9"
                    y="6"
                    width="6"
                    height="4"
                    rx="1"
                    fill={queueInfo.oil}
                  />
                  <path
                    d="M 4 15 Q 3 16 3 20 Q 3 24 4 25 L 6 24 Q 5 22 5 20 Q 5 18 6 16 Z"
                    fill={queueInfo.oil}
                  />
                </svg>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="footer-display">
        <button className="footer-button left" onClick={handleBackToQueue}>
          ← Kembali ke Pencarian Antrian
        </button>
        <div className="footer-center">
          <button
            className="settings-button"
            onClick={() => setShowSettings(!showSettings)}
          >
            ⚙️ Auto: {rotationSpeed}s
          </button>
        </div>
        <button className="footer-button right" onClick={handleChangeVideo}>
          Ganti Video 🎥
        </button>
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <div className="settings-panel">
          <div className="settings-content">
            <h3>Pengaturan Rotasi Antrian</h3>
            <div className="speed-controls">
              <label>Kecepatan Rotasi (detik):</label>
              <div className="speed-buttons">
                {[1, 2, 3, 4, 5, 10].map((speed) => (
                  <button
                    key={speed}
                    className={`speed-btn ${
                      rotationSpeed === speed ? "active" : ""
                    }`}
                    onClick={() => setRotationSpeed(speed)}
                  >
                    {speed}s
                  </button>
                ))}
              </div>
            </div>
            <button
              className="close-settings"
              onClick={() => setShowSettings(false)}
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Display;
