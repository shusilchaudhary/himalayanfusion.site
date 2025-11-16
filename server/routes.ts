import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import multer from 'multer';

const OWNER_EMAIL = 'robotbylard@gmail.com';

// Configure multer for resume uploads
const resumeStorage = multer.diskStorage({
  destination: async (req, file, cb) => {
    const uploadDir = join(process.cwd(), 'submissions', 'resumes');
    await mkdir(uploadDir, { recursive: true });
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const ext = file.originalname.split('.').pop();
    cb(null, `resume_${timestamp}.${ext}`);
  }
});

const upload = multer({ 
  storage: resumeStorage,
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

// Save form submissions to file
async function saveSubmission(type: 'contact' | 'reservation' | 'application', data: any) {
  try {
    const submissionsDir = join(process.cwd(), 'submissions');
    await mkdir(submissionsDir, { recursive: true });
    
    const timestamp = new Date().toISOString();
    const filename = `${type}_${timestamp.replace(/[:.]/g, '-')}.json`;
    const filepath = join(submissionsDir, filename);
    
    const submission = {
      type,
      timestamp,
      data
    };
    
    await writeFile(filepath, JSON.stringify(submission, null, 2));
    console.log(`✅ Saved ${type} submission to ${filename}`);
    return true;
  } catch (error) {
    console.error('Error saving submission:', error);
    throw error;
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, phone, subject, message } = req.body;

      if (!name || !email || !message) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      // Save submission to file
      await saveSubmission('contact', { name, email, phone, subject, message });

      console.log(`✅ Contact form submission from ${name} (${email})`);

      res.json({ success: true, message: "Message received successfully" });
    } catch (error) {
      console.error("Contact form error:", error);
      res.status(500).json({ error: "Failed to save contact form" });
    }
  });

  // Reservation form submission
  app.post("/api/reservations", async (req, res) => {
    try {
      const { name, email, phone, date, time, guests, specialRequests } = req.body;

      if (!name || !email || !phone || !date || !time || !guests) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      // Save submission to file
      await saveSubmission('reservation', { name, email, phone, date, time, guests, specialRequests });

      console.log(`✅ Reservation request from ${name} for ${date} at ${time}`);

      res.json({ success: true, message: "Reservation request received successfully" });
    } catch (error) {
      console.error("Reservation form error:", error);
      res.status(500).json({ error: "Failed to save reservation" });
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

      const applicationData = {
        name,
        email,
        phone,
        jobTitle,
        coverLetter: coverLetter || '',
        resumeFilename: resumeFile.filename,
        resumePath: resumeFile.path,
        resumeOriginalName: resumeFile.originalname
      };

      // Save application data to file
      await saveSubmission('application', applicationData);

      console.log(`✅ Job application from ${name} for ${jobTitle} position`);

      res.json({ success: true, message: "Application submitted successfully" });
    } catch (error) {
      console.error("Job application error:", error);
      res.status(500).json({ error: "Failed to submit application" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
