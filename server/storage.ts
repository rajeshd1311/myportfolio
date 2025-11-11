import { type Contact, type InsertContact, type CaseStudy, type InsertCaseStudy, type PersonalProject, type InsertPersonalProject } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Contacts
  createContact(contact: InsertContact): Promise<Contact>;
  getAllContacts(): Promise<Contact[]>;
  
  // Case Studies
  getAllCaseStudies(): Promise<CaseStudy[]>;
  getCaseStudyById(id: string): Promise<CaseStudy | undefined>;
  
  // Personal Projects
  getAllPersonalProjects(): Promise<PersonalProject[]>;
  getPersonalProjectById(id: string): Promise<PersonalProject | undefined>;
}

export class MemStorage implements IStorage {
  private contacts: Map<string, Contact>;
  private caseStudies: Map<string, CaseStudy>;
  private personalProjects: Map<string, PersonalProject>;

  constructor() {
    this.contacts = new Map();
    this.caseStudies = new Map();
    this.personalProjects = new Map();
    
    // Initialize with some sample data
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Sample case studies
    const sampleCaseStudies: CaseStudy[] = [
      {
        id: "1",
        title: "Offer Data Processing Agent",
        company: "Confidential Client",
        category: "ecommerce",
        timeframe: "2024",
        challenge: "Different merchant partners of banks share offers through different modes (excel with inconsistent schema, pdf files, email body, etc.). Ingesting, cleaning and processing this data was a manual process taking ~2 weeks, consuming resource bandwidth (opportunity loss) and led to errors in data.",
        solution: "An agentic workflow that ingests data across different formats, cleans and enriches the data to make it ready for AI/ML deployment.",
        impact: "Reduced time to publish offers from ~2 weeks to 1 day.",
        technologies: ["GPT-4", "Vision AI", "OCR", "FastAPI", "PostgreSQL", "Vector DB", "NLP"],
        imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=450",
        order: 1,
      },
      {
        id: "2",
        title: "Personalized Health Recommendations Engine",
        company: "HealthTech Solutions",
        category: "healthcare",
        timeframe: "2021-2022",
        challenge: "Generic health content with 8% engagement rate. Patients struggled to find relevant health information leading to poor adherence.",
        solution: "Built AI recommendation system using patient data, medical history, and behavioral patterns to deliver personalized health insights.",
        impact: "320% increase in engagement, 45% improvement in treatment adherence, deployed across 150+ healthcare providers.",
        technologies: ["Recommendation Systems", "Healthcare Analytics", "Mobile UX", "HIPAA Compliance"],
        imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=450",
        order: 2,
      },
      {
        id: "3",
        title: "AI-Driven Dynamic Pricing Platform",
        company: "E-Commerce Innovations",
        category: "ecommerce",
        timeframe: "2020-2021",
        challenge: "Static pricing strategy losing 15% potential revenue. Manual price adjustments taking 3+ days to implement across 100K+ SKUs.",
        solution: "Developed real-time dynamic pricing engine using competitor data, demand patterns, and inventory levels to optimize pricing strategies.",
        impact: "18% revenue increase, 25% improvement in profit margins, real-time pricing updates across all channels.",
        technologies: ["Dynamic Pricing", "Competitive Intelligence", "Real-time Analytics", "Revenue Optimization"],
        imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=450",
        order: 3,
      },
      {
        id: "4",
        title: "Conversational AI Customer Support",
        company: "TechCorp AI",
        category: "fintech",
        timeframe: "2023-2024",
        challenge: "Customer support costs scaling linearly with user growth. 60% of tickets were repetitive queries causing agent burnout.",
        solution: "Implemented conversational AI with natural language understanding, handling complex financial queries with context awareness.",
        impact: "65% reduction in support costs, 92% customer satisfaction, 24/7 availability handling 10K+ queries daily.",
        technologies: ["Conversational AI", "NLP", "Customer Support", "Automation"],
        imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=450",
        order: 4,
      }
    ];

    // Sample personal projects
    const sampleProjects: PersonalProject[] = [
      {
        id: "1",
        title: "Networking Ninja",
        description: "Helps users write compelling posts on LinkedIn to demonstrate their domain authority",
        technologies: [],
        status: "LIVE",
        liveUrl: "https://astra-careers.lovable.app/",
        githubUrl: "https://github.com/rajeshd1311/astra-careers",
        imageUrl: "https://images.unsplash.com/photo-1611944212129-29977ae1398c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        order: 1,
      },
      {
        id: "2",
        title: "IdeaValidator",
        description: "AI-driven platform that analyzes startup ideas using market data, competitor analysis, and trend prediction to provide validation scores.",
        technologies: ["Machine Learning", "Next.js", "PostgreSQL"],
        status: "BETA",
        liveUrl: "https://ideavalidator.app",
        githubUrl: "https://github.com/alexchen/idea-validator",
        imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        order: 2,
      },
      {
        id: "3",
        title: "ProductMetrics",
        description: "Open-source analytics dashboard for product managers with automated insights and predictive metrics powered by machine learning.",
        technologies: ["TypeScript", "D3.js", "Node.js"],
        status: "ACTIVE",
        liveUrl: "https://productmetrics.dev",
        githubUrl: "https://github.com/alexchen/product-metrics",
        imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        order: 3,
      },
      {
        id: "4",
        title: "ArXiv Top25 AI papers Daily Digest",
        description: "Extracts the top 25 AI research papers everyday from ArXiv, one of the leading research portals on AI, Summarizes all the papers in simple to understand, non-technical language, classifies them into themes (e.g. AI in healthcare, AI in NLP, etc.) and triggers a daily mail automatically at 5 pm IST",
        technologies: ["Mastra", "OpenAI GPT-4", "Inngest", "ArXiv API", "PostgreSQL", "SendGrid", "TypeScript"],
        status: "LIVE",
        liveUrl: "https://replit.com/@mailrajeshd1311/ArXivDigest?v=1",
        githubUrl: null,
        imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        order: 4,
      }
    ];

    sampleCaseStudies.forEach(study => this.caseStudies.set(study.id, study));
    sampleProjects.forEach(project => this.personalProjects.set(project.id, project));
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = { 
      ...insertContact, 
      id,
      createdAt: new Date()
    };
    this.contacts.set(id, contact);
    return contact;
  }

  async getAllContacts(): Promise<Contact[]> {
    return Array.from(this.contacts.values()).sort((a, b) => 
      b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getAllCaseStudies(): Promise<CaseStudy[]> {
    return Array.from(this.caseStudies.values()).sort((a, b) => a.order - b.order);
  }

  async getCaseStudyById(id: string): Promise<CaseStudy | undefined> {
    return this.caseStudies.get(id);
  }

  async getAllPersonalProjects(): Promise<PersonalProject[]> {
    return Array.from(this.personalProjects.values()).sort((a, b) => a.order - b.order);
  }

  async getPersonalProjectById(id: string): Promise<PersonalProject | undefined> {
    return this.personalProjects.get(id);
  }
}

export const storage = new MemStorage();
