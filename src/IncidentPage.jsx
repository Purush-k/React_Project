import React, { useReducer } from "react";
import IncidentList from "./IncidentList";

// Reducer
const incidentReducer = (state, action) => {
  switch (action.type) {
    case "ADD_INCIDENT":
      return [...state, action.payload];
    case "DELETE_INCIDENT":
      return state.filter((incident) => incident.id !== action.payload);
    case "UPDATE_INCIDENT":
      return state.map((incident) =>
        incident.id === action.payload.id ? action.payload : incident
      );
    default:
      return state;
  }
};

// Initial data
const initialIncidents = [
  { id: "INC-1001", priority: "high", severity: "2", status: "Open" },
  { id: "INC-1002", priority: "medium", severity: "1", status: "In Progress" },
];

const IncidentPage = ({ darkMode }) => {
  const [incidents, dispatch] = useReducer(incidentReducer, initialIncidents);

  const addIncident = (incident) => dispatch({ type: "ADD_INCIDENT", payload: incident });
  const deleteIncident = (id) => dispatch({ type: "DELETE_INCIDENT", payload: id });
  const updateIncident = (incident) => dispatch({ type: "UPDATE_INCIDENT", payload: incident });

  return (
    <div
      style={{
        minHeight: "80vh",
        backgroundColor: darkMode ? "#1c1c2a" : "#f0f2f5",
        color: darkMode ? "#f5f5f5" : "#1a1a1a",
      }}
    >
      <h1 style={{ textAlign: "center", paddingTop: "20px" }}>Incident Management</h1>
      <IncidentList
        incidents={incidents}
        onAddIncident={addIncident}
        onDelete={deleteIncident}
        onUpdate={updateIncident}
        onView={(incident) => alert(JSON.stringify(incident, null, 2))}
        onModify={(incident) => updateIncident({ ...incident, status: "In Progress" })}
        darkMode={darkMode}
      />
    </div>
  );
};

export default IncidentPage;
