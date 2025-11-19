import React from 'react';

const styles = {
    toggleContainer: {
        position: 'absolute',
        top: '1.5rem',
        right: '1.5rem',
        zIndex: 10,
    },
    button: (isDark) => ({
        padding: '10px 15px',
        borderRadius: '25px',
        border: `2px solid ${isDark ? '#3498db' : '#3498db'}`,
        background: isDark ? '#2c3e50' : '#ffffff',
        color: isDark ? '#00c7e5' : '#3498db',
        cursor: 'pointer',
        fontWeight: 'bold',
        transition: 'all 0.3s ease',
        boxShadow: isDark ? '0 4px 10px rgba(0, 199, 229, 0.2)' : '0 4px 10px rgba(0, 0, 0, 0.1)',
    })
};

function ThemeToggle({ isDarkTheme, toggleTheme }) {
  return (
    <div style={styles.toggleContainer}>
        <button 
            onClick={toggleTheme} 
            style={styles.button(isDarkTheme)}
        >
            {isDarkTheme ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
    </div>
  );
}

export default ThemeToggle;