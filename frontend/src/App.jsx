import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/landingPage";
import Login from "./pages/login";
import TambahAntrian from "./pages/tambahAntrian";
import EditAntrian from "./pages/editStatusAntrian";
import Dashboard from "./pages/dashboard";

function App() {
  return (
    <Router>
      <Routes>
        {/* Halaman utama */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/landingPage" element={<LandingPage />} />

        {/* Halaman login */}
        <Route path="/login" element={<Login />} />

        {/* Halaman tambah antrian */}
        <Route path="/tambah-antrian" element={<TambahAntrian />} />

        {/*  Halaman edit antrian */}
        <Route path="/edit-antrian" element={<EditAntrian />} />
        
        {/*  Halaman edit antrian */}
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
