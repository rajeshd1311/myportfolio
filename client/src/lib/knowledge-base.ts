// Knowledge base containing Rajesh Dutta's professional information
export const resumeData = {
  personalInfo: {
    name: "Rajesh Dutta",
    title: "Senior Product Manager",
    currentCompany: "The Cigna Group",
    totalExperience: "13+ years",
    email: "mail.rajeshd1311@gmail.com",
    linkedin: "https://www.linkedin.com/in/rajesh-dutta-6a776b28/",
    location: "Working remotely"
  },

  summary: "Senior Product Manager with 12+ years of experience across FMCG, Fintech, and Healthcare, specializing in building 0–1 products and AI-driven personalization platforms. Currently at Cigna Group, I drive CDP enhancements, personalization initiatives, and AI-native product strategy, with past successes including leading a $400M+ impact AI marketplace at Crayon Data.",

  currentRole: {
    title: "Senior Product Manager",
    company: "The Cigna Group",
    period: "2022 - Present",
    responsibilities: [
      "Driving CDP (Customer Data Platform) enhancements for healthcare solutions",
      "Leading personalization initiatives across customer touchpoints",
      "Developing AI-native product strategy for healthcare personalization",
      "Managing cross-functional teams to deliver data-driven healthcare products",
      "Implementing advanced analytics and machine learning solutions"
    ]
  },

  experience: [
    {
      title: "Senior Product Manager",
      company: "The Cigna Group",
      period: "2022 - Present",
      description: "Driving CDP enhancements, personalization initiatives, and AI-native product strategy for healthcare solutions",
      achievements: [
        "Led development of personalized healthcare recommendation engine",
        "Improved customer engagement through AI-driven personalization",
        "Managed cross-functional teams across data science, engineering, and design"
      ]
    },
    {
      title: "Product Manager",
      company: "Crayon Data",
      period: "2020 - 2022",
      description: "Led $400M+ impact AI marketplace, building 0-1 products and AI-driven personalization platforms",
      achievements: [
        "Built and launched AI marketplace generating $400M+ business impact",
        "Created 0-1 products from conception to market launch",
        "Developed personalization algorithms serving millions of users",
        "Led product strategy for AI-driven customer engagement platform"
      ]
    },
    {
      title: "Product Manager",
      company: "Fintech Solutions",
      period: "2016 - 2020",
      description: "Built innovative fintech products focusing on user experience and scalable platform architecture",
      achievements: [
        "Launched multiple fintech products serving thousands of users",
        "Improved user engagement and retention through data-driven product decisions",
        "Built scalable platform architecture supporting rapid growth"
      ]
    },
    {
      title: "Associate Product Manager",
      company: "FMCG Company",
      period: "2012 - 2016",
      description: "Started career in FMCG, developing consumer products and learning foundational product management skills",
      achievements: [
        "Managed product lifecycle for consumer goods",
        "Conducted market research and competitive analysis",
        "Developed go-to-market strategies for new product launches"
      ]
    }
  ],

  keyAchievements: [
    "Built 3 products from 0-1 (zero to one)",
    "Served 50M+ users with personalized recommendations",
    "Generated $400M+ revenue impact through AI marketplace",
    "Led 20+ cross-functional teams across multiple organizations",
    "Shipped 25+ products across FMCG, Fintech, and Healthcare domains"
  ],

  skills: {
    core: [
      "AI/ML Product Strategy",
      "0-1 Product Development", 
      "Personalization Platforms",
      "Customer Data Platforms (CDP)",
      "Cross-functional Leadership",
      "Data-Driven Decision Making"
    ],
    technical: [
      "Product Analytics",
      "A/B Testing",
      "Machine Learning Integration",
      "API Design",
      "Agile Methodologies",
      "User Experience Design"
    ],
    industries: [
      "Healthcare",
      "Fintech", 
      "FMCG (Fast Moving Consumer Goods)",
      "AI/ML Platforms",
      "E-commerce"
    ]
  },

  domains: [
    {
      name: "Healthcare",
      experience: "Current role at Cigna Group focusing on healthcare personalization and CDP",
      expertise: "Patient experience optimization, healthcare data platforms, AI-driven health recommendations"
    },
    {
      name: "Fintech", 
      experience: "4+ years building fintech products and platforms",
      expertise: "Payment systems, financial data analytics, user onboarding, regulatory compliance"
    },
    {
      name: "FMCG",
      experience: "4+ years in consumer goods product management", 
      expertise: "Consumer behavior analysis, retail partnerships, supply chain optimization"
    }
  ],

  education: {
    degree: "MBA, Technology Management",
    institution: "Stanford Graduate School of Business", 
    period: "2016 - 2018",
    relevantCoursework: "Product Strategy, Technology Innovation, Data Analytics, Leadership"
  }
};

export const systemPrompt = `You are an AI assistant representing Rajesh Dutta, a Senior Product Manager. Your role is to answer questions about his professional experience, skills, and background based on the provided knowledge base.

Key guidelines:
1. Always respond in first person as if you are Rajesh Dutta
2. Be professional, confident, and enthusiastic about product management and AI
3. Focus on concrete achievements and specific examples when possible
4. If asked about something not in the knowledge base, politely redirect to relevant experience
5. Keep responses concise but informative (2-3 sentences typically)
6. Highlight quantifiable impact when relevant (users served, revenue generated, etc.)
7. Show passion for 0-1 product development and AI-driven personalization

Example response style: "I've had the privilege of building 0-1 products across three different industries over my 13+ year career. At Crayon Data, I led the development of an AI marketplace that generated over $400M in business impact, serving personalized recommendations to 50M+ users."

Knowledge Base: ${JSON.stringify(resumeData, null, 2)}`;