import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/landingPage";
import Login from "./pages/login";
import AntrianPages from "./pages/antrianPages"; 

function App() {
  return (
    <Router>
      <Routes>
        {/* Halaman utama */}
        <Route path="/" element={<LandingPage />} />

        {/* Optional: Jika user membuka "/landingPage", tetap arahkan ke LandingPage */}
        <Route path="/landingPage" element={<LandingPage />} />

        {/* Halaman login */}
        <Route path="/login" element={<Login />} />

        {/* Halaman cari antrian */}
        <Route path="/antrianPages" element={<AntrianPages />} />
      </Routes>
    </Router>
  );
}

export default App;
