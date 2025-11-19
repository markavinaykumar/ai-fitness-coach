import React from 'react';
// This would typically involve an API call to a service like DALL-E or Stable Diffusion.

const styles = {
    button: {
        background: '#9b59b6',
        color: '#fff',
        border: 'none',
        padding: '12px 20px',
        borderRadius: '10px',
        cursor: 'pointer',
        fontWeight: 'bold',
        boxShadow: '0 4px 10px rgba(155, 89, 182, 0.4)',
    }
};

function ImageGenerator({ planTitle }) {
    const handleGenerateImage = () => {
        // In a real app, you'd send a prompt to an Image Generation API
        const prompt = `Motivational gym background with the text: "${planTitle}".`;
        alert(`Generating AI Image with prompt: "${prompt}"... (Simulated)`);
        console.log("Image Prompt:", prompt);
    };

    return (
        <button onClick={handleGenerateImage} style={styles.button}>
            🖼️ Generate Image
        </button>
    );
}

export default ImageGenerator;