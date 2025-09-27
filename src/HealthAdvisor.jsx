import React, { useState } from "react";
import "./HealthAdvisor.css";

function HealthAdvisor() {
  // States for each form field and API status.
  const [age, setAge] = useState("");
  const [symptom, setSymptom] = useState("");
  const [gender, setGender] = useState("Male");
  const [additionalInfo, setAdditionalInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState("");
  const [error, setError] = useState("");

  // clearForm resets all fields and any previous results.
  const clearForm = () => {
    setAge("");
    setSymptom("");
    setGender("Male");
    setAdditionalInfo("");
    setSuggestion("");
    setError("");
  };

  // handleSubmit validates input and sends a POST request to the backend.
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuggestion("");

    // Validate that age and symptom are provided.
    if (!age || !symptom) {
      setError("Please enter both age and symptom.");
      return;
    }

    const payload = {
      age,
      symptom,
      gender,
      additionalInfo,
    };

    setLoading(true);
    try {
      const response = await fetch("http://localhost:8080/api/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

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

  // copySuggestion copies the suggestion text to the clipboard.
  const copySuggestion = () => {
    if (suggestion) {
      navigator.clipboard.writeText(suggestion);
    }
  };

  return (
    <div className="advisor-container">
      <div className="advisor-form">
        <h2>Health Advisor Form</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <label>
              Age:
              <input
                type="number"
                placeholder="Enter your age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
            </label>
          </div>
          <div>
            <label>
              Symptom:
              <input
                type="text"
                placeholder="Describe your symptom"
                value={symptom}
                onChange={(e) => setSymptom(e.target.value)}
              />
            </label>
          </div>
          <div>
            <label>
              Gender:
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </label>
          </div>
          <div>
            <label>
              Additional Information (Optional):
              <textarea
                placeholder="Any additional info..."
                value={additionalInfo}
                onChange={(e) => setAdditionalInfo(e.target.value)}
              ></textarea>
            </label>
          </div>
          <div className="advisor-buttons">
            <button type="submit">{loading ? "Loading..." : "Submit"}</button>
            <button type="button" onClick={clearForm}>
              Clear
            </button>
          </div>
        </form>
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
