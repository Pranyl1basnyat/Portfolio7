export interface SkillCategory {
  title: string;
  icon: string;
  skills: { name: string; detail: string }[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    icon: "code",
    skills: [
      { name: "Dart", detail: "Primary language for Flutter development" },
      { name: "Python", detail: "AI/ML, scripting, and backend work" },
      { name: "JavaScript", detail: "Web development and backend logic" },
      { name: "TypeScript", detail: "Typed JavaScript for web projects" },
      { name: "Java", detail: "DSA practice and problem solving" },
    ],
  },
  {
    title: "Frontend / Mobile",
    icon: "smartphone",
    skills: [
      { name: "Flutter", detail: "Cross-platform mobile applications" },
      { name: "HTML", detail: "Semantic web structure" },
      { name: "CSS", detail: "Responsive styling and layout" },
    ],
  },
  {
    title: "Backend & Database",
    icon: "server",
    skills: [
      { name: "Firebase", detail: "Authentication, database, and cloud services" },
      { name: "MongoDB", detail: "NoSQL document database" },
      { name: "REST APIs", detail: "Backend service integration" },
    ],
  },
  {
    title: "AI / ML",
    icon: "brain",
    skills: [
      { name: "Python", detail: "Core language for ML workflows" },
      { name: "Jupyter", detail: "Interactive ML development" },
      { name: "Data Processing", detail: "Working with datasets and predictions" },
    ],
  },
  {
    title: "Tools",
    icon: "wrench",
    skills: [
      { name: "Git", detail: "Version control" },
      { name: "GitHub", detail: "Collaboration and open source" },
      { name: "VS Code", detail: "Primary code editor" },
      { name: "Docker", detail: "Containerization (learning)" },
    ],
  },
];