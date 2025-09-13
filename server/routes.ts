import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema } from "@shared/schema";
import { z } from "zod";
import OpenAI from "openai";
import { systemPrompt } from "../client/src/lib/knowledge-base";

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission
  app.post("/api/contacts", async (req, res) => {
    try {
      const contactData = insertContactSchema.parse(req.body);
      const contact = await storage.createContact(contactData);
      res.json({ success: true, contact });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid contact data", 
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Failed to submit contact form" 
        });
      }
    }
  });

  // Get all contacts (for admin purposes)
  app.get("/api/contacts", async (req, res) => {
    try {
      const contacts = await storage.getAllContacts();
      res.json(contacts);
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Failed to fetch contacts" 
      });
    }
  });

  // Get all case studies
  app.get("/api/case-studies", async (req, res) => {
    try {
      const caseStudies = await storage.getAllCaseStudies();
      res.json(caseStudies);
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Failed to fetch case studies" 
      });
    }
  });

  // Get case study by ID
  app.get("/api/case-studies/:id", async (req, res) => {
    try {
      const caseStudy = await storage.getCaseStudyById(req.params.id);
      if (!caseStudy) {
        res.status(404).json({ 
          success: false, 
          message: "Case study not found" 
        });
        return;
      }
      res.json(caseStudy);
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Failed to fetch case study" 
      });
    }
  });

  // Get all personal projects
  app.get("/api/personal-projects", async (req, res) => {
    try {
      const projects = await storage.getAllPersonalProjects();
      res.json(projects);
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Failed to fetch personal projects" 
      });
    }
  });

  // Get personal project by ID
  app.get("/api/personal-projects/:id", async (req, res) => {
    try {
      const project = await storage.getPersonalProjectById(req.params.id);
      if (!project) {
        res.status(404).json({ 
          success: false, 
          message: "Personal project not found" 
        });
        return;
      }
      res.json(project);
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Failed to fetch personal project" 
      });
    }
  });

  // Chat endpoint for AI assistant
  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body;
      
      if (!message || typeof message !== 'string') {
        res.status(400).json({ 
          success: false, 
          message: "Message is required and must be a string" 
        });
        return;
      }

      // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
      const completion = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [
          {
            role: "system",
            content: systemPrompt
          },
          {
            role: "user", 
            content: message
          }
        ],
        max_completion_tokens: 300
      });

      const response = completion.choices[0]?.message?.content || "Sorry, I couldn't find that information, but you can mail Rajesh at mail.rajeshd1311@gmail.com or send a message on LinkedIn (https://www.linkedin.com/in/rajesh-dutta-aipm1311/) and he will reply back.";

      res.json({ 
        success: true, 
        response 
      });
    } catch (error) {
      console.error("Chat API error:", error);
      res.status(500).json({ 
        success: false, 
        response: "Sorry, I couldn't find that information, but you can mail Rajesh at mail.rajeshd1311@gmail.com or send a message on LinkedIn (https://www.linkedin.com/in/rajesh-dutta-aipm1311/) and he will reply back." 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
