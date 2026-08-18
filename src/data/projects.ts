export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  architecture: string[];
  technologies: string[];
  features: string[];
  challenges: string[];
  learned: string[];
  github: string;
  homepage?: string;
  featured?: boolean;
  category: "Full-Stack" | "AI/ML" | "Mobile" | "Web";
  year: string;
}

export const projects: Project[] = [
  {
    slug: "flutter-ecommerce-app",
    name: "Flutter E-Commerce App",
    tagline: "Full e-commerce application with a complete backend system.",
    description:
      "A complete e-commerce application built with Flutter featuring a full backend implementation, including product management, user accounts, and order processing.",
    problem:
      "Most e-commerce tutorials only cover the frontend. This project was built to understand the full vertical slice of an e-commerce system — from mobile UI down to database persistence.",
    solution:
      "Built a complete Flutter application with an integrated backend that handles real e-commerce operations, demonstrating the full stack of a production-style application.",
    architecture: ["Flutter App", "API Layer", "Backend Service", "Database"],
    technologies: ["Flutter", "Dart", "Backend API", "Database"],
    features: [
      "Product catalog and browsing",
      "User authentication",
      "Order management",
      "Complete backend integration",
      "State management with Provider",
    ],
    challenges: [
      "Designing the API contract between the Flutter frontend and backend",
      "Managing application state across multiple screens",
      "Handling asynchronous data flows",
    ],
    learned: [
      "How to architect a full-stack application from scratch",
      "The importance of clean API contracts between frontend and backend",
      "Practical state management in a real application",
    ],
    github: "https://github.com/Pranyl1basnyat/Flutter-E-commerce-app-with-complete-backend-",
    featured: true,
    category: "Full-Stack",
    year: "2026",
  },
  {
    slug: "ai-trading-app",
    name: "AI Trading App",
    tagline: "AI-powered application that reads and predicts stock candlesticks.",
    description:
      "An AI application that analyzes stock candlestick patterns and provides predictions, applying machine learning concepts to financial data.",
    problem:
      "Technical analysis of stock charts requires processing large amounts of candlestick data and identifying patterns that are difficult to spot manually.",
    solution:
      "Built an AI application that reads candlestick data and generates predictions, applying machine learning techniques to financial market data.",
    architecture: ["Frontend", "Backend", "ML Model", "Prediction"],
    technologies: ["Python", "AI/ML", "Data Processing"],
    features: [
      "Candlestick data reading",
      "Pattern analysis",
      "Prediction generation",
      "AI model integration",
    ],
    challenges: [
      "Processing financial time-series data",
      "Designing a prediction pipeline",
      "Balancing model complexity with practical use",
    ],
    learned: [
      "How to apply ML to sequential data",
      "The full workflow from data to prediction",
      "The challenges of building AI applications",
    ],
    github: "https://github.com/Pranyl1basnyat/AI-Trading-App",
    category: "AI/ML",
    year: "2026",
  },
  {
    slug: "whatsapp-clone",
    name: "WhatsApp Clone",
    tagline: "Full-stack WhatsApp-style chat application with frontend and backend.",
    description:
      "A WhatsApp-style messaging application built with Flutter, featuring both frontend UI and backend systems for messaging functionality.",
    problem:
      "Real-time messaging requires coordinating a mobile interface, a backend for message routing, and persistent storage for conversations.",
    solution:
      "Implemented a chat application with Flutter covering both the client interface and the supporting backend infrastructure needed for messaging.",
    architecture: ["Flutter App", "Backend", "Message Storage"],
    technologies: ["Flutter", "Dart", "Backend"],
    features: [
      "Chat interface",
      "Conversation management",
      "Backend message handling",
      "Full-stack integration",
    ],
    challenges: [
      "Managing real-time data flow between clients",
      "Designing the message data model",
      "Building a maintainable chat architecture",
    ],
    learned: [
      "How messaging systems are structured end-to-end",
      "Data modeling for chat applications",
      "Coordinating frontend and backend development",
    ],
    github: "https://github.com/Pranyl1basnyat/WhatsApp-clone-",
    category: "Full-Stack",
    year: "2025",
  },
  {
    slug: "jarvish-ai",
    name: "Jarvish AI Assistant",
    tagline: "AI assistant that performs operations through voice commands.",
    description:
      "A voice-command AI assistant capable of performing system operations, demonstrating the integration of speech processing with actionable software behaviors.",
    problem:
      "Interacting with computers through voice requires connecting speech recognition to meaningful actions — bridging natural language and system operations.",
    solution:
      "Developed an AI assistant that listens to voice commands and executes corresponding operations, creating a natural interface for controlling a system.",
    architecture: ["Voice Input", "AI Processing", "Command Execution"],
    technologies: ["AI", "Voice Processing", "Python"],
    features: [
      "Voice command recognition",
      "System operation execution",
      "AI-driven command understanding",
    ],
    challenges: [
      "Converting spoken language into reliable commands",
      "Handling ambiguous voice inputs",
      "Designing the command execution system",
    ],
    learned: [
      "How voice-driven AI systems are architected",
      "The gap between voice input and actionable software",
      "Practical AI application development",
    ],
    github: "https://github.com/Pranyl1basnyat/Jarvish-",
    category: "AI/ML",
    year: "2026",
  },
  {
    slug: "book-it-bot",
    name: "Book-it-Bot",
    tagline: "AI chatbot that reads PDFs and answers questions about their content.",
    description:
      "An AI-powered bot that ingests PDF documents and answers questions based on the extracted content, using Python for document processing and natural language understanding.",
    problem:
      "Extracting answers from long documents is time-consuming. Users need a way to query PDF contents conversationally rather than reading everything.",
    solution:
      "Built a Python-based AI bot that reads PDF documents and responds to user questions with content-grounded answers.",
    architecture: ["User Query", "PDF Processing", "AI Model", "Answer"],
    technologies: ["Python", "PDF Processing", "AI/ML"],
    features: [
      "PDF document ingestion",
      "Content-based Q&A",
      "Natural language responses",
    ],
    challenges: [
      "Extracting clean text from PDFs",
      "Grounding AI answers in document content",
      "Building an efficient query pipeline",
    ],
    learned: [
      "Document processing workflows",
      "Building retrieval-style AI applications",
      "The importance of content grounding in AI answers",
    ],
    github: "https://github.com/Pranyl1basnyat/Book-it-Bot",
    category: "AI/ML",
    year: "2025",
  },
  {
    slug: "instagram-clone",
    name: "Instagram Clone",
    tagline: "Full-stack Flutter social media app with Firebase backend.",
    description:
      "A full-stack Instagram-style social media application built with Flutter and Firebase, implementing core social networking features with a cloud backend.",
    problem:
      "Social media applications require user-generated content, authentication, and real-time data synchronization — a demanding full-stack challenge.",
    solution:
      "Built a Flutter application with Firebase as the backend to implement social media features including content sharing and user interaction.",
    architecture: ["Flutter App", "Firebase Services", "Database"],
    technologies: ["Flutter", "Firebase", "Database"],
    features: [
      "User profiles",
      "Content sharing",
      "Firebase backend integration",
      "Authentication",
    ],
    challenges: [
      "Modeling social data structures",
      "Integrating Firebase with Flutter state management",
      "Handling media uploads and storage",
    ],
    learned: [
      "Building applications on Firebase infrastructure",
      "Social media data modeling",
      "Full-stack development with BaaS services",
    ],
    github: "https://github.com/Pranyl1basnyat/Instagram-clone-",
    category: "Full-Stack",
    year: "2025",
  },
  {
    slug: "medico",
    name: "Medico",
    tagline: "Medical website providing health consultations for remote communities in Nepal.",
    description:
      "A medical web platform designed to provide health consultations to people in remote areas of Nepal, addressing geographic barriers to healthcare access.",
    problem:
      "People in remote regions of Nepal face significant barriers to accessing healthcare consultations due to distance and limited facilities.",
    solution:
      "Developed a web platform that enables remote health consultations, connecting patients with medical guidance digitally.",
    architecture: ["Web Frontend", "Consultation System", "Data Storage"],
    technologies: ["JavaScript", "Web Development", "Healthcare"],
    features: [
      "Remote consultation access",
      "Healthcare-focused platform",
      "Web-based delivery",
    ],
    challenges: [
      "Designing an accessible healthcare interface",
      "Building for users in low-connectivity environments",
      "Structuring health-related data responsibly",
    ],
    learned: [
      "Building applications with social impact",
      "Web development for underserved communities",
      "Designing for real-world constraints",
    ],
    github: "https://github.com/Pranyl1basnyat/Medico",
    category: "Web",
    year: "2025",
  },
  {
    slug: "machine-learning",
    name: "Machine Learning",
    tagline: "Machine learning curriculum from basics to advanced concepts.",
    description:
      "A structured machine learning repository documenting the progression from fundamental concepts to advanced techniques, with hands-on implementations.",
    problem:
      "Learning ML requires a structured path from theory to implementation. This repository captures that journey with organized, practical examples.",
    solution:
      "Created a progressive machine learning repository with notebooks covering concepts from basic to advanced, demonstrating continuous skill development in AI/ML.",
    architecture: ["Notebooks", "ML Concepts", "Practical Implementations"],
    technologies: ["Python", "Jupyter", "ML/AI"],
    features: [
      "Progressive ML curriculum",
      "Hands-on implementations",
      "Documented learning journey",
    ],
    challenges: [
      "Structuring a complex learning path",
      "Implementing ML concepts correctly",
      "Building understanding from fundamentals upward",
    ],
    learned: [
      "Foundational to advanced ML concepts",
      "Data manipulation and model building",
      "The value of structured learning",
    ],
    github: "https://github.com/Pranyl1basnyat/Machine-Learning-",
    category: "AI/ML",
    year: "2026",
  },
];

export const featuredProject = projects.find((p) => p.featured)!;
export const regularProjects = projects.filter((p) => !p.featured);