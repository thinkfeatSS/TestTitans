import jsPDF from 'jspdf';

// Constants for PDF styling
const COLORS = {
  primary: { r: 30, g: 64, b: 175 },
  secondary: { r: 251, g: 191, b: 36 },
  success: { r: 34, g: 197, b: 94 },
  danger: { r: 220, g: 38, b: 38 },
  gray: {
    50: { r: 249, g: 250, b: 251 },
    100: { r: 243, g: 244, b: 246 },
    200: { r: 229, g: 231, b: 235 },
    300: { r: 209, g: 213, b: 219 },
    400: { r: 156, g: 163, b: 175 },
    500: { r: 107, g: 114, b: 128 },
    600: { r: 75, g: 85, b: 99 },
    700: { r: 55, g: 65, b: 81 },
  },
  white: { r: 255, g: 255, b: 255 },
  lightYellow: { r: 254, g: 243, b: 199 },
  darkYellow: { r: 146, g: 64, b: 14 },
  lightGreen: { r: 240, g: 253, b: 244 },
  darkGreen: { r: 21, g: 128, b: 61 },
} as const;

const FONTS = {
  sizes: {
    xs: 7,
    sm: 8,
    base: 9,
    md: 10,
    lg: 11,
    xl: 12,
    '2xl': 13,
    '3xl': 18,
    '4xl': 20,
    '5xl': 24,
    '6xl': 26,
  },
  weights: {
    normal: 'normal' as const,
    bold: 'bold' as const,
  },
} as const;

const COMPANY_INFO = {
  name: 'TEST TITANS',
  tagline: 'Educational Services',
  email: 'support@testtitans.com',
  phone: '+92-300-1234567',
  website: 'www.testtitans.com',
  bankAccount: {
    title: 'TestTitans Educational Services',
    number: '1234567890',
    bank: 'Allied Bank Limited',
    branch: 'Main Branch, Lahore',
  },
} as const;

const PROCESSING_FEE = 50;

interface TestDetails {
  title: string;
  date: string;
  time: string;
  location: string;
  fee: number;
}

interface ApplicationDetails {
  challanNumber: string;
  appliedDate: string;
}

// Helper functions for PDF styling
const setColor = (doc: jsPDF, color: { r: number; g: number; b: number }, type: 'text' | 'draw' | 'fill') => {
  if (type === 'text') {
    doc.setTextColor(color.r, color.g, color.b);
  } else if (type === 'draw') {
    doc.setDrawColor(color.r, color.g, color.b);
  } else {
    doc.setFillColor(color.r, color.g, color.b);
  }
};

const formatDate = (date: Date, format: 'long' | 'short' = 'long'): string => {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: format === 'long' ? 'long' : 'short',
    day: 'numeric',
  });
};

const calculateReportingTime = (time: string): string => {
  return time.replace(/(\d+):(\d+)/, (_, hours) => {
    return `${parseInt(hours) - 1}:30`;
  });
};

// Draw company logo
const drawLogo = (doc: jsPDF, x: number, y: number, radius: number, bgColor: { r: number; g: number; b: number }) => {
  setColor(doc, bgColor, 'fill');
  doc.circle(x, y, radius, 'F');
  setColor(doc, COLORS.primary, 'text');
  doc.setFontSize(radius > 10 ? FONTS.sizes['4xl'] : FONTS.sizes['3xl']);
  doc.setFont('helvetica', FONTS.weights.bold);
  doc.text('T', x - (radius > 10 ? 4 : 3), y + (radius > 10 ? 4 : 3));
};

// Draw page borders
const drawBorders = (doc: jsPDF, color: { r: number; g: number; b: number }, lineWidth: number = 1) => {
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  
  setColor(doc, color, 'draw');
  doc.setLineWidth(lineWidth);
  doc.rect(10, 10, pageWidth - 20, pageHeight - 20);
};

// Draw section header
const drawSectionHeader = (
  doc: jsPDF,
  text: string,
  y: number,
  bgColor: { r: number; g: number; b: number },
  textColor: { r: number; g: number; b: number }
) => {
  const pageWidth = doc.internal.pageSize.getWidth();
  
  setColor(doc, bgColor, 'fill');
  doc.rect(20, y - 6, pageWidth - 40, 8, 'F');
  setColor(doc, textColor, 'text');
  doc.setFontSize(FONTS.sizes.xl);
  doc.setFont('helvetica', FONTS.weights.bold);
  doc.text(text, 25, y);
};

/**
 * Generate a payment challan PDF
 */
export const generateChallanPDF = (test: TestDetails, challanNumber: string): void => {
  try {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const totalAmount = test.fee + PROCESSING_FEE;
    
    // Border
    drawBorders(doc, COLORS.primary);
    
    // Header background
    setColor(doc, COLORS.primary, 'fill');
    doc.rect(10, 10, pageWidth - 20, 35, 'F');
    
    // Logo
    drawLogo(doc, 30, 27, 10, COLORS.secondary);
    
    // Company name
    setColor(doc, COLORS.white, 'text');
    doc.setFontSize(FONTS.sizes['5xl']);
    doc.setFont('helvetica', FONTS.weights.bold);
    doc.text(COMPANY_INFO.name, 45, 28);
    doc.setFontSize(FONTS.sizes.md);
    doc.setFont('helvetica', FONTS.weights.normal);
    doc.text(COMPANY_INFO.tagline, 45, 35);
    
    // Title
    setColor(doc, COLORS.secondary, 'fill');
    doc.rect(10, 50, pageWidth - 20, 15, 'F');
    setColor(doc, COLORS.primary, 'text');
    doc.setFontSize(FONTS.sizes['3xl']);
    doc.setFont('helvetica', FONTS.weights.bold);
    doc.text('PAYMENT CHALLAN', pageWidth / 2, 60, { align: 'center' });
    
    // Challan details section
    setColor(doc, COLORS.gray[200], 'draw');
    setColor(doc, COLORS.gray[50], 'fill');
    doc.rect(20, 75, pageWidth - 40, 25, 'FD');
    
    setColor(doc, COLORS.gray[600], 'text');
    doc.setFontSize(FONTS.sizes.lg);
    doc.setFont('helvetica', FONTS.weights.bold);
    doc.text('Challan Number:', 25, 85);
    doc.setFont('helvetica', FONTS.weights.normal);
    doc.setFontSize(FONTS.sizes.xl);
    setColor(doc, COLORS.primary, 'text');
    doc.text(challanNumber, 25, 92);
    
    setColor(doc, COLORS.gray[600], 'text');
    doc.setFontSize(FONTS.sizes.md);
    doc.text(`Generated Date: ${formatDate(new Date())}`, pageWidth - 25, 85, { align: 'right' });
    
    // Test Details
    let yPos = 110;
    drawSectionHeader(doc, 'TEST DETAILS', yPos + 6, COLORS.primary, COLORS.white);
    
    yPos += 18;
    const testFields = [
      { label: 'Test Name:', value: test.title },
      { label: 'Test Date:', value: test.date },
      { label: 'Test Time:', value: test.time },
      { label: 'Location:', value: test.location },
    ];
    
    setColor(doc, COLORS.gray[700], 'text');
    doc.setFontSize(FONTS.sizes.md);
    testFields.forEach((field) => {
      doc.setFont('helvetica', FONTS.weights.normal);
      doc.text(field.label, 25, yPos);
      doc.setFont('helvetica', FONTS.weights.bold);
      doc.text(field.value, 60, yPos);
      yPos += 8;
    });
    
    // Payment Details
    yPos += 10;
    drawSectionHeader(doc, 'PAYMENT DETAILS', yPos + 6, COLORS.primary, COLORS.white);
    
    yPos += 12;
    setColor(doc, COLORS.gray[200], 'draw');
    doc.line(25, yPos, pageWidth - 25, yPos);
    
    yPos += 8;
    setColor(doc, COLORS.gray[700], 'text');
    doc.setFontSize(FONTS.sizes.md);
    doc.setFont('helvetica', FONTS.weights.normal);
    
    const paymentItems = [
      { label: 'Test Fee:', amount: test.fee },
      { label: 'Processing Fee:', amount: PROCESSING_FEE },
    ];
    
    paymentItems.forEach((item) => {
      doc.text(item.label, 25, yPos);
      doc.text(`PKR ${item.amount}/-`, pageWidth - 25, yPos, { align: 'right' });
      yPos += 8;
    });
    
    doc.line(25, yPos, pageWidth - 25, yPos);
    yPos += 8;
    
    doc.setFont('helvetica', FONTS.weights.bold);
    doc.setFontSize(FONTS.sizes.xl);
    setColor(doc, COLORS.primary, 'text');
    doc.text('Total Amount:', 25, yPos);
    doc.text(`PKR ${totalAmount}/-`, pageWidth - 25, yPos, { align: 'right' });
    
    // Bank Details
    yPos += 18;
    drawSectionHeader(doc, 'BANK ACCOUNT DETAILS', yPos + 6, COLORS.secondary, COLORS.primary);
    
    yPos += 10;
    setColor(doc, COLORS.gray[700], 'text');
    doc.setFontSize(FONTS.sizes.md);
    doc.setFont('helvetica', FONTS.weights.normal);
    
    const bankDetails = [
      `Account Title: ${COMPANY_INFO.bankAccount.title}`,
      `Account Number: ${COMPANY_INFO.bankAccount.number}`,
      `Bank Name: ${COMPANY_INFO.bankAccount.bank}`,
      `Branch: ${COMPANY_INFO.bankAccount.branch}`,
    ];
    
    bankDetails.forEach((detail) => {
      doc.text(detail, 25, yPos);
      yPos += 6;
    });
    
    // Important Instructions
    yPos += 9;
    setColor(doc, COLORS.lightYellow, 'fill');
    doc.rect(20, yPos - 4, pageWidth - 40, 22, 'F');
    setColor(doc, COLORS.secondary, 'draw');
    doc.rect(20, yPos - 4, pageWidth - 40, 22, 'S');
    
    setColor(doc, COLORS.darkYellow, 'text');
    doc.setFontSize(FONTS.sizes.base);
    doc.setFont('helvetica', FONTS.weights.bold);
    doc.text('IMPORTANT:', 25, yPos + 2);
    doc.setFont('helvetica', FONTS.weights.normal);
    
    const instructions = [
      '• Payment must be completed before application deadline',
      '• Challan is valid for 7 days from generation',
      '• Bring payment receipt on test day',
    ];
    
    instructions.forEach((instruction, index) => {
      doc.text(instruction, 25, yPos + 8 + (index * 5));
    });
    
    // Footer
    setColor(doc, COLORS.primary, 'fill');
    doc.rect(10, pageHeight - 25, pageWidth - 20, 15, 'F');
    setColor(doc, COLORS.white, 'text');
    doc.setFontSize(FONTS.sizes.base);
    doc.setFont('helvetica', FONTS.weights.normal);
    doc.text(
      `${COMPANY_INFO.email} | ${COMPANY_INFO.phone} | ${COMPANY_INFO.website}`,
      pageWidth / 2,
      pageHeight - 17,
      { align: 'center' }
    );
    
    // Save PDF
    doc.save(`Challan_${challanNumber}.pdf`);
  } catch (error) {
    console.error('Error generating challan PDF:', error);
    throw new Error('Failed to generate challan PDF. Please try again.');
  }
};

/**
 * Generate a registration slip PDF
 */
export const generateRegistrationSlipPDF = (test: TestDetails, application: ApplicationDetails): void => {
  try {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const totalAmount = test.fee + PROCESSING_FEE;
    const reportingTime = calculateReportingTime(test.time);
    
    // Add border
    setColor(doc, COLORS.success, 'draw');
    doc.setLineWidth(1.5);
    doc.rect(8, 8, pageWidth - 16, pageHeight - 16);
    
    // Inner border
    doc.setLineWidth(0.5);
    doc.rect(10, 10, pageWidth - 20, pageHeight - 20);
    
    // Header background
    setColor(doc, COLORS.success, 'fill');
    doc.rect(10, 10, pageWidth - 20, 40, 'F');
    
    // Logo
    drawLogo(doc, 30, 30, 12, COLORS.secondary);
    
    // Company name in header
    setColor(doc, COLORS.white, 'text');
    doc.setFontSize(FONTS.sizes['6xl']);
    doc.setFont('helvetica', FONTS.weights.bold);
    doc.text(COMPANY_INFO.name, 50, 28);
    doc.setFontSize(FONTS.sizes.lg);
    doc.setFont('helvetica', FONTS.weights.normal);
    doc.text(COMPANY_INFO.tagline, 50, 36);
    doc.setFontSize(FONTS.sizes.base);
    doc.text('Physical Mock Test Registration', 50, 43);
    
    // Verified stamp
    setColor(doc, COLORS.success, 'fill');
    doc.circle(pageWidth - 30, 30, 15, 'F');
    setColor(doc, COLORS.white, 'text');
    doc.setFontSize(FONTS.sizes.sm);
    doc.setFont('helvetica', FONTS.weights.bold);
    doc.text('VERIFIED', pageWidth - 30, 28, { align: 'center' });
    doc.setFontSize(FONTS.sizes.xs);
    doc.text('✓ PAID', pageWidth - 30, 34, { align: 'center' });
    
    // Title
    setColor(doc, COLORS.secondary, 'fill');
    doc.rect(10, 55, pageWidth - 20, 18, 'F');
    setColor(doc, COLORS.success, 'text');
    doc.setFontSize(FONTS.sizes['4xl']);
    doc.setFont('helvetica', FONTS.weights.bold);
    doc.text('REGISTRATION SLIP', pageWidth / 2, 67, { align: 'center' });
    
    // Registration number box
    setColor(doc, COLORS.lightGreen, 'fill');
    setColor(doc, COLORS.success, 'draw');
    doc.rect(20, 80, pageWidth - 40, 15, 'FD');
    setColor(doc, COLORS.darkGreen, 'text');
    doc.setFontSize(FONTS.sizes.lg);
    doc.setFont('helvetica', FONTS.weights.bold);
    doc.text('Registration Number:', 25, 88);
    setColor(doc, COLORS.success, 'text');
    doc.setFontSize(FONTS.sizes['2xl']);
    doc.text(application.challanNumber, 25, 93);
    
    setColor(doc, COLORS.gray[600], 'text');
    doc.setFontSize(FONTS.sizes.base);
    doc.setFont('helvetica', FONTS.weights.normal);
    doc.text(
      `Registered: ${formatDate(new Date(application.appliedDate))}`,
      pageWidth - 25,
      90,
      { align: 'right' }
    );
    
    // Main content area with two columns
    let yPos = 105;
    
    // Left column - Candidate photo placeholder
    setColor(doc, COLORS.gray[200], 'draw');
    doc.rect(20, yPos, 55, 70, 'S');
    
    setColor(doc, COLORS.gray[100], 'fill');
    doc.rect(25, yPos + 5, 45, 50, 'F');
    setColor(doc, COLORS.gray[400], 'draw');
    doc.rect(25, yPos + 5, 45, 50, 'S');
    
    // User icon placeholder
    setColor(doc, COLORS.gray[400], 'fill');
    doc.circle(47.5, yPos + 20, 8, 'F');
    setColor(doc, COLORS.gray[100], 'fill');
    doc.circle(47.5, yPos + 20, 6, 'F');
    doc.rect(42, yPos + 25, 11, 15, 'F');
    setColor(doc, COLORS.gray[400], 'fill');
    doc.circle(42, yPos + 38, 7, 'F');
    doc.circle(53, yPos + 38, 7, 'F');
    
    setColor(doc, COLORS.gray[500], 'text');
    doc.setFontSize(FONTS.sizes.sm);
    doc.text('CANDIDATE PHOTO', 47.5, yPos + 48, { align: 'center' });
    doc.text('(Affix Here)', 47.5, yPos + 53, { align: 'center' });
    
    doc.setFontSize(FONTS.sizes.base);
    doc.setFont('helvetica', FONTS.weights.bold);
    doc.text('[Name Here]', 47.5, yPos + 63, { align: 'center' });
    
    // Right column - Candidate Information
    setColor(doc, COLORS.primary, 'fill');
    doc.rect(80, yPos, pageWidth - 100, 10, 'F');
    setColor(doc, COLORS.white, 'text');
    doc.setFontSize(FONTS.sizes.lg);
    doc.setFont('helvetica', FONTS.weights.bold);
    doc.text('CANDIDATE INFORMATION', 85, yPos + 7);
    
    yPos += 18;
    setColor(doc, COLORS.gray[700], 'text');
    doc.setFontSize(FONTS.sizes.md);
    doc.setFont('helvetica', FONTS.weights.normal);
    
    const candidateFields = [
      { label: 'Full Name:', placeholder: '_______________________________' },
      { label: 'Father Name:', placeholder: '_______________________________' },
      { label: 'CNIC Number:', placeholder: '_____-_______-_' },
      { label: 'Contact Number:', placeholder: '+92-___________' },
      { label: 'Email Address:', placeholder: '_______________________________' },
    ];
    
    candidateFields.forEach((field) => {
      doc.setFont('helvetica', FONTS.weights.normal);
      doc.text(field.label, 85, yPos);
      doc.setFont('helvetica', FONTS.weights.bold);
      doc.text(field.placeholder, 120, yPos);
      yPos += 10;
    });
    
    // Test Details Section
    yPos += 10;
    drawSectionHeader(doc, 'TEST DETAILS', yPos + 7, COLORS.secondary, COLORS.primary);
    
    yPos += 18;
    setColor(doc, COLORS.gray[50], 'fill');
    doc.rect(20, yPos, pageWidth - 40, 35, 'F');
    setColor(doc, COLORS.gray[100], 'draw');
    doc.rect(20, yPos, pageWidth - 40, 35, 'S');
    
    yPos += 8;
    setColor(doc, COLORS.gray[700], 'text');
    doc.setFontSize(FONTS.sizes.md);
    doc.setFont('helvetica', FONTS.weights.normal);
    
    // Test name
    doc.text('Test Name:', 25, yPos);
    doc.setFont('helvetica', FONTS.weights.bold);
    setColor(doc, COLORS.primary, 'text');
    doc.text(test.title, 70, yPos);
    
    yPos += 8;
    setColor(doc, COLORS.gray[700], 'text');
    doc.setFont('helvetica', FONTS.weights.normal);
    doc.text('Test Date:', 25, yPos);
    doc.setFont('helvetica', FONTS.weights.bold);
    doc.text(test.date, 70, yPos);
    
    doc.setFont('helvetica', FONTS.weights.normal);
    doc.text('Test Time:', pageWidth / 2 + 10, yPos);
    doc.setFont('helvetica', FONTS.weights.bold);
    doc.text(test.time, pageWidth / 2 + 40, yPos);
    
    yPos += 8;
    doc.setFont('helvetica', FONTS.weights.normal);
    doc.text('Reporting Time:', 25, yPos);
    doc.setFont('helvetica', FONTS.weights.bold);
    setColor(doc, COLORS.danger, 'text');
    doc.text(`${reportingTime} (30 min before)`, 70, yPos);
    
    yPos += 8;
    setColor(doc, COLORS.gray[700], 'text');
    doc.setFont('helvetica', FONTS.weights.normal);
    doc.text('Venue:', 25, yPos);
    doc.setFont('helvetica', FONTS.weights.bold);
    setColor(doc, COLORS.primary, 'text');
    doc.text(test.location, 70, yPos);
    
    // Important Instructions
    yPos += 18;
    drawSectionHeader(doc, 'IMPORTANT INSTRUCTIONS', yPos + 7, COLORS.success, COLORS.white);
    
    yPos += 14;
    setColor(doc, COLORS.gray[700], 'text');
    doc.setFontSize(FONTS.sizes.base);
    doc.setFont('helvetica', FONTS.weights.normal);
    
    const slipInstructions = [
      '✓  Bring this slip along with original CNIC on test day',
      '✓  Arrive at the venue 30 minutes before scheduled time',
      '✓  Mobile phones and electronic devices are strictly prohibited',
      '✓  Bring your own stationery (pen, pencil, eraser)',
      '✓  Follow all instructions given by test supervisors',
      '✓  Late arrivals will not be entertained under any circumstances',
    ];
    
    slipInstructions.forEach((instruction, index) => {
      doc.text(instruction, 25, yPos + index * 6);
    });
    
    // Payment Status
    yPos += 42;
    setColor(doc, COLORS.lightGreen, 'fill');
    setColor(doc, COLORS.success, 'draw');
    doc.rect(20, yPos, pageWidth - 40, 15, 'FD');
    setColor(doc, COLORS.darkGreen, 'text');
    doc.setFontSize(FONTS.sizes.md);
    doc.setFont('helvetica', FONTS.weights.bold);
    doc.text('Payment Status: VERIFIED ✓', 25, yPos + 6);
    doc.text(`Amount Paid: PKR ${totalAmount}/-`, 25, yPos + 11);
    doc.text(`Challan Number: ${application.challanNumber}`, pageWidth - 25, yPos + 9, { align: 'right' });
    
    // Footer
    setColor(doc, COLORS.success, 'fill');
    doc.rect(10, pageHeight - 20, pageWidth - 20, 10, 'F');
    setColor(doc, COLORS.white, 'text');
    doc.setFontSize(FONTS.sizes.base);
    doc.setFont('helvetica', FONTS.weights.normal);
    doc.text(
      `For queries: ${COMPANY_INFO.email} | Phone: ${COMPANY_INFO.phone} | Website: ${COMPANY_INFO.website}`,
      pageWidth / 2,
      pageHeight - 14,
      { align: 'center' }
    );
    
    // Signature area
    setColor(doc, COLORS.gray[500], 'text');
    doc.setFontSize(FONTS.sizes.sm);
    setColor(doc, COLORS.gray[500], 'draw');
    doc.line(25, pageHeight - 30, 70, pageHeight - 30);
    doc.text('Candidate Signature', 47.5, pageHeight - 25, { align: 'center' });
    
    doc.line(pageWidth - 70, pageHeight - 30, pageWidth - 25, pageHeight - 30);
    doc.text('Authorized Signature', pageWidth - 47.5, pageHeight - 25, { align: 'center' });
    
    // Save PDF
    doc.save(`Registration_Slip_${application.challanNumber}.pdf`);
  } catch (error) {
    console.error('Error generating registration slip PDF:', error);
    throw new Error('Failed to generate registration slip PDF. Please try again.');
  }
};
