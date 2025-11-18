import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import { getUncachableResendClient } from "./resend";

const contactFormSchema = z.object({
  parentName: z.string().min(1, "Parent/Guardian name is required"),
  childAge: z.string().optional(),
  phone: z.string().min(10, "Phone number is required"),
  email: z.string().email("Valid email is required"),
  message: z.string().optional(),
});

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = contactFormSchema.parse(req.body);
      
      const { client, fromEmail } = await getUncachableResendClient();
      
      const emailHtml = `
        <h2>New Contact Form Submission - Giggles Grove Daycare</h2>
        <p><strong>Parent/Guardian Name:</strong> ${validatedData.parentName}</p>
        ${validatedData.childAge ? `<p><strong>Child's Age:</strong> ${validatedData.childAge}</p>` : ''}
        <p><strong>Phone Number:</strong> ${validatedData.phone}</p>
        <p><strong>Email Address:</strong> ${validatedData.email}</p>
        ${validatedData.message ? `<p><strong>Message:</strong></p><p>${validatedData.message}</p>` : ''}
      `;
      
      await client.emails.send({
        from: fromEmail,
        to: 'vanducarina@gmail.com',
        subject: 'New Contact Form Submission - Giggles Grove',
        html: emailHtml,
      });
      
      res.json({ success: true, message: "Contact form submitted successfully" });
    } catch (error) {
      console.error("Error processing contact form:", error);
      res.status(400).json({ 
        success: false, 
        message: error instanceof z.ZodError ? "Invalid form data" : "Failed to send message" 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
