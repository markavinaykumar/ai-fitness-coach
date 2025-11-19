import React, { useState } from "react";

const styles = {
  container: {
    background: "#ffffff",
    padding: "2.5rem 3rem",
    borderRadius: "20px",
    maxWidth: "450px",
    margin: "3rem auto",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1), 0 5px 15px rgba(0, 0, 0, 0.05)",
    fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  },
  header: {
    marginBottom: "2rem",
    fontWeight: 700,
    fontSize: "2rem",
    textAlign: "left",
    color: "#2c3e50",
    borderBottom: "3px solid #00c7e5",
    paddingBottom: "0.5rem",
  },
  input: {
    margin: "0.75rem 0",
    width: "100%",
    padding: "14px 16px",
    fontSize: "1em",
    borderRadius: "10px",
    border: "2px solid #e0e0e0",
    transition: "border-color 0.3s ease",
    outline: "none",
  },
  inputFocus: {
    borderColor: "#00c7e5",
    boxShadow: "0 0 0 3px rgba(0, 199, 229, 0.15)",
  },
  button: {
    background: "linear-gradient(45deg, #00c7e5 0%, #3498db 100%)",
    color: "#fff",
    border: "none",
    padding: "14px 0",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "1.15em",
    fontWeight: 600,
    width: "100%",
    marginTop: "20px",
    boxShadow: "0 5px 20px rgba(52, 152, 219, 0.4)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },
  formGroup: {
    marginBottom: "1rem",
  },
};

const initialFormData = {
  name: '', age: '', gender: '', height: '', weight: '', goal: '',
};

function UserInputForm({ onGeneratePlan }) {
  const [formData, setFormData] = useState(initialFormData);
  const [focus, setFocus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onGeneratePlan(formData); // Pass data to parent component
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>🏋️ Fitness Planner</h2>
      <form onSubmit={handleSubmit}>
        {/* Name Input */}
        <div style={styles.formGroup}>
          <input
            type="text" name="name" placeholder="Your Full Name" required
            value={formData.name} onChange={handleChange}
            onFocus={() => setFocus("name")} onBlur={() => setFocus(null)}
            style={focus === "name" ? { ...styles.input, ...styles.inputFocus } : styles.input}
          />
        </div>

        {/* Age Input */}
        <div style={styles.formGroup}>
          <input
            type="number" name="age" placeholder="Age (Years)" required
            value={formData.age} onChange={handleChange}
            onFocus={() => setFocus("age")} onBlur={() => setFocus(null)}
            style={focus === "age" ? { ...styles.input, ...styles.inputFocus } : styles.input}
          />
        </div>

        {/* Gender Select */}
        <div style={styles.formGroup}>
          <select name="gender" value={formData.gender} onChange={handleChange} required
            onFocus={() => setFocus("gender")} onBlur={() => setFocus(null)}
            style={focus === "gender" ? { ...styles.input, ...styles.inputFocus } : styles.input}
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
        
        {/* Height Input */}
        <div style={styles.formGroup}>
          <input
            type="number" name="height" placeholder="Height (cm)" required
            value={formData.height} onChange={handleChange}
            onFocus={() => setFocus("height")} onBlur={() => setFocus(null)}
            style={focus === "height" ? { ...styles.input, ...styles.inputFocus } : styles.input}
          />
        </div>
        
        {/* Weight Input */}
        <div style={styles.formGroup}>
          <input
            type="number" name="weight" placeholder="Weight (kg)" required
            value={formData.weight} onChange={handleChange}
            onFocus={() => setFocus("weight")} onBlur={() => setFocus(null)}
            style={focus === "weight" ? { ...styles.input, ...styles.inputFocus } : styles.input}
          />
        </div>
        
        {/* Fitness Goal Select */}
        <div style={styles.formGroup}>
          <select name="goal" value={formData.goal} onChange={handleChange} required
            onFocus={() => setFocus("goal")} onBlur={() => setFocus(null)}
            style={focus === "goal" ? { ...styles.input, ...styles.inputFocus } : styles.input}
          >
            <option value="">Select Fitness Goal</option>
            <option value="Weight Loss">Weight Loss</option>
            <option value="Muscle Gain">Muscle Gain</option>
            <option value="General Fitness">General Fitness</option>
            <option value="Endurance">Endurance</option>
            <option value="Flexibility">Flexibility</option>
          </select>
        </div>

        <button type="submit" style={styles.button}>
          Generate Personalized Plan
        </button>
      </form>
    </div>
  );
}

export default UserInputForm;