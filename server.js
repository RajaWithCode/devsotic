const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const EMAIL_TO = process.env.EMAIL_TO || 'devsotic@gmail.com';

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve all static frontend files (HTML, CSS, JS, images)
app.use(express.static(path.join(__dirname)));

// API Route: Contact Form Submission
app.post('/api/contact', async (req, res) => {
  const { firstName, lastName, email, phone, service, budget, message } = req.body;

  console.log('\n📬 [NEW INQUIRY RECEIVED]');
  console.log('--------------------------------------------------');
  console.log(`Name:    ${firstName} ${lastName}`);
  console.log(`Email:   ${email}`);
  console.log(`Phone:   ${phone || 'N/A'}`);
  console.log(`Service: ${service || 'General'}`);
  console.log(`Budget:  ${budget || 'Not specified'}`);
  console.log(`Message: ${message}`);
  console.log('--------------------------------------------------');

  // HTML Email Template for DevSotic Admin
  const emailHtml = `
    <div style="font-family:'Segoe UI',Helvetica,Arial,sans-serif; background-color:#f4f4f8; padding:30px 15px;">
      <div style="max-width:600px; margin:0 auto; background:#ffffff; border-radius:16px; overflow:hidden; box-shadow:0 10px 30px rgba(0,0,0,0.08); border:1px solid #eaeaea;">
        <div style="background:linear-gradient(135deg, #FF007A 0%, #8A2BE2 55%, #4F46E5 100%); padding:25px; text-align:center; color:#ffffff;">
          <h1 style="margin:0; font-size:24px; font-weight:800; letter-spacing:-0.5px;">DevSotic Inquiry</h1>
          <p style="margin:5px 0 0; font-size:13px; opacity:0.9;">New Client Lead Received from Website</p>
        </div>
        <div style="padding:30px;">
          <h2 style="font-size:18px; color:#111; margin-top:0; border-bottom:2px solid #FF007A; padding-bottom:8px; display:inline-block;">Project Details</h2>
          <table style="width:100%; border-collapse:collapse; margin-top:15px; font-size:14px;">
            <tr style="border-bottom:1px solid #f0f0f0;">
              <td style="padding:10px 0; color:#666; font-weight:600; width:140px;">Client Name:</td>
              <td style="padding:10px 0; color:#111; font-weight:700;">${firstName} ${lastName}</td>
            </tr>
            <tr style="border-bottom:1px solid #f0f0f0;">
              <td style="padding:10px 0; color:#666; font-weight:600;">Email Address:</td>
              <td style="padding:10px 0;"><a href="mailto:${email}" style="color:#FF007A; text-decoration:none; font-weight:600;">${email}</a></td>
            </tr>
            <tr style="border-bottom:1px solid #f0f0f0;">
              <td style="padding:10px 0; color:#666; font-weight:600;">Phone / WhatsApp:</td>
              <td style="padding:10px 0; color:#111; font-weight:600;"><a href="tel:${phone}" style="color:#111; text-decoration:none;">${phone || 'Not provided'}</a></td>
            </tr>
            <tr style="border-bottom:1px solid #f0f0f0;">
              <td style="padding:10px 0; color:#666; font-weight:600;">Required Service:</td>
              <td style="padding:10px 0; color:#4F46E5; font-weight:700;">${service || 'General Software Development'}</td>
            </tr>
            <tr style="border-bottom:1px solid #f0f0f0;">
              <td style="padding:10px 0; color:#666; font-weight:600;">Budget Range:</td>
              <td style="padding:10px 0; color:#111; font-weight:600;">${budget || 'Let us discuss'}</td>
            </tr>
          </table>

          <div style="margin-top:25px; padding:18px; background:#f9f9fc; border-left:4px solid #8A2BE2; border-radius:6px;">
            <h4 style="margin:0 0 8px; color:#333; font-size:14px; text-transform:uppercase; letter-spacing:0.5px;">Client Message / Requirements:</h4>
            <p style="margin:0; color:#444; font-size:14px; line-height:1.6; white-space:pre-line;">${message}</p>
          </div>

          <div style="margin-top:30px; text-align:center;">
            <a href="mailto:${email}?subject=Re: Your Project Inquiry with DevSotic" style="background:linear-gradient(135deg, #FF007A, #8A2BE2); color:#ffffff; padding:12px 25px; border-radius:50px; text-decoration:none; font-weight:700; font-size:14px; display:inline-block;">Reply to ${firstName}</a>
          </div>
        </div>
        <div style="background:#f9f9fc; padding:15px; text-align:center; font-size:12px; color:#888; border-top:1px solid #eee;">
          Sent from DevSotic Official Website • Delivered to ${EMAIL_TO}
        </div>
      </div>
    </div>
  `;

  try {
    let transporter;
    const emailUser = (process.env.EMAIL_USER || '').trim();
    const emailPass = (process.env.EMAIL_PASS || '').replace(/\s+/g, '');

    if (!emailUser || !emailPass) {
      return res.status(500).json({
        success: false,
        message: 'EMAIL_USER or EMAIL_PASS is missing in .env file.'
      });
    }

    transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: emailUser,
        pass: emailPass
      }
    });

    const info = await transporter.sendMail({
      from: `"DevSotic Leads" <${emailUser}>`,
      to: EMAIL_TO,
      replyTo: email,
      subject: `🚀 New Project Lead: ${service || 'Software'} from ${firstName} ${lastName}`,
      html: emailHtml
    });
    console.log(`✅ [EMAIL SENT DIRECTLY VIA GMAIL SMTP] Delivered to ${EMAIL_TO}:`, info.messageId);

    return res.status(200).json({
      success: true,
      message: 'Inquiry received and delivered directly to devsotic@gmail.com'
    });

  } catch (error) {
    console.error(' [ERROR SENDING EMAIL]:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to deliver email: ' + error.message
    });
  }
});

// Catch-all route to serve static files for SPA/multi-page
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Start Server
app.listen(PORT, () => {
  console.log(`
  ══════════════════════════════════════════════════════════
  DevSotic Node.js Backend Server is Running!
  URL: http://localhost:${PORT}
  Destination: ${EMAIL_TO}
  ══════════════════════════════════════════════════════════
  `);
});
