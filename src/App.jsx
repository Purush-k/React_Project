import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import IncidentPage from "./IncidentPage";

const App = () => {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  return (
    <Router>
      <div
        style={{
          minHeight: "100vh",
          transition: "all 0.3s ease",
          backgroundColor: darkMode ? "#1c1c2a" : "#f0f2f5",
          color: darkMode ? "#f5f5f5" : "#1a1a1a",
        }}
      >
        {/* Navbar */}
        <nav
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "15px 30px",
            backgroundColor: darkMode ? "#2b2b3c" : "#ffffff",
            boxShadow: darkMode
              ? "0 2px 10px rgba(0,0,0,0.7)"
              : "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <div>
            <Link to="/" style={{ marginRight: "20px", textDecoration: "none", color: darkMode ? "#f5f5f5" : "#1a1a1a" }}>
              🏠 Home
            </Link>
            <Link to="/incidents" style={{ textDecoration: "none", color: darkMode ? "#f5f5f5" : "#1a1a1a" }}>
              📋 Incidents
            </Link>
          </div>
          <button
            onClick={toggleDarkMode}
            style={{
              padding: "6px 12px",
              borderRadius: "6px",
              cursor: "pointer",
              border: "none",
              backgroundColor: darkMode ? "#7986cb" : "#5c6bc0",
              color: "#fff",
              fontWeight: "bold",
              transition: "0.3s",
            }}
          >
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home darkMode={darkMode} />} />
          <Route path="/incidents" element={<IncidentPage darkMode={darkMode} />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
