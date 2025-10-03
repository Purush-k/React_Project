import React, { useEffect, useState } from "react";
import axios from "axios";

const Home = ({ darkMode }) => {
  const [joke, setJoke] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchJoke = async () => {
    setLoading(true);
    try {
      const response = await axios.get("https://api.chucknorris.io/jokes/random");
      setJoke(response.data.value);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <div
      style={{
        minHeight: "80vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: darkMode
          ? "linear-gradient(135deg, #1e1e2f, #2b2b3c)"
          : "linear-gradient(135deg, #e0f7fa, #b2ebf2)",
        color: darkMode ? "#f5f5f5" : "#1a1a1a",
        padding: "40px 20px",
        transition: "all 0.3s ease",
      }}
    >
      <h1 style={{ fontSize: "2.8rem", marginBottom: "10px" }}>
        Welcome, Purushottam Khatri!
      </h1>
      <p style={{ fontSize: "1.2rem", marginBottom: "40px" }}>
        Manage incidents efficiently with add, view, modify, and delete options.
      </p>

      <div
        style={{
          maxWidth: "600px",
          width: "100%",
          padding: "30px",
          borderRadius: "16px",
          backgroundColor: darkMode ? "#2b2b3c" : "#ffffff",
          boxShadow: darkMode
            ? "0 10px 25px rgba(0,0,0,0.7)"
            : "0 10px 25px rgba(0,0,0,0.1)",
          textAlign: "center",
          transition: "all 0.3s ease",
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>Random Joke</h2>
        {loading ? (
          <p>Loading joke...</p>
        ) : (
          <p
            style={{
              fontStyle: "italic",
              color: darkMode ? "#81c784" : "#66bb6a",
              fontSize: "1.2rem",
            }}
          >
            {joke}
          </p>
        )}
        <button
          onClick={fetchJoke}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            backgroundColor: darkMode ? "#7986cb" : "#5c6bc0",
            color: "#fff",
            fontWeight: "bold",
            transition: "0.3s",
          }}
        >
          Fetch New Joke
        </button>
      </div>
    </div>
  );
};

export default Home;
