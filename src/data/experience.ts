export interface TimelineItem {
  year: string;
  title: string;
  description: string;
  type: "education" | "project" | "milestone";
}

export const timeline: TimelineItem[] = [
  {
    year: "2026",
    title: "Full-Stack E-Commerce Application",
    description:
      "Built a complete Flutter e-commerce application with an integrated backend — my strongest full-stack project to date.",
    type: "project",
  },
  {
    year: "2026",
    title: "AI Trading App",
    description:
      "Developed an AI application that reads and predicts stock candlestick patterns, applying ML to financial data.",
    type: "project",
  },
  {
    year: "2026",
    title: "Jarvish AI Assistant",
    description:
      "Created a voice-command AI assistant that performs system operations through natural language input.",
    type: "project",
  },
  {
    year: "2026",
    title: "Machine Learning Journey",
    description:
      "Started a structured ML learning path from basics to advanced concepts with hands-on Jupyter notebooks.",
    type: "milestone",
  },
  {
    year: "2025",
    title: "WhatsApp Clone",
    description:
      "Built a full-stack WhatsApp-style chat application with Flutter covering frontend and backend systems.",
    type: "project",
  },
  {
    year: "2025",
    title: "Book-it-Bot",
    description:
      "Developed an AI chatbot that reads PDF documents and answers questions about their content using Python.",
    type: "project",
  },
  {
    year: "2025",
    title: "Medico — Health Platform",
    description:
      "Built a medical website providing health consultations for remote communities in Nepal.",
    type: "project",
  },
  {
    year: "2025",
    title: "Instagram Clone",
    description:
      "Built a full-stack Flutter social media app with Firebase backend, implementing core social features.",
    type: "project",
  },
  {
    year: "2025",
    title: "DSA Practice",
    description:
      "Started solving LeetCode problems in Java to strengthen data structures and algorithms fundamentals.",
    type: "milestone",
  },
  {
    year: "Current",
    title: "Bachelor of Information Technology",
    description:
      "Pursuing my BIT degree at National College of Management and Technical Science (NCMT), focusing on software development and computer science fundamentals.",
    type: "education",
  },
];