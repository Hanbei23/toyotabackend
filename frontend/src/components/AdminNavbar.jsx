"use client";
import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../assets/css/adminNavbar.css";

const AdminNavbar = ({ onMenuChange }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();


  const menuItems = [
    { id: "dashboard", label: "Dashboard", path: "/dashboard" },
    { id: "tambah-antrian", label: "Tambah Antrian", path: "/tambah-antrian" },
    { id: "edit-status", label: "Edit Status", path: "/edit-antrian" },
    { id: "display-antrian", label: "Display Antrian", path: "/display" },
    { id: "cari-antrian", label: "Cari Antrian", path: "/antrianPages" },
  ];

  const userMenuItems = [
    {
      id: "logout",
      label: "Sign Out",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16,17 21,12 16,7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
      ),
    },
  ];

  // SweetAlert function
  const showLogoutConfirmation = () => {
    // Create custom SweetAlert
    const swalContainer = document.createElement("div");
    swalContainer.className = "toyota-swal-container";
    swalContainer.innerHTML = `
      <div class="toyota-swal-overlay">
        <div class="toyota-swal-modal">
          <div class="toyota-swal-header">
            <div class="toyota-swal-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                <polyline points="16,17 21,12 16,7"/>
                <line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
            </div>
            <h2>Konfirmasi Logout</h2>
          </div>
          <div class="toyota-swal-body">
            <p>Apakah Anda yakin ingin keluar dari sistem?</p>
            <p class="toyota-swal-subtitle">Anda akan diarahkan ke halaman utama.</p>
          </div>
          <div class="toyota-swal-footer">
            <button class="toyota-swal-btn toyota-swal-btn-cancel" id="cancelLogout">
              Batal
            </button>
            <button class="toyota-swal-btn toyota-swal-btn-confirm" id="confirmLogout">
              <span class="btn-text">Ya, Logout</span>
              <span class="btn-loading" style="display: none;">
                <svg class="loading-spinner" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="31.416" strokeDashoffset="31.416">
                    <animate attributeName="stroke-dasharray" dur="2s" values="0 31.416;15.708 15.708;0 31.416" repeatCount="indefinite"/>
                    <animate attributeName="stroke-dashoffset" dur="2s" values="0;-15.708;-31.416" repeatCount="indefinite"/>
                  </animate>
                </circle>
              </svg>
              Logging out...
            </span>
          </button>
        </div>
      </div>
    `;

    // Add styles
    const swalStyles = document.createElement("style");
    swalStyles.textContent = `
      .toyota-swal-container {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 10000;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", sans-serif;
      }

      .toyota-swal-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        backdrop-filter: blur(4px);
        display: flex;
        align-items: center;
        justify-content: center;
        animation: fadeIn 0.3s ease;
      }

      .toyota-swal-modal {
        background: white;
        border-radius: 16px;
        box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
        max-width: 400px;
        width: 90%;
        overflow: hidden;
        animation: slideIn 0.3s ease;
      }

      .toyota-swal-header {
        padding: 24px 24px 16px;
        text-align: center;
        border-bottom: 1px solid #f1f5f9;
      }

      .toyota-swal-icon {
        width: 64px;
        height: 64px;
        margin: 0 auto 16px;
        background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
      }

      .toyota-swal-icon svg {
        width: 28px;
        height: 28px;
      }

      .toyota-swal-header h2 {
        margin: 0;
        font-size: 20px;
        font-weight: 600;
        color: #1f2937;
      }

      .toyota-swal-body {
        padding: 20px 24px;
        text-align: center;
      }

      .toyota-swal-body p {
        margin: 0 0 8px 0;
        color: #374151;
        font-size: 16px;
        line-height: 1.5;
      }

      .toyota-swal-subtitle {
        font-size: 14px !important;
        color: #6b7280 !important;
      }

      .toyota-swal-footer {
        padding: 16px 24px 24px;
        display: flex;
        gap: 12px;
        justify-content: center;
      }

      .toyota-swal-btn {
        padding: 12px 24px;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s ease;
        border: none;
        min-width: 100px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
      }

      .toyota-swal-btn-cancel {
        background: #f8fafc;
        color: #64748b;
        border: 1px solid #e2e8f0;
      }

      .toyota-swal-btn-cancel:hover {
        background: #f1f5f9;
        color: #475569;
      }

      .toyota-swal-btn-confirm {
        background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
        color: white;
        box-shadow: 0 4px 12px rgba(220, 38, 38, 0.3);
      }

      .toyota-swal-btn-confirm:hover {
        transform: translateY(-1px);
        box-shadow: 0 6px 16px rgba(220, 38, 38, 0.4);
      }

      .toyota-swal-btn-confirm:disabled {
        opacity: 0.7;
        cursor: not-allowed;
        transform: none;
      }

      .loading-spinner {
        width: 16px;
        height: 16px;
        animation: spin 1s linear infinite;
      }

      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }

      @keyframes slideIn {
        from { 
          opacity: 0;
          transform: translateY(-20px) scale(0.95);
        }
        to { 
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }

      @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }

      @media (max-width: 480px) {
        .toyota-swal-modal {
          margin: 16px;
          width: calc(100% - 32px);
        }
        
        .toyota-swal-footer {
          flex-direction: column;
        }
        
        .toyota-swal-btn {
          width: 100%;
        }
      }
    `;

    document.head.appendChild(swalStyles);
    document.body.appendChild(swalContainer);

    // Add event listeners
    const cancelBtn = document.getElementById("cancelLogout");
    const confirmBtn = document.getElementById("confirmLogout");

    const closeModal = () => {
      swalContainer.style.animation = "fadeOut 0.3s ease";
      setTimeout(() => {
        document.body.removeChild(swalContainer);
        document.head.removeChild(swalStyles);
      }, 300);
    };

    cancelBtn.addEventListener("click", closeModal);

    confirmBtn.addEventListener("click", async () => {
      // Show loading state
      confirmBtn.disabled = true;
      confirmBtn.querySelector(".btn-text").style.display = "none";
      confirmBtn.querySelector(".btn-loading").style.display = "flex";

      // Simulate logout process
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Hapus token dan user dari localStorage
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      // Close modal
      closeModal();

      // Show success message
      setTimeout(() => {
        showLogoutSuccess();
      }, 400);
    });


    // Close on overlay click
    swalContainer
      .querySelector(".toyota-swal-overlay")
      .addEventListener("click", (e) => {
        if (e.target === e.currentTarget) {
          closeModal();
        }
      });

    // Close on Escape key
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        closeModal();
        document.removeEventListener("keydown", handleEscape);
      }
    };
    document.addEventListener("keydown", handleEscape);
  };

  const showLogoutSuccess = () => {
    const successContainer = document.createElement("div");
    successContainer.className = "toyota-success-container";
    successContainer.innerHTML = `
      <div class="toyota-success-overlay">
        <div class="toyota-success-modal">
          <div class="toyota-success-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 12l2 2 4-4"/>
              <circle cx="12" cy="12" r="10"/>
            </svg>
          </div>
          <h2>Logout Berhasil!</h2>
          <p>Anda akan diarahkan ke halaman utama...</p>
          <div class="toyota-progress-bar">
            <div class="toyota-progress-fill"></div>
          </div>
        </div>
      </div>
    `;

    const successStyles = document.createElement("style");
    successStyles.textContent = `
      .toyota-success-container {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 10000;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", sans-serif;
      }

      .toyota-success-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        backdrop-filter: blur(4px);
        display: flex;
        align-items: center;
        justify-content: center;
        animation: fadeIn 0.3s ease;
      }

      .toyota-success-modal {
        background: white;
        border-radius: 16px;
        box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
        max-width: 350px;
        width: 90%;
        padding: 32px 24px;
        text-align: center;
        animation: slideIn 0.3s ease;
      }

      .toyota-success-icon {
        width: 64px;
        height: 64px;
        margin: 0 auto 20px;
        background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        animation: checkmark 0.6s ease 0.3s both;
      }

      .toyota-success-icon svg {
        width: 28px;
        height: 28px;
      }

      .toyota-success-modal h2 {
        margin: 0 0 12px 0;
        font-size: 20px;
        font-weight: 600;
        color: #1f2937;
      }

      .toyota-success-modal p {
        margin: 0 0 24px 0;
        color: #6b7280;
        font-size: 14px;
      }

      .toyota-progress-bar {
        width: 100%;
        height: 4px;
        background: #f3f4f6;
        border-radius: 2px;
        overflow: hidden;
      }

      .toyota-progress-fill {
        height: 100%;
        background: linear-gradient(90deg, #dc2626, #b91c1c);
        border-radius: 2px;
        animation: progress 2s ease-in-out;
      }

      @keyframes checkmark {
        0% {
          transform: scale(0);
          opacity: 0;
        }
        50% {
          transform: scale(1.2);
        }
        100% {
          transform: scale(1);
          opacity: 1;
        }
      }

      @keyframes progress {
        from { width: 0%; }
        to { width: 100%; }
      }
    `;

    document.head.appendChild(successStyles);
    document.body.appendChild(successContainer);

    // Redirect after 2 seconds
    setTimeout(() => {
      window.location.href = "/";
    }, 2000);
  };

  const handleMenuClick = (menuId, menuLabel) => {
    if (onMenuChange) {
      onMenuChange(menuId, menuLabel);
    }

    // Navigasi berdasarkan menuId
    switch (menuId) {
      case "dashboard":
        navigate("/dashboard");
        break;
      case "tambah-antrian":
        navigate("/tambah-antrian");
        break;
      case "edit-status":
        navigate("/edit-antrian");
        break;
      case "display-antrian":
        navigate("/display");
        break;
      case "cari-antrian":
        navigate("/antrianPages");
        break;
      default:
        break;
    }

    setIsMobileMenuOpen(false);
  };
  

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  const handleUserMenuClick = (itemId) => {
    if (itemId === "logout") {
      showLogoutConfirmation();
    }
    setIsUserMenuOpen(false);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Handle click outside to close user menu
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
    };

    if (isUserMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isUserMenuOpen]);

  // Handle body scroll lock when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.classList.add("menu-open");
    } else {
      document.body.classList.remove("menu-open");
    }

    return () => {
      document.body.classList.remove("menu-open");
    };
  }, [isMobileMenuOpen]);

  // Close menu on window resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768 && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isMobileMenuOpen]);

  // Keyboard shortcuts - only logout
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.metaKey || event.ctrlKey) {
        if (event.key === "q") {
          event.preventDefault();
          handleUserMenuClick("logout");
        }
      }

      // Escape key to close menus
      if (event.key === "Escape") {
        setIsUserMenuOpen(false);
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      {/* Mobile Overlay */}
      <div
        className={`mobile-overlay ${isMobileMenuOpen ? "active" : ""}`}
        onClick={closeMobileMenu}
      />

      <header className="admin-navbar">
        <div className="navbar-container">
          {/* Logo Section */}
          <div className="logo-section">
            <div className="toyota-logo">
              <img
                src="https://logos-world.net/wp-content/uploads/2020/04/Toyota-Logo.png"
                alt="Toyota Logo"
                className="toyota-logo-img"
              />
            </div>
            <div className="header-text">
              <h1 className="service-title">TOYOTA SERVICE CENTER</h1>
              <p className="service-subtitle">Sistem Antrian Digital</p>
            </div>
          </div>

          {/* Right Section */}
          <div style={{ display: "flex", alignItems: "center" }}>
            {/* Navigation Menu */}
            <nav
              className={`main-navigation ${isMobileMenuOpen ? "active" : ""}`}
            >
            {menuItems.map((item) => {
              const pathMatch = location.pathname.startsWith(item.path);
              return (
                <button
                  key={item.id}
                  className={`nav-menu-item ${pathMatch ? "active" : ""}`}
                  onClick={() => handleMenuClick(item.id, item.label)}
                >
                  {item.label}
                </button>
              );
            })}
            </nav>

            {/* User Menu */}
            <div className="user-menu" ref={userMenuRef}>
              <button
                className={`user-menu-trigger ${
                  isUserMenuOpen ? "active" : ""
                }`}
                onClick={toggleUserMenu}
                aria-label="User menu"
                aria-expanded={isUserMenuOpen}
              >
                <svg
                  className="gear-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 1v6m0 6v6m11-7h-6m-6 0H1m17-4a4 4 0 0 1-8 0 4 4 0 0 1 8 0zM7 21a4 4 0 0 1-8 0 4 4 0 0 1 8 0z" />
                </svg>
              </button>

              {/* User Dropdown */}
              <div
                className={`user-dropdown ${isUserMenuOpen ? "active" : ""}`}
              >
                {/* Menu Items */}
                <div className="dropdown-menu-items">
                  {userMenuItems.map((item) => (
                    <button
                      key={item.id}
                      className="dropdown-menu-item"
                      onClick={() => handleUserMenuClick(item.id)}
                    >
                      <span className="dropdown-menu-item-icon">
                        {item.icon}
                      </span>
                      <span className="dropdown-menu-item-text">
                        {item.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Hamburger Menu Button */}
            <button
              className={`hamburger-menu ${isMobileMenuOpen ? "active" : ""}`}
              onClick={toggleMobileMenu}
              aria-label="Toggle mobile menu"
              aria-expanded={isMobileMenuOpen}
            >
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
};

export default AdminNavbar;
