import React from "react";
import "../assets/css/landingPage.css";
import Navbar from "../components/navbar";
// import Footer from "../components/footer"; // comment sementara
import { Users } from "lucide-react";

// Footer sementara untuk test
const TempFooter = () => {
  return (
    <footer style={{ padding: '20px', backgroundColor: '#f0f0f0' }}>
      <p>Temporary Footer - Testing</p>
    </footer>
  );
};

const LandingPage = () => {
  const scrollToSection = (id) => {
    console.log("Scroll to:", id);
  };

  return (
    <div>
      <Navbar scrollToSection={scrollToSection} />
      <div style={{ padding: '20px' }}>
        <h1>Landing Page Test - With Temp Footer</h1>
        <Users size={40} />
      </div>
      <TempFooter />
    </div>
  );
};

export default LandingPage;