import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/landingPage";
import Login from "./pages/login";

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
      </Routes>
    </Router>
  );
}

export default App;
