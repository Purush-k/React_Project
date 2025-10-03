import React from "react";
import Button from "@mui/material/Button";

function Incident({ data, onView, onModify, onDelete, darkMode }) {
  const cardStyle = {
    borderRadius: "12px",
    padding: "20px",
    margin: "20px 0",
    backgroundColor: darkMode ? "#2b2b2b" : "#ffffff",
    color: darkMode ? "#f0f0f0" : "#1a1a1a",
    boxShadow: darkMode
      ? "0 4px 12px rgba(0,0,0,0.7)"
      : "0 4px 12px rgba(0,0,0,0.1)",
    transition: "all 0.3s ease",
  };

  const buttonStyle = { marginRight: "10px" };

  return (
    <div style={cardStyle}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3 style={{ margin: 0 }}>Incident #{data.id}</h3>
        <span
          style={{
            padding: "4px 12px",
            borderRadius: "20px",
            fontSize: "12px",
            fontWeight: "bold",
            backgroundColor:
              data.status === "Open"
                ? "#ff9800"
                : data.status === "Closed"
                ? "#4caf50"
                : "#9e9e9e",
            color: "#fff",
          }}
        >
          {data.status}
        </span>
      </div>

      <div style={{ marginTop: "15px", lineHeight: "1.6" }}>
        <p><strong>Priority:</strong> {data.priority}</p>
        <p><strong>Severity:</strong> {data.severity}</p>
        <p><strong>Reported:</strong> {data.reportedAt || "N/A"}</p>
        <p><strong>Assigned To:</strong> {data.assignedTo || "Unassigned"}</p>
      </div>

      <div style={{ marginTop: "15px" }}>
        <button style={buttonStyle} onClick={() => onView(data)}>View</button>
        <button style={buttonStyle} onClick={() => onModify(data)}>Modify</button>
        <Button
          variant="contained"
          color="error"
          onClick={() => onDelete(data.id)}
        >
          Delete
        </Button>
      </div>
    </div>
  );
}

export default Incident;
