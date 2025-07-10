"use client";

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/display.css";
const Display = () => {
  const router = useNavigate();
  const [currentQueue, setCurrentQueue] = useState(1);
  const [rotationSpeed, setRotationSpeed] = useState(3);
  const [queueData, setQueueData] = useState({
    1: {
      status: "PROCESS",
      plateNumber: "B 1847 KLM",
      color: "white",
      oil: "gold",
      startTime: Date.now(),
    },
    2: {
      status: "FINISH",
      plateNumber: "D 2956 XYZ",
      color: "white",
      oil: "green",
      startTime: Date.now() - 300000,
    },
    3: {
      status: "PROCESS",
      plateNumber: "F 3721 ABC",
      color: "white",
      oil: "gray",
      startTime: Date.now() - 180000,
    },
    4: {
      status: "TAKEN",
      plateNumber: "AA 4638 DE",
      color: "white",
      oil: "gray",
      startTime: Date.now() - 600000,
    },
    5: {
      status: "PROCESS",
      plateNumber: "B 5492 FGH",
      color: "white",
      oil: "green",
      startTime: Date.now() - 120000,
    },
    6: {
      status: "FINISH",
      plateNumber: "L 6183 IJK",
      color: "white",
      oil: "gold",
      startTime: Date.now() - 90000,
    },
  });
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showSettings, setShowSettings] = useState(false);
  const [showVideoInput, setShowVideoInput] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  const [tempVideoUrl, setTempVideoUrl] = useState("");
  const [isVideoReady, setIsVideoReady] = useState(false);

  // Update current time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Check for overdue cars every 30 seconds and update colors - ALL STATUSES
  useEffect(() => {
    const overdueTimer = setInterval(() => {
      const now = Date.now();
      const FIVE_MINUTES = 5 * 60 * 1000; // 5 minutes in milliseconds

      setQueueData((prevData) => {
        const updatedData = { ...prevData };
        let hasChanges = false;

        Object.keys(updatedData).forEach((queueNum) => {
          const queue = updatedData[queueNum];
          const elapsedTime = now - queue.startTime;

          // Check ALL statuses: PROCESS, FINISH, and TAKEN
          if (
            queue.status === "PROCESS" ||
            queue.status === "FINISH" ||
            queue.status === "TAKEN"
          ) {
            // If more than 5 minutes have passed and car is still white, change to red
            if (elapsedTime >= FIVE_MINUTES && queue.color === "white") {
              updatedData[queueNum] = {
                ...queue,
                color: "red",
              };
              hasChanges = true;

              // Different console messages for different statuses
              const statusMessages = {
                PROCESS: "🚨 OVERDUE PROCESSING",
                FINISH: "🚨 OVERDUE PICKUP",
                TAKEN: "🚨 OVERDUE COLLECTION",
              };

              console.log(
                `${statusMessages[queue.status]} - Queue ${queueNum} (${
                  queue.plateNumber
                }) overdue! Changed to RED after ${Math.floor(
                  elapsedTime / 60000
                )} minutes`
              );
            }
          }
        });

        return hasChanges ? updatedData : prevData;
      });
    }, 30000); // Check every 30 seconds

    return () => clearInterval(overdueTimer);
  }, []);

  // Sequential queue rotation
  useEffect(() => {
    const queueTimer = setInterval(() => {
      setCurrentQueue((prev) => {
        return prev >= 6 ? 1 : prev + 1;
      });
    }, rotationSpeed * 1000);
    return () => clearInterval(queueTimer);
  }, [rotationSpeed]);

  // Get oil color based on type
  const getOilColor = (type) => {
    switch (type) {
      case "gold":
        return "#D4AF37";
      case "green":
        return "#16A34A";
      case "gray":
        return "#6B7280";
      default:
        return "#D4AF37";
    }
  };

  // Get car color based on queue data
  const getCarColor = (queueColor, isMainDisplay = false) => {
    if (queueColor === "red") {
      return isMainDisplay
        ? "rgba(239, 68, 68, 0.95)"
        : "rgba(239, 68, 68, 0.9)"; // Red color
    }
    return isMainDisplay ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.9)"; // White color
  };

  // Get overdue message based on status
  const getOverdueMessage = (status) => {
    const messages = {
      PROCESS: "⚠️ OVERDUE PROCESSING",
      FINISH: "⚠️ OVERDUE PICKUP",
      TAKEN: "⚠️ OVERDUE COLLECTION",
    };
    return messages[status] || "⚠️ OVERDUE";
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

  // Handle back to queue search
  const handleBackToQueue = () => {
    router.push("/cariAntrian");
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

  // Admin function to manually reset car color (for testing/admin control)
  const resetCarColor = (queueNum) => {
    setQueueData((prevData) => ({
      ...prevData,
      [queueNum]: {
        ...prevData[queueNum],
        color: "white",
        startTime: Date.now(), // Reset timer
      },
    }));
  };

  // Admin function to manually set car to red (for testing/admin control)
  const setCarToRed = (queueNum) => {
    setQueueData((prevData) => ({
      ...prevData,
      [queueNum]: {
        ...prevData[queueNum],
        color: "red",
      },
    }));
  };

  // Get dynamic main section color based on current queue
  const getMainSectionClass = (queueNum) => {
    const classes = {
      1: "main-section-slate",
      2: "main-section-emerald",
      3: "main-section-blue",
      4: "main-section-red",
      5: "main-section-indigo",
      6: "main-section-amber",
    };
    return classes[queueNum] || "main-section-slate";
  };

  // Generate random license plates
  const generateRandomPlate = () => {
    const letters = ["B", "D", "F", "AA", "L", "N", "T", "AG", "AD"];
    const randomLetter = letters[Math.floor(Math.random() * letters.length)];
    const randomNumber = Math.floor(Math.random() * 9000) + 1000;
    const suffixes = [
      "ABC",
      "XYZ",
      "KLM",
      "DEF",
      "GHI",
      "JKL",
      "MNO",
      "PQR",
      "STU",
    ];
    const randomSuffix = suffixes[Math.floor(Math.random() * suffixes.length)];
    return `${randomLetter} ${randomNumber} ${randomSuffix}`;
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

  // Professional Car Component with dynamic color support
  const ProfessionalCarIcon = ({
    size = "large",
    fillColor = "#374151",
    queueData = null,
    isMainDisplay = false,
  }) => {
    const isLarge = size === "large";
    const viewBox = isLarge ? "0 0 180 108" : "0 0 80 48";
    const className = isLarge ? "car-icon-large" : "car-icon-small";

    // Use dynamic color if queueData is provided
    const actualFillColor = queueData
      ? getCarColor(queueData.color, isMainDisplay)
      : fillColor;

    // Add pulsing effect for red cars
    const shouldPulse = queueData && queueData.color === "red";

    return (
      <svg
        viewBox={viewBox}
        className={`${className} ${shouldPulse ? "car-overdue" : ""}`}
      >
        <defs>
          <linearGradient
            id={`carBodyGradient-${size}-${queueData?.color || "default"}`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor={actualFillColor} />
            <stop offset="100%" stopColor={actualFillColor} stopOpacity="0.9" />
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
          fill={`url(#carBodyGradient-${size}-${
            queueData?.color || "default"
          })`}
          stroke="rgba(0,0,0,0.1)"
          strokeWidth="0.5"
        />

        <path
          d={
            isLarge
              ? "M 50 58 L 130 58 L 121 40 L 59 40 Z"
              : "M 22 26 L 58 26 L 54 18 L 26 18 Z"
          }
          fill={`url(#carBodyGradient-${size}-${
            queueData?.color || "default"
          })`}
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
          fill={actualFillColor}
          opacity="0.8"
        />
      </svg>
    );
  };

  // Get current queue data
  const currentQueueData = queueData[currentQueue];

  // Get other queues for bottom display
  const getOtherQueues = () => {
    const allQueues = [1, 2, 3, 4, 5, 6];
    return allQueues.filter((num) => num !== currentQueue);
  };

  // Get bottom card class based on status and number
  const getBottomCardClass = (num, status) => {
    const baseClass = "bottom-card";
    switch (status) {
      case "FINISH":
        return `${baseClass} card-emerald`;
      case "PROCESS":
        if (num === 2) return `${baseClass} card-slate`;
        else if (num === 5) return `${baseClass} card-blue`;
        else if (num === 6) return `${baseClass} card-amber`;
        else return `${baseClass} card-indigo`;
      case "TAKEN":
        return `${baseClass} card-red`;
      default:
        return `${baseClass} card-slate`;
    }
  };

  // Randomize license plates periodically
  useEffect(() => {
    const plateTimer = setInterval(() => {
      setQueueData((prev) => {
        const updated = { ...prev };
        const keysToUpdate = Object.keys(updated)
          .sort(() => 0.5 - Math.random())
          .slice(0, Math.floor(Math.random() * 2) + 1);
        keysToUpdate.forEach((key) => {
          updated[key] = {
            ...updated[key],
            plateNumber: generateRandomPlate(),
          };
        });
        return updated;
      });
    }, 15000);

    return () => clearInterval(plateTimer);
  }, []);

  return (
    <div className="display-container">
      {/* Header */}
      <div className="header">
        <div className="header-left">
          <div className="toyota-logo">
            <div className="toyota-oval">
              <div className="toyota-rings">
                <div className="ring ring-1"></div>
                <div className="ring ring-2"></div>
                <div className="ring ring-3"></div>
              </div>
            </div>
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
        <div className={`main-section ${getMainSectionClass(currentQueue)}`}>
          <div className="queue-number">{currentQueue}</div>

          <div className="main-center">
            <div className="license-plate">
              <div className="plate-text">{currentQueueData.plateNumber}</div>
            </div>

            <div className="car-container">
              <ProfessionalCarIcon
                size="large"
                queueData={currentQueueData}
                isMainDisplay={true}
              />
            </div>

            <div className="status-text">
              {currentQueueData.status}
              {currentQueueData.color === "red" && (
                <div className="overdue-indicator">
                  {getOverdueMessage(currentQueueData.status)}
                </div>
              )}
            </div>
          </div>

          <div className="oil-drop-container">
            <ProfessionalOilDrop
              oilType={currentQueueData.oil}
              size="large"
              queueId={`main-${currentQueue}`}
            />
          </div>
        </div>

        {/* Right Section - YouTube Video */}
        <div className="youtube-section">
          {isVideoReady && videoUrl ? (
            <iframe
              src={
                videoUrl.includes("youtube.com/watch?v=")
                  ? videoUrl.replace(
                      "youtube.com/watch?v=",
                      "youtube.com/embed/"
                    ) + "?autoplay=1&mute=1&loop=1"
                  : videoUrl.includes("youtu.be/")
                  ? videoUrl.replace("youtu.be/", "youtube.com/embed/") +
                    "?autoplay=1&mute=1&loop=1"
                  : videoUrl
              }
              className="youtube-iframe"
              allow="autoplay; encrypted-media"
              allowFullScreen
              onError={() => setIsVideoReady(false)}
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
                Click "Ganti Video" to add YouTube content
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

            return (
              <div
                key={num}
                className={getBottomCardClass(num, queueInfo.status)}
              >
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
                      queueData={queueInfo}
                      isMainDisplay={false}
                    />
                  </div>

                  <div className="card-status">
                    {queueInfo.status}
                    {queueInfo.color === "red" && (
                      <span className="overdue-badge">⚠️</span>
                    )}
                  </div>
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
          🎥 Ganti Video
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
                    key={speed}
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
                placeholder="https://www.youtube.com/watch?v=..."
                className="video-input"
              />
              <p className="video-input-help">
                Masukkan URL YouTube yang valid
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
