import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const exportToPDF = async (elementId, filename = 'timetable.pdf') => {
  try {
    const element = document.getElementById(elementId);
    if (!element) {
      throw new Error('Element not found');
    }

    // Create canvas from the element
    const canvas = await html2canvas(element, {
      scale: 2, // Higher resolution
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
    });

    const imgData = canvas.toDataURL('image/png');

    // Create PDF
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4',
    });

    const imgWidth = 297; // A4 width in mm
    const pageHeight = 210; // A4 height in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;

    let position = 0;

    // Add first page
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    // Add additional pages if needed
    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    // Save the PDF
    pdf.save(filename);
    return true;
  } catch (error) {
    console.error('Error exporting to PDF:', error);
    throw error;
  }
};

export const exportTimetableToPDF = async (timetableData, filename = 'timetable.pdf') => {
  try {
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4',
    });

    // Add title
    pdf.setFontSize(20);
    pdf.text('Timetable Schedule', 20, 20);

    // Add timestamp
    pdf.setFontSize(10);
    pdf.text(`Generated on: ${new Date().toLocaleString()}`, 20, 30);

    let yPosition = 50;

    // Group by day
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const dayData = {};

    // Initialize day data
    days.forEach(day => {
      dayData[day] = timetableData.filter(entry => entry.day === day.toLowerCase());
    });

    days.forEach(day => {
      if (dayData[day].length > 0) {
        // Check if we need a new page
        if (yPosition > 180) {
          pdf.addPage();
          yPosition = 20;
        }

        pdf.setFontSize(14);
        pdf.text(day, 20, yPosition);
        yPosition += 10;

        pdf.setFontSize(10);
        dayData[day].forEach(entry => {
          if (yPosition > 180) {
            pdf.addPage();
            yPosition = 20;
          }

          const entryText = `${entry.startTime} - ${entry.endTime}: ${entry.subjectId?.name || 'N/A'} (${entry.facultyId?.name || 'N/A'}) - ${entry.branchId?.name || 'N/A'}`;
          pdf.text(entryText, 30, yPosition);
          yPosition += 8;
        });

        yPosition += 10; // Extra space between days
      }
    });

    pdf.save(filename);
    return true;
  } catch (error) {
    console.error('Error exporting timetable to PDF:', error);
    throw error;
  }
};
