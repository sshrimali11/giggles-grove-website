import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import { getUncachableResendClient } from "./resend";
import QRCode from "qrcode";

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
      
      // Generate QR code for the website
      const websiteUrl = 'https://gigglesgrove.com';
      const qrCodeDataUrl = await QRCode.toDataURL(websiteUrl, {
        width: 200,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      });
      
      const emailHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px;">
          <h2 style="color: #333;">New Contact Form Submission - Giggles Grove Daycare</h2>
          <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Parent/Guardian Name:</strong> ${validatedData.parentName}</p>
            ${validatedData.childAge ? `<p><strong>Child's Age:</strong> ${validatedData.childAge}</p>` : ''}
            <p><strong>Phone Number:</strong> ${validatedData.phone}</p>
            <p><strong>Email Address:</strong> ${validatedData.email}</p>
            ${validatedData.message ? `<p><strong>Message:</strong></p><p>${validatedData.message}</p>` : ''}
          </div>
          
          <div style="text-align: center; margin-top: 30px; padding: 20px; background-color: #f0f0f0; border-radius: 8px;">
            <h3 style="color: #333; margin-bottom: 10px;">Visit Giggles Grove</h3>
            <p style="margin: 10px 0; color: #666;">Scan this QR code to visit our website:</p>
            <img src="${qrCodeDataUrl}" alt="QR Code for Giggles Grove website" style="display: block; margin: 15px auto; border: 2px solid #ddd; padding: 10px; background: white; border-radius: 8px;" />
            <p style="margin: 10px 0;">
              <a href="${websiteUrl}" style="color: #ff6b35; text-decoration: none; font-weight: bold;">${websiteUrl}</a>
            </p>
            <p style="margin-top: 20px; font-size: 14px; color: #666;">
              <strong>Location:</strong> 1130 West Jefferson Street, Suite B & C<br>
              Franklin, IN 46131
            </p>
          </div>
        </div>
      `;
      
      await client.emails.send({
        from: fromEmail,
        to: 'gigglesgrovecorp@gmail.com',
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
