import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import multer from 'multer';
import { Resend } from 'resend';

const OWNER_EMAIL = 'robotbylard@gmail.com';
const resend = new Resend(process.env.RESEND_API_KEY);

// Use memory storage instead of disk (works on Vercel)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['.pdf', '.doc', '.docx'];
    const ext = '.' + file.originalname.split('.').pop()?.toLowerCase();
    if (allowedTypes.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PDF, DOC, and DOCX are allowed.'));
    }
  }
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, phone, subject, message } = req.body;

      if (!name || !email || !message) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      await resend.emails.send({
        from: 'onboarding@resend.dev',
        to: OWNER_EMAIL,
        subject: `New Contact Form: ${subject || 'No Subject'}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
          <p><strong>Subject:</strong> ${subject || 'Not provided'}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
        `
      });

      console.log(`✅ Contact form email sent from ${name} (${email})`);
      res.json({ success: true, message: "Message received successfully" });
    } catch (error) {
      console.error("Contact form error:", error);
      res.status(500).json({ error: "Failed to send contact form" });
    }
  });

  // Reservation form submission
  app.post("/api/reservations", async (req, res) => {
    try {
      const { name, email, phone, date, time, guests, specialRequests } = req.body;

      if (!name || !email || !phone || !date || !time || !guests) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      await resend.emails.send({
        from: 'onboarding@resend.dev',
        to: OWNER_EMAIL,
        subject: `New Reservation: ${name} on ${date} at ${time}`,
        html: `
          <h2>New Reservation Request</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Date:</strong> ${date}</p>
          <p><strong>Time:</strong> ${time}</p>
          <p><strong>Guests:</strong> ${guests}</p>
          <p><strong>Special Requests:</strong> ${specialRequests || 'None'}</p>
        `
      });

      console.log(`✅ Reservation email sent for ${name} on ${date} at ${time}`);
      res.json({ success: true, message: "Reservation request received successfully" });
    } catch (error) {
      console.error("Reservation form error:", error);
      res.status(500).json({ error: "Failed to send reservation" });
    }
  });

  // Job application submission with resume upload
  app.post("/api/applications", upload.single('resume'), async (req, res) => {
    try {
      const { name, email, phone, jobTitle, coverLetter } = req.body;
      const resumeFile = req.file;

      if (!name || !email || !phone || !jobTitle) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      if (!resumeFile) {
        return res.status(400).json({ error: "Resume file is required" });
      }

      await resend.emails.send({
        from: 'onboarding@resend.dev',
        to: OWNER_EMAIL,
        subject: `New Job Application: ${name} for ${jobTitle}`,
        html: `
          <h2>New Job Application</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Position:</strong> ${jobTitle}</p>
          <p><strong>Cover Letter:</strong></p>
          <p>${coverLetter || 'Not provided'}</p>
          <p><em>Resume attached: ${resumeFile.originalname}</em></p>
        `,
        attachments: [
          {
            filename: resumeFile.originalname,
            content: resumeFile.buffer,
          }
        ]
      });

      console.log(`✅ Job application email sent from ${name} for ${jobTitle}`);
      res.json({ success: true, message: "Application submitted successfully" });
    } catch (error) {
      console.error("Job application error:", error);
      res.status(500).json({ error: "Failed to submit application" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
