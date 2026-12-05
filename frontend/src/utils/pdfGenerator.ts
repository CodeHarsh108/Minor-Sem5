import { jsPDF } from 'jspdf';

export interface PatientUser {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  contactNumber?: string;
  gender?: string;
  bloodGroup?: string;
  dateOfBirth?: string;
}

export interface PatientProfile {
  medicalHistory?: string;
  medications?: string;
  allergies?: string;
  emergencyContact?: string;
}

export interface Appointment {
  _id: string;
  patient: PatientUser;
  doctor: string;
  date: string;
  timeSlot: { start: string; end: string };
  description?: string;
  paymentStatus: boolean;
  meetingLink?: string;
}

export const generatePatientReportPDF = (
  apt: Appointment,
  patientDetail?: PatientProfile,
  doctorName?: string
) => {
  const p = apt.patient;
  // Initialize landscape A4 document (width 297mm, height 210mm)
  const doc = new jsPDF({ orientation: 'landscape', format: 'a4' });

  // Color Palette
  const primaryColor = [11, 29, 58]; // Deep Slate Blue
  const accentColor = [96, 165, 250]; // Bright Blue
  const textColorDark = [30, 41, 59]; // Slate 800
  const textColorLight = [148, 163, 184]; // Slate 400
  const backgroundColor = [248, 250, 252]; // Slate 50

  const calculateAge = (dobString?: string) => {
    if (!dobString) return 'N/A';
    const dob = new Date(dobString);
    if (isNaN(dob.getTime())) return 'N/A';
    const diffMs = Date.now() - dob.getTime();
    const ageDate = new Date(diffMs);
    return Math.abs(ageDate.getUTCFullYear() - 1970).toString();
  };

  const fmtDate = (d: string) => {
    try {
      return new Date(d).toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });
    } catch { return d; }
  };

  const fmt12 = (t: string) => {
    if (!t) return '';
    const [h, m] = t.split(':');
    const hr = parseInt(h);
    const ap = hr >= 12 ? 'PM' : 'AM';
    return `${hr % 12 || 12}:${m} ${ap}`;
  };

  // Helper function to draw Header and Footer
  const drawHeader = () => {
    // Header Banner
    doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.rect(0, 0, 297, 32, 'F');
    
    // Logo / Text Branding
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.text('AYURSAMHITA HEALTH PLATFORM', 15, 14);
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.5);
    doc.text('Patient Consultation & Medical Summary Report', 15, 22);
    
    // Header Metadata (Right aligned)
    doc.setFontSize(9.5);
    doc.text(`Report ID: ${apt._id}`, 195, 14);
    doc.text(`Date Generated: ${new Date().toLocaleDateString()}`, 195, 22);
    
    // Bottom banner accent line
    doc.setFillColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.rect(0, 32, 297, 2.5, 'F');

    // Footer border and text
    doc.setDrawColor(226, 232, 240); // slate 200
    doc.setLineWidth(0.2);
    doc.line(15, 198, 282, 198);
    
    doc.setFontSize(8.5);
    doc.setTextColor(textColorLight[0], textColorLight[1], textColorLight[2]);
    doc.text('Confidential Medical Summary. Generated securely on behalf of AyurSamhita.', 15, 204);
    doc.text(`Page ${doc.getNumberOfPages()}`, 272, 204);
  };

  // Draw first page header
  drawHeader();

  // Left Column Card Drawer
  const drawLeftCardHeader = (x: number, y: number, w: number, h: number, title: string) => {
    doc.setFillColor(backgroundColor[0], backgroundColor[1], backgroundColor[2]);
    doc.rect(x, y, w, h, 'F');
    doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.rect(x, y, 3.5, h, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.rect(x, y, w, h, 'D');

    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.text(title.toUpperCase(), x + 8, y + 9);
  };

  const drawField = (label: string, val: string, xPos: number, yPos: number) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.text(label, xPos, yPos);
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(textColorDark[0], textColorDark[1], textColorDark[2]);
    doc.text(val, xPos + 26, yPos);
  };

  // --- DRAW LEFT COLUMN ---
  // 1. Demographics Card (y: 42 to 92, h: 50)
  drawLeftCardHeader(15, 42, 127, 50, 'Patient Profile');
  let ly = 42 + 16;
  drawField('Full Name:', `${p?.firstName || ''} ${p?.lastName || ''}`, 23, ly);
  drawField('Email:', p?.email || 'N/A', 23, ly + 6.5);
  drawField('Phone:', p?.contactNumber || 'N/A', 23, ly + 13);
  drawField('Gender:', p?.gender || 'N/A', 23, ly + 19.5);
  drawField('Age:', `${calculateAge(p?.dateOfBirth)} years`, 23, ly + 26);
  drawField('Blood Group:', p?.bloodGroup || 'N/A', 23, ly + 32.5);

  // 2. Consultation Info Card (y: 98 to 143, h: 45)
  drawLeftCardHeader(15, 98, 127, 45, 'Consultation Details');
  ly = 98 + 16;
  drawField('Consultant:', doctorName || 'Assigned Doctor', 23, ly);
  drawField('Schedule:', fmtDate(apt.date), 23, ly + 6.5);
  drawField('Time Slot:', `${fmt12(apt.timeSlot.start)} – ${fmt12(apt.timeSlot.end)}`, 23, ly + 13);
  drawField('Type:', apt.meetingLink ? 'Video Consultation' : 'In-Person Visit', 23, ly + 19.5);
  
  if (apt.meetingLink) {
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.text('Meeting URL:', 23, ly + 26);
    
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(37, 99, 235); // Blue link text
    const linkLines = doc.splitTextToSize(apt.meetingLink, 90);
    linkLines.forEach((line: string, i: number) => {
      doc.text(line, 49, ly + 26 + (i * 4.5));
    });
  }

  // 3. Verification & Security Details (y: 149 to 192, h: 43)
  drawLeftCardHeader(15, 149, 127, 43, 'Verification & Platform Details');
  ly = 149 + 16;
  drawField('Payment:', apt.paymentStatus ? 'Verified / Successful' : 'Unpaid', 23, ly);
  drawField('Reference ID:', apt._id, 23, ly + 6.5);
  
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139); // slate 500
  const noticeLines = doc.splitTextToSize('This official consultation summary is generated securely by AyurSamhita. The patient profile and medical information are verified under platform confidentiality rules.', 110);
  noticeLines.forEach((nl: string, i: number) => {
    doc.text(nl, 23, ly + 13.5 + (i * 4.5));
  });

  // --- DRAW RIGHT COLUMN ---
  let ry = 42;
  const rightColWidth = 127;
  const rightColX = 155;
  const cardGap = 5.5;

  const drawDynamicCard = (x: number, y: number, w: number, title: string, text: string, accentColor: number[]) => {
    const padding = 6;
    const titleHeight = 10;
    const contentWidth = w - (padding * 2);
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    const lines = doc.splitTextToSize(text, contentWidth);
    const contentHeight = lines.length * 5;
    const cardHeight = titleHeight + contentHeight + padding * 2;
    
    let targetY = y;
    // Check if drawing this card overflows the allowed content boundary (y=193)
    if (targetY + cardHeight > 193) {
      doc.addPage('landscape');
      ry = 42;
      drawHeader();
      targetY = ry;
    }
    
    // Draw background
    doc.setFillColor(backgroundColor[0], backgroundColor[1], backgroundColor[2]);
    doc.rect(x, targetY, w, cardHeight, 'F');
    
    // Draw left vertical accent line
    doc.setFillColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.rect(x, targetY, 3.5, cardHeight, 'F');
    
    // Draw outer boundary line
    doc.setDrawColor(226, 232, 240);
    doc.rect(x, targetY, w, cardHeight, 'D');
    
    // Draw title
    doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text(title.toUpperCase(), x + padding + 2.5, targetY + padding + 3);
    
    // Draw text lines
    doc.setTextColor(textColorDark[0], textColorDark[1], textColorDark[2]);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    lines.forEach((line, index) => {
      doc.text(line, x + padding + 2.5, targetY + padding + 10.5 + (index * 5));
    });
    
    return cardHeight;
  };

  // 1. Symptoms Card (Blue Accent)
  const symptomsText = apt.description || 'No symptoms provided at the time of booking.';
  const symHeight = drawDynamicCard(rightColX, ry, rightColWidth, 'Symptoms & Reason for Consultation', symptomsText, [37, 99, 235]);
  ry += symHeight + cardGap;

  // 2. Medical History Card (Purple Accent)
  const historyText = patientDetail?.medicalHistory || 'No medical history recorded.';
  const histHeight = drawDynamicCard(rightColX, ry, rightColWidth, 'Medical History & Chronic Conditions', historyText, [124, 58, 237]);
  ry += histHeight + cardGap;

  // 3. Current Medications Card (Teal Accent)
  const medsText = patientDetail?.medications || 'No current medications recorded.';
  const medsHeight = drawDynamicCard(rightColX, ry, rightColWidth, 'Current Medications & Treatments', medsText, [13, 148, 136]);
  ry += medsHeight + cardGap;

  // 4. Saved Medicines Card (Amber/Orange Accent)
  const allergiesText = patientDetail?.allergies || 'No saved medicines recorded.';
  drawDynamicCard(rightColX, ry, rightColWidth, 'Saved Medicines (from Herb Browser)', allergiesText, [217, 119, 6]);

  // Save the PDF report
  const filename = `AyurSamhita_Report_${p?.firstName || 'Patient'}_${p?.lastName || ''}.pdf`;
  doc.save(filename);
};
