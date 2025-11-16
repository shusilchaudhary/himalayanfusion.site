import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';

const OWNER_EMAIL = 'robotbylard@gmail.com';

// Save form submissions to file
async function saveSubmission(type: 'contact' | 'reservation', data: any) {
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

  const httpServer = createServer(app);

  return httpServer;
}
