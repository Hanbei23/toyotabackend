import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/landingPage";
import Login from "./pages/login";
import TambahAntrian from "./pages/tambahAntrian"; //  Tambah ini

function App() {
  return (
    <Router>
      <Routes>
        {/* Halaman utama */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/landingPage" element={<LandingPage />} />

        {/* Halaman login */}
        <Route path="/login" element={<Login />} />

        {/*  Halaman tambah antrian */}
        <Route path="/tambah-antrian" element={<TambahAntrian />} />
      </Routes>
    </Router>
  );
}

export default App;
