import React, { useState } from "react";

// HealthFrom is a React functional component that renders a health advisor form.
const HealthFrom = () => {
  // State hooks for each form field and API status.
  const [age, setAge] = useState("");
  const [symptom, setSymptom] = useState("");
  const [gender, setGender] = useState("Male");
  const [additionalInfo, setAdditionalInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState(null);
  const [error, setError] = useState(null);

  // clearForm resets all form fields and any results.
  const clearForm = () => {
    setAge("");
    setSymptom("");
    setGender("Male");
    setAdditionalInfo("");
    setSuggestion(null);
    setError(null);
  };

  // handleSubmit validates the form and sends a POST request to the backend API.
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuggestion(null);

    // Validate age and symptom are provided.
    if (!age || !symptom) {
      setError("Please enter both age and symptom.");
      return;
    }

    // Prepare payload with form data.
    const payload = {
      age,
      symptom,
      gender,
      additionalInfo,
    };

    setLoading(true);
    try {
      // POST request to the backend API.
      const response = await fetch("http://localhost:8080/api/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("API call failed");
      }

      const data = await response.json();
      setSuggestion(data.suggestion || "No suggestion returned.");
    } catch {
      setError("Failed to retrieve suggestion. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Inline styles for a responsive and attractive UI.
  const containerStyle = {
    padding: "20px",
  };

  const formStyle = {
    maxWidth: "500px",
    margin: "20px auto",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    backgroundColor: "#fff",
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
    borderRadius: "4px",
    border: "1px solid #ccc",
    boxSizing: "border-box",
  };

  const buttonStyle = {
    padding: "10px 20px",
    margin: "10px 10px 0 0",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  };

  const submitButtonStyle = {
    ...buttonStyle,
    backgroundColor: "#28a745",
    color: "#fff",
  };

  const clearButtonStyle = {
    ...buttonStyle,
    backgroundColor: "#dc3545",
    color: "#fff",
  };

  const cardStyle = {
    marginTop: "20px",
    padding: "15px",
    borderRadius: "8px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    backgroundColor: "#f8f9fa",
  };

  return (
    <div style={containerStyle}>
      <form onSubmit={handleSubmit} style={formStyle}>
        <h2>Health Advisor Form</h2>
        {/* Age Input */}
        <label>
          Age:
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            style={inputStyle}
            placeholder="Enter your age"
          />
        </label>
        {/* Symptom Input */}
        <label>
          Symptom:
          <input
            type="text"
            value={symptom}
            onChange={(e) => setSymptom(e.target.value)}
            style={inputStyle}
            placeholder="Describe your symptom"
          />
        </label>
        {/* Gender Dropdown */}
        <label>
          Gender:
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            style={inputStyle}
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </label>
        {/* Additional Information Text Area */}
        <label>
          Additional Information (Optional):
          <textarea
            value={additionalInfo}
            onChange={(e) => setAdditionalInfo(e.target.value)}
            style={{ ...inputStyle, height: "100px" }}
            placeholder="Any exceptional problems..."
          ></textarea>
        </label>
        {/* Submit and Clear Buttons */}
        <div>
          <button type="submit" style={submitButtonStyle}>
            {loading ? "Loading..." : "Submit"}
          </button>
          <button type="button" onClick={clearForm} style={clearButtonStyle}>
            Clear
          </button>
        </div>
        {/* Error Message */}
        {error && (
          <div style={{ color: "red", marginTop: "10px" }}>{error}</div>
        )}
      </form>
      {/* Suggestion Display Card */}
      {suggestion && (
        <div style={cardStyle}>
          <h3>Suggestion:</h3>
          <p>{suggestion}</p>
        </div>
      )}
    </div>
  );
};

export default HealthFrom;
