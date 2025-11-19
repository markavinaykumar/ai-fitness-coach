// --- src/ResultsDashboard.js ---
import React, { useRef } from 'react'; // Import useRef
import ExportPDF from './ExportPDF';
import VoicePlayer from './VoicePlayer';
import ImageGenerator from './ImageGenerator';

const styles = {
    // Conditional styling function based on dark mode
    dashboard: (isDark) => ({
        // Conditional background color
        background: isDark ? "#2c3e50" : "#ffffff", 
        // Conditional text color
        color: isDark ? "#ecf0f1" : "#2c3e50", 
        padding: "2.5rem",
        borderRadius: "20px",
        maxWidth: "800px",
        margin: "2rem auto",
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1), 0 5px 15px rgba(0, 0, 0, 0.05)",
        transition: 'all 0.5s ease',
        fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    }),
    title: {
        color: "#3498db", // Keep the blue accent color
        borderBottom: "2px solid #00c7e5",
        paddingBottom: "10px",
        marginBottom: "1.5rem",
    },
    // Conditional border style for sections
    section: (isDark) => ({ 
        marginBottom: "2rem",
        padding: "1rem",
        border: `1px dashed ${isDark ? '#5a7791' : '#e0e0e0'}`, // Lighter border in dark mode
        borderRadius: "10px",
    }),
    buttonGroup: {
        display: 'flex',
        gap: '15px',
        marginTop: '25px',
        justifyContent: 'center',
    }
};

// Update component signature to accept isDarkTheme
function ResultsDashboard({ planData, userData, isDarkTheme }) { 
    // 1. Create a reference for the dashboard content
    const dashboardRef = useRef(null); 

    if (!planData) {
        return (
            <div style={styles.dashboard(isDarkTheme)}>
                <h3 style={{textAlign: 'center', color: isDarkTheme ? '#e74c3c' : '#e74c3c'}}>
                    Please submit your details to generate a plan.
                </h3>
            </div>
        );
    }

    const { bmi, planTitle, diet, workout } = planData;
    const fullPlanText = `Your plan is ${planTitle}. Diet: ${diet}. Workout: ${workout}.`;

    return (
        // 2. Attach the ref to the main element you want to print
        <div style={styles.dashboard(isDarkTheme)} ref={dashboardRef}> 
            <h2 style={styles.title}>✅ Plan Generated for {userData.name}</h2>
            
            <div style={styles.section(isDarkTheme)}>
                <h3>Summary & Vitals</h3>
                <p><strong>BMI:</strong> {bmi} (Based on your input)</p>
                <p><strong>Goal:</strong> {userData.goal}</p>
                <p><strong>Personalized Title:</strong> {planTitle}</p>
            </div>

            <div style={styles.section(isDarkTheme)}>
                <h3>🍽️ Diet Plan</h3>
                <p>{diet}</p>
            </div>
            
            <div style={styles.section(isDarkTheme)}>
                <h3>💪 Workout Plan</h3>
                <p>{workout}</p>
            </div>

            <div style={styles.buttonGroup}>
                {/* 3. Pass the ref down to the ExportPDF component */}
                <ExportPDF userData={userData} contentRef={dashboardRef} /> 
                <VoicePlayer text={fullPlanText} />
                <ImageGenerator planTitle={planTitle} />
            </div>
            
        </div>
    );
}

export default ResultsDashboard;