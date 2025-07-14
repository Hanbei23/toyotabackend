import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/landingPage";
import Login from "./pages/login";
import TambahAntrian from "./pages/tambahAntrian";
import EditAntrian from "./pages/editStatusAntrian";
import Dashboard from "./pages/dashboard";
import AntrianPages from "./pages/antrianPages";
import Display from "./pages/display"; // <-- Tambahkan ini
import DisplayUser from "./pages/displayuser";
import { QueueProvider } from "./context/QueueContext";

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
          <Route path="/antrianPages" element={<AntrianPages />} />
          <Route path="/display" element={<Display />} /> {/* Tambahkan ini */}
          <Route path="/displayuser" element={<DisplayUser />} />
        </Routes>
      </Router>
    </QueueProvider>
  );
}

export default App;
