import React, { useState } from "react";
import UserInputForm from "./UserInputForm";
import ResultsDashboard from "./ResultsDashboard";
import ThemeToggle from "./ThemeToggle"; // Import the toggle component

const styles = {
  appContainer: (isDark) => ({
    minHeight: "100vh",
    padding: "3rem 1.5rem",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    transition: 'background 0.5s ease',
    // Theme logic for background
    background: isDark 
        ? "linear-gradient(135deg, #1e272e 0%, #34495e 100%)" 
        : "linear-gradient(135deg, #f0f8ff 0%, #d4eaf7 50%, #b2dbfb 100%)",
    color: isDark ? "#ecf0f1" : "#2c3e50",
    fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  }),
  header: (isDark) => ({
    color: isDark ? "#00c7e5" : "#2c3e50",
    textAlign: "center",
    margin: "1rem 0 2rem 0",
    fontWeight: 700,
    fontSize: "2.8rem",
    letterSpacing: "0.05em",
    textShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
  }),
};

// --- Dummy AI Function (Simulates API Call) ---
const generateAIFitnessPlan = (data) => {
    // Calculate BMI
    const heightM = data.height / 100;
    const bmi = (data.weight / (heightM * heightM)).toFixed(1);

    // Placeholder AI logic based on goal
    let planTitle, diet, workout;
    if (data.goal === 'Weight Loss') {
        planTitle = "Metabolic Fat Burner - Week 1";
        diet = "High protein, low carb, focusing on lean meats and vegetables. Drink 3L water daily.";
        workout = "3 days HIIT (30 mins) + 2 days LISS cardio. Focus on compound movements.";
    } else if (data.goal === 'Muscle Gain') {
        planTitle = "Hypertrophy Power Cycle - Phase 1";
        diet = "Caloric surplus with 1.5g protein per kg body weight. Focus on complex carbs post-workout.";
        workout = "4 day split (Upper/Lower/Push/Pull). Heavy lifting with 6-12 rep range.";
    } else {
         planTitle = "Balanced Wellness Routine";
         diet = "Balanced macros with plenty of fruits and whole grains.";
         workout = "3 full-body workouts per week, 2 days active recovery.";
    }

    return {
        bmi: parseFloat(bmi),
        planTitle,
        diet,
        workout,
    };
};
// ------------------------------------------------

function App() {
  const [plan, setPlan] = useState(null);
  const [userData, setUserData] = useState(null);
  const [isDarkTheme, setIsDarkTheme] = useState(false);

  const handleGeneratePlan = (data) => {
    setUserData(data);
    // Simulate AI API call delay
    setTimeout(() => {
        const generatedPlan = generateAIFitnessPlan(data);
        setPlan(generatedPlan);
        alert(`Plan generated: ${generatedPlan.planTitle}`);
    }, 1500);
  };

  return (
    <div style={styles.appContainer(isDarkTheme)}>
        <ThemeToggle isDarkTheme={isDarkTheme} toggleTheme={() => setIsDarkTheme(!isDarkTheme)} />
        
        <h1 style={styles.header(isDarkTheme)}>
            ⚡ AI Fitness Coach ⚡
        </h1>
        
        {/* Render form if plan hasn't been generated */}
        {!plan ? (
            <UserInputForm onGeneratePlan={handleGeneratePlan} />
        ) : (
            // PASS isDarkTheme PROP HERE
            <ResultsDashboard planData={plan} userData={userData} isDarkTheme={isDarkTheme} /> 
        )}
    </div>
  );
}

export default App;