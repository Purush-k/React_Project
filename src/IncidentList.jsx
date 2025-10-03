import React, { useState } from "react";
import Incident from "./Incident";

function IncidentList({ incidents, onView, onModify, onDelete, onAddIncident, darkMode }) {
  const [form, setForm] = useState({
    id: "",
    priority: "low",
    severity: "1",
    status: "Open",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.id) return;
    onAddIncident(form);
    setForm({ id: "", priority: "low", severity: "1", status: "Open" });
  };

  return (
    <div
      style={{
        minHeight: "80vh",
        padding: "30px",
        backgroundColor: darkMode ? "#1e1e2f" : "#f4f7fa",
        color: darkMode ? "#f5f5f5" : "#1a1a1a",
      }}
    >
      {/* Create Incident Form */}
      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto 40px",
          padding: "25px",
          borderRadius: "16px",
          backgroundColor: darkMode ? "#2b2b3c" : "#fff",
          boxShadow: darkMode
            ? "0 10px 25px rgba(0,0,0,0.7)"
            : "0 10px 25px rgba(0,0,0,0.1)",
          transition: "all 0.3s ease",
        }}
      >
        <h2>Create New Incident</h2>
        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "15px",
            marginTop: "20px",
          }}
        >
          <input
            type="text"
            name="id"
            placeholder="INC-111111"
            value={form.id}
            onChange={handleChange}
            style={{
              flex: "1 1 200px",
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              backgroundColor: darkMode ? "#2b2b3c" : "#fff",
              color: darkMode ? "#f5f5f5" : "#1a1a1a",
            }}
          />
          <select
            name="priority"
            value={form.priority}
            onChange={handleChange}
            style={{
              flex: "1 1 150px",
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              backgroundColor: darkMode ? "#2b2b3c" : "#fff",
              color: darkMode ? "#f5f5f5" : "#1a1a1a",
            }}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
          <input
            type="text"
            name="severity"
            value={form.severity}
            onChange={handleChange}
            placeholder="Severity"
            style={{
              flex: "1 1 100px",
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              backgroundColor: darkMode ? "#2b2b3c" : "#fff",
              color: darkMode ? "#f5f5f5" : "#1a1a1a",
            }}
          />
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            style={{
              flex: "1 1 150px",
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              backgroundColor: darkMode ? "#2b2b3c" : "#fff",
              color: darkMode ? "#f5f5f5" : "#1a1a1a",
            }}
          >
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Closed">Closed</option>
          </select>
          <button
            type="submit"
            style={{
              flex: "1 1 100px",
              padding: "10px",
              borderRadius: "8px",
              border: "none",
              backgroundColor: darkMode ? "#7986cb" : "#5c6bc0",
              color: "#fff",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "0.3s",
            }}
          >
            Add
          </button>
        </form>
      </div>

      {/* Incident List */}
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        {incidents.length === 0 ? (
          <p>No incidents yet.</p>
        ) : (
          incidents.map((incident) => (
            <Incident
              key={incident.id}
              data={incident}
              onView={onView}
              onModify={onModify}
              onDelete={onDelete}
              darkMode={darkMode}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default IncidentList;
