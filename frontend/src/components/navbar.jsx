import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import "../assets/css/navbar.css";

const Navbar = ({ scrollToSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? "scrolled" : ""}`}>
      <div className="navbar-container">
        <img
          src="https://logos-world.net/wp-content/uploads/2020/04/Toyota-Logo.png"
          alt="Toyota Logo"
          className="logo"
        />

        <div className="nav-links">
          <button onClick={() => scrollToSection("layanan")}>Layanan</button>
          <button onClick={() => scrollToSection("keunggulan")}>
            Keunggulan
          </button>
          <button onClick={() => scrollToSection("kontak")}>Kontak</button>
        </div>

        <div
          className="mobile-menu-icon"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </div>
      </div>
      {isMobileMenuOpen && (
  <div className="mobile-menu">
    <button onClick={() => { scrollToSection("layanan"); setIsMobileMenuOpen(false); }}>Layanan</button>
    <button onClick={() => { scrollToSection("keunggulan"); setIsMobileMenuOpen(false); }}>Keunggulan</button>
    <button onClick={() => { scrollToSection("kontak"); setIsMobileMenuOpen(false); }}>Kontak</button>
  </div>
)}
    </nav>
  );
};



export default Navbar;
