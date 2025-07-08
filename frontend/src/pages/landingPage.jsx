import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import heroToyota from "../assets/img/heroToyota.png";
import toyotaService from "../assets/img/toyotaService.png";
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
} from "lucide-react";

const LandingPage = () => {
  const navigate = useNavigate();

  const layananRef = useRef(null);
  const keunggulanRef = useRef(null);
  const kontakRef = useRef(null);

  const scrollToSection = (section) => {
    if (section === "layanan" && layananRef.current) {
      layananRef.current.scrollIntoView({ behavior: "smooth" });
    }
    if (section === "keunggulan" && keunggulanRef.current) {
      keunggulanRef.current.scrollIntoView({ behavior: "smooth" });
    }
    if (section === "kontak" && kontakRef.current) {
      kontakRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="landing-page">
      <Navbar scrollToSection={scrollToSection} />

      {/* Hero Section */}
      <section className="hero-section-fixed">
        <img src={heroToyota} alt="Toyota Hero" className="hero-image" />
        <div className="hero-overlay">
          <button className="signin-btn" onClick={() => navigate("/login")}>
            Sign In
          </button>
        </div>
        <div className="hero-button-container">
          <button className="signin-btn" onClick={() => navigate("/antrianPages")}>
          Cari Antrian
          </button>
        </div>
      </section>

      {/* Layanan */}
      <section ref={layananRef} id="layanan" className="section-gray">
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

      {/* Keunggulan */}
      <section ref={keunggulanRef} id="keunggulan">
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
      <section ref={kontakRef} className="cta-section">
        <div className="container-fluid">
          <h2>Siap Merasakan Keunggulan Layanan?</h2>
          <p>
            Booking dengan cepat dan mudah melalui sistem online kami atau
            kunjungi langsung dealer terdekat Anda.
          </p>
          <div className="cta-buttons">
            <button
              className="cta-button"
              onClick={() => navigate("/tambah-antrian")}
            >
              <Calendar size={18} className="inline-icon" /> Booking Sekarang
            </button>
            <button className="cta-button secondary">Hubungi Kami</button>
          </div>
          <div className="cta-info-grid">
            {[
              { icon: <Globe size={28} />, text: "Booking Online 24/7" },
              { icon: <Phone size={28} />, text: "Call Center: 0800-1-TOYOTA" },
              { icon: <MapPin size={28} />, text: "Dealer di 500+ Lokasi" },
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
    </div>
  );
};

export default LandingPage;
