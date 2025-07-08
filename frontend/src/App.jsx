import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/landingPage";
import Login from "./pages/login";
import TambahAntrian from "./pages/tambahAntrian";
import EditAntrian from "./pages/editStatusAntrian";
import Dashboard from "./pages/dashboard";
import CariAntrian from "./pages/antrianPages";
import { QueueProvider } from "./context/QueueContext"; // PASTIKAN path nya

function App() {
  return (
    <QueueProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/landingPage" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/tambah-antrian" element={<TambahAntrian />} />
          <Route path="/edit-antrian" element={<EditAntrian />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/cari-antrian" element={<CariAntrian />} />
        </Routes>
      </Router>
    </QueueProvider>
  );
}

export default App;
