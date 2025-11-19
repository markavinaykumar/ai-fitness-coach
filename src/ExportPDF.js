// --- src/ExportPDF.js ---
import React from 'react';
import jsPDF from 'jspdf'; // Library for PDF manipulation
import html2canvas from 'html2canvas'; // Library to convert HTML to canvas

const styles = {
    button: {
        background: '#e74c3c',
        color: '#fff',
        border: 'none',
        padding: '12px 20px',
        borderRadius: '10px',
        cursor: 'pointer',
        fontWeight: 'bold',
        boxShadow: '0 4px 10px rgba(231, 76, 60, 0.4)',
    }
};

// The component now needs a prop: 'contentRef' which is a React ref
// pointing to the DOM element you want to turn into a PDF (e.g., the Dashboard).
function ExportPDF({ userData, contentRef }) { 
    
    const handleExport = () => {
        if (!contentRef || !contentRef.current) {
            alert("Error: Content reference not found for PDF export.");
            return;
        }

        const input = contentRef.current;
        const filename = `${userData.name}_FitnessPlan.pdf`;

        // 1. Convert the HTML element to a canvas image
        html2canvas(input, { scale: 2, logging: false })
            .then((canvas) => {
                const imgData = canvas.toDataURL('image/png');
                
                // 2. Initialize jsPDF object (A4 dimensions: [210, 297] mm)
                const pdf = new jsPDF('p', 'mm', 'a4');
                const imgWidth = 210; // A4 width in mm
                const pageHeight = 297; // A4 height in mm
                
                // Calculate height of the image to maintain aspect ratio
                const imgHeight = canvas.height * imgWidth / canvas.width;
                let heightLeft = imgHeight;
                let position = 0;

                // 3. Add image to the PDF
                pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;

                // Handle multi-page documents if the content is long
                while (heightLeft >= 0) {
                    position = heightLeft - imgHeight;
                    pdf.addPage();
                    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
                    heightLeft -= pageHeight;
                }

                // 4. Save the PDF file
                pdf.save(filename);
            })
            .catch(error => {
                console.error("PDF generation failed:", error);
                alert("Failed to generate PDF. Check console for details.");
            });
    };

    return (
        <button onClick={handleExport} style={styles.button}>
            ⬇️ Export as PDF
        </button>
    );
}

export default ExportPDF;