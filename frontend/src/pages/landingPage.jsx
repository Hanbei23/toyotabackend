import React, { useState } from "react";
import heroToyota from "../assets/img/heroToyota.png";
import toyotaService from "../assets/img/toyotaService.png";
import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";
import Login from "../components/login.jsx";
import "../assets/css/landingPage.css";
import {
  Users,
  CheckCircle,
  Shield,
  Clock,
  Car,
  Calendar,
  Phone,
  MapPin,
  Globe,
  LogIn,
} from "lucide-react";

const LandingPage = () => {
  const [showlogin, setShowlogin] = useState(false);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleSignInClick = () => {
    setShowlogin(true);
  };

  const handleCloseModal = () => {
    setShowlogin(false);
  };

  return (
    <div className="landing-page">
      <Navbar scrollToSection={scrollToSection} />

      {/* Hero Section dengan Sign In Button */}
      <section
        className="hero-section"
        style={{
          backgroundImage: `url(${heroToyota})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "100vh",
          width: "100%",
          position: "relative",
        }}
      >
        {/* Sign In Button di pojok kanan atas */}
        <button 
          className="signin-button"
          onClick={handleSignInClick}
        >
          <LogIn size={18} />
          Sign In
        </button>
      </section>

      {/* Layanan Section */}
      <section id="layanan" className="section-gray">
        <div className="container-fluid text-center">
          <h2>Pengalaman Layanan Premium</h2>
          <p>
            Dari pemeriksaan hingga layanan berkala, teknisi bersertifikat kami
            memberikan keandalan dan kualitas layanan terbaik Toyota.
          </p>
          <div className="card-grid">
            {[
              {
                icon: <Users size={40} className="icon-red" />,
                title: "Layanan Ekspres",
                desc: "Layanan cepat dan efisien untuk berbagai kebutuhan servis kendaraan Anda.",
              },
              {
                icon: <CheckCircle size={40} className="icon-blue" />,
                title: "Perawatan Tersertifikasi",
                desc: "Dikerjakan oleh teknisi profesional bersertifikat Toyota.",
              },
              {
                icon: <Shield size={40} className="icon-green" />,
                title: "Perbaikan Garansi",
                desc: "Perbaikan dengan jaminan kualitas dan penggunaan suku cadang asli.",
              },
            ].map((item, index) => (
              <div className="card" key={index}>
                {item.icon}
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Keunggulan Section */}
      <section id="keunggulan">
        <div className="container-fluid">
          <h2 className="text-center">Keunggulan Service Tunas Toyota</h2>
          <p className="text-center">
            Dapatkan layanan dengan standar internasional dari teknisi terbaik
            kami.
          </p>
          <div className="keunggulan-grid">
            <div className="image-container">
              <img src={toyotaService} alt="Toyota Service" />
            </div>
            <div className="keunggulan-list">
              {[
                {
                  icon: <Shield className="icon-green" />,
                  title: "Teknisi Bersertifikat Toyota",
                  text: "Bekerja sesuai SOP global dan memiliki pengalaman luas.",
                },
                {
                  icon: <Clock className="icon-blue" />,
                  title: "Teknologi Real-Time",
                  text: "Proses servis cepat & transparan dengan dukungan teknologi canggih.",
                },
                {
                  icon: <Car className="icon-red" />,
                  title: "Peralatan Diagnostik Canggih",
                  text: "Mendeteksi masalah kendaraan secara akurat & efisien.",
                },
              ].map((item, i) => (
                <div className="keunggulan-item" key={i}>
                  {item.icon}
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container-fluid">
          <h2>Siap Merasakan Keunggulan Layanan?</h2>
          <p>
            Booking dengan cepat dan mudah melalui sistem online kami atau
            kunjungi langsung dealer terdekat Anda.
          </p>
          <div className="cta-buttons">
            <button className="cta-button">
              <Calendar size={18} className="inline-icon" /> Booking Sekarang
            </button>
            <button className="cta-button secondary">Hubungi Kami</button>
          </div>
          <div className="cta-info-grid">
            {[
              {
                icon: <Globe size={28} />,
                text: "Booking Online 24/7",
              },
              {
                icon: <Phone size={28} />,
                text: "Call Center: 0800-1-TOYOTA",
              },
              {
                icon: <MapPin size={28} />,
                text: "Dealer di 500+ Lokasi",
              },
            ].map((item, idx) => (
              <div className="cta-info" key={idx}>
                {item.icon}
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />

      {/* Login Modal */}
      {showlogin && (
        <Login onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default LandingPage;