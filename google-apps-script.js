/**
 * ============================================================
 *  Chef Aman Portfolio — Google Sheets Contact Form Handler
 * ============================================================
 *
 * SETUP INSTRUCTIONS (one-time, ~5 minutes):
 *
 * 1. Go to https://sheets.google.com and create a new spreadsheet
 *    Name it: "Chef Aman — Contact Leads"
 *
 * 2. Add these headers in Row 1:
 *    A1: Timestamp   B1: Name   C1: Email   D1: Project Type   E1: Message
 *
 * 3. Go to Extensions → Apps Script
 *
 * 4. Delete any existing code and paste THIS entire file
 *
 * 5. Replace YOUR_SPREADSHEET_ID below with your sheet's ID
 *    (It's in the URL: docs.google.com/spreadsheets/d/THIS_PART/edit)
 *
 * 6. Click Save (💾), then click Deploy → New deployment
 *    - Type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 *    - Click Deploy → Authorize → Allow
 *
 * 7. Copy the Web App URL that appears
 *    Paste it into Contact.jsx where it says: YOUR_GOOGLE_SCRIPT_URL_HERE
 *
 * 8. Done! Every form submission will appear as a new row in your sheet.
 * ============================================================
 */

const SPREADSHEET_ID = 'https://docs.google.com/spreadsheets/d/1iT7SW20yKogANEcR7-XkeQ7Xj6CvA4atlkghKhR3ftQ/edit?usp=sharing'; // ← Replace this
const SHEET_NAME = 'Sheet1'; // Change if your sheet tab has a different name

function doPost(e) {
  try {
    const sheet = SpreadsheetApp
      .openById(SPREADSHEET_ID)
      .getSheetByName(SHEET_NAME);

    const data = e.parameter;

    // Append a new row with submitted data
    sheet.appendRow([
      data.timestamp || new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      data.name        || '',
      data.email       || '',
      data.projectType || 'Not specified',
      data.message     || '',
    ]);

    // Optional: send yourself an email notification
    sendEmailNotification(data);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: error.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function sendEmailNotification(data) {
  const recipientEmail = 'ch.aman6620@gmail.com'; // ← Your email

  const subject = `New Lead: ${data.name} — ${data.projectType || 'Portfolio Inquiry'}`;

  const body = `
You have a new contact form submission on your portfolio!

━━━━━━━━━━━━━━━━━━━━━━━━
Name:         ${data.name}
Email:        ${data.email}
Project Type: ${data.projectType || 'Not specified'}
Time:         ${data.timestamp}

Message:
${data.message}
━━━━━━━━━━━━━━━━━━━━━━━━

Reply directly to: ${data.email}
  `;

  MailApp.sendEmail(recipientEmail, subject, body);
}

// Required: handle GET requests (for testing the script URL in browser)
function doGet() {
  return ContentService
    .createTextOutput('Chef Aman contact form endpoint is live ✅')
    .setMimeType(ContentService.MimeType.TEXT);
}
