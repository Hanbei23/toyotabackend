import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import "../assets/css/footer.css";

export default function Footer() {
  return (
    <div className="footer">
      <div className="footer-content">
        <div className="footer-grid">
          <div>
            <h4>Layanan</h4>
            <ul>
              <li>Layanan Ekspres</li>
              <li>Perawatan Terjadwal</li>
              <li>Perbaikan Garansi</li>
              <li>Suku Cadang & Aksesoris</li>
            </ul>
          </div>

          <div>
            <h4>Dukungan</h4>
            <ul>
              <li>Status Antrian</li>
              <li>Riwayat Layanan</li>
              <li>Pemesanan Janji Temu</li>
              <li>Dukungan Pelanggan</li>
            </ul>
          </div>

          <div id="kontak">
            <h4>Kontak</h4>
            <ul>
              <li>
                <FontAwesomeIcon
                  icon={faPhone}
                  style={{ marginTop: 4, width: 18 }}
                />
                <span style={{ marginLeft: 8 }}>(021) 5512730 TOYOTA-1</span>
              </li>
              <li>
                <FontAwesomeIcon
                  icon={faInstagram}
                  style={{ marginTop: 4, width: 18 }}
                />
                <a
                  href="https://instagram.com/tunas.toyota.tangerang"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    marginLeft: 8,
                    color: "#fff",
                    textDecoration: "underline",
                  }}
                >
                  tunas.toyota.tangerang
                </a>
              </li>
              <li>
                <FontAwesomeIcon
                  icon={faLocationDot}
                  style={{ marginTop: 4, width: 18 }}
                />
                <span style={{ marginLeft: 8 }}>
                  Jl. Raya Merdeka No.8, RT.001/RW.002,
                  <br />
                  Cimone Jaya, Kec. Karawaci,
                  <br />
                  Kota Tangerang, Banten 15114
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          © 2025 Toyota Service. Hak cipta dilindungi.
        </div>
      </div>
    </div>
  );
}
