import React from 'react';
// Uses the browser's built-in Web Speech API (if supported)

const styles = {
    button: {
        background: '#2ecc71',
        color: '#fff',
        border: 'none',
        padding: '12px 20px',
        borderRadius: '10px',
        cursor: 'pointer',
        fontWeight: 'bold',
        boxShadow: '0 4px 10px rgba(46, 204, 113, 0.4)',
    }
};

function VoicePlayer({ text }) {
    const handleSpeak = () => {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'en-US'; 
            window.speechSynthesis.speak(utterance);
        } else {
            alert("Text-to-Speech not supported in your browser.");
        }
    };

    return (
        <button onClick={handleSpeak} style={styles.button}>
            🔊 Read Plan Aloud
        </button>
    );
}

export default VoicePlayer;