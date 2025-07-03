import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/landingPage";
import AntrianPages from "./pages/antrianPages";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/antrianPages" element={<AntrianPages />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
