import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { Resend } from 'resend';

const OWNER_EMAIL = 'shusilchy2024@gmail.com';

async function getResendCredentials() {
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  const connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=resend',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  if (!connectionSettings || (!connectionSettings.settings.api_key)) {
    throw new Error('Resend not connected');
  }
  return {
    apiKey: connectionSettings.settings.api_key, 
    fromEmail: connectionSettings.settings.from_email
  };
}

async function getResendClient() {
  const { apiKey, fromEmail } = await getResendCredentials();
  return {
    client: new Resend(apiKey),
    fromEmail: fromEmail || 'onboarding@resend.dev'
  };
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, subject, message } = req.body;

      if (!name || !email || !message) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      const { client: resend, fromEmail } = await getResendClient();

      const result = await resend.emails.send({
        from: `Himalayan Fusion Website <${fromEmail}>`,
        to: OWNER_EMAIL,
        subject: `Contact Form: ${subject || 'No Subject'}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Subject:</strong> ${subject || 'N/A'}</p>
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, '<br>')}</p>
          <hr>
          <p style="color: #666; font-size: 12px;">Sent from Himalayan Fusion Restaurant website</p>
        `,
      });

      console.log('Resend API response:', result);

      if (result.error) {
        console.error('Resend API error:', result.error);
        throw new Error(result.error.message || 'Failed to send email via Resend');
      }

      res.json({ success: true, message: "Email sent successfully", emailId: result.data?.id });
    } catch (error) {
      console.error("Contact form error:", error);
      res.status(500).json({ error: "Failed to send email" });
    }
  });

  // Reservation form submission
  app.post("/api/reservations", async (req, res) => {
    try {
      const { name, email, phone, date, time, guests, specialRequests } = req.body;

      if (!name || !email || !phone || !date || !time || !guests) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      const { client: resend, fromEmail } = await getResendClient();

      const result = await resend.emails.send({
        from: `Himalayan Fusion Website <${fromEmail}>`,
        to: OWNER_EMAIL,
        subject: `New Reservation: ${name} - ${date} at ${time}`,
        html: `
          <h2>New Reservation Request</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Date:</strong> ${date}</p>
          <p><strong>Time:</strong> ${time}</p>
          <p><strong>Number of Guests:</strong> ${guests}</p>
          ${specialRequests ? `<p><strong>Special Requests:</strong></p><p>${specialRequests.replace(/\n/g, '<br>')}</p>` : ''}
          <hr>
          <p style="color: #666; font-size: 12px;">Sent from Himalayan Fusion Restaurant website</p>
        `,
      });

      console.log('Resend API response:', result);

      if (result.error) {
        console.error('Resend API error:', result.error);
        throw new Error(result.error.message || 'Failed to send email via Resend');
      }

      res.json({ success: true, message: "Reservation request sent successfully", emailId: result.data?.id });
    } catch (error) {
      console.error("Reservation form error:", error);
      res.status(500).json({ error: "Failed to send reservation request" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
