import React, { useState } from "react";
import "./HealthAdvisor.css"; // Make sure this file is created and imported

function HealthAdvisor() {
  // State to manage the symptom input, suggestion result, loading state and error messages.
  const [symptom, setSymptom] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Function that handles fetching suggestion from the backend API.
  const fetchSuggestion = async () => {
    // Reset previous error and suggestion before making new request.
    setError("");
    setSuggestion("");

    // Avoid sending empty symptoms
    if (symptom.trim() === "") {
      setError("Please enter your symptoms.");
      return;
    }

    setLoading(true);
    try {
      // POST request to the backend API with symptom data.
      const response = await fetch("http://localhost:8080/api/suggest", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ symptom }),
      });

      // If API response is not OK, set error message.
      if (!response.ok) {
        throw new Error("Failed to fetch suggestion.");
      }

      const data = await response.json();
      setSuggestion(data.suggestion || "No suggestion available.");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Function to clear the input and result.
  const clearData = () => {
    setSymptom("");
    setSuggestion("");
    setError("");
  };

  // Function to copy suggestion to the clipboard.
  const copySuggestion = () => {
    if (suggestion) {
      navigator.clipboard.writeText(suggestion);
    }
  };

  return (
    <div className="advisor-container">
      {/* Container for the form */}
      <div className="advisor-form">
        <h2>Health Advisor</h2>
        <input
          type="text"
          placeholder="Describe your symptoms"
          value={symptom}
          onChange={(e) => setSymptom(e.target.value)}
        />
        <div className="advisor-buttons">
          <button onClick={fetchSuggestion}>Get Suggestion</button>
          <button onClick={clearData}>Clear</button>
        </div>
        {loading && (
          <div className="loading">
            <div className="loader"></div>
            <p>Fetching suggestion...</p>
          </div>
        )}
        {error && <p className="error-message">{error}</p>}
        {suggestion && (
          <div className="suggestion-card">
            <p>{suggestion}</p>
            <button onClick={copySuggestion} className="copy-button">
              Copy
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default HealthAdvisor;
