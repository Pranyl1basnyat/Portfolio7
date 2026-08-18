"use client";

import { motion } from "framer-motion";
import { Github, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}

export default function ProjectCard({
  project,
  index,
  onSelect,
}: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group flex flex-col p-6 rounded-xl border border-border bg-surface hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1 transition-all"
    >
      <div className="flex items-start justify-between mb-4">
        <span className="font-mono text-xs text-primary">
          {project.category} • {project.year}
        </span>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name} on GitHub`}
          className="p-2 text-muted hover:text-text hover:bg-primary/10 hover:scale-110 transition-all rounded-md"
        >
          <Github className="w-4 h-4" />
        </a>
      </div>

      <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
        {project.name}
      </h3>

      <p className="text-sm text-muted leading-relaxed mb-4 flex-grow">
        {project.tagline}
      </p>

      <div className="flex flex-wrap gap-2 mb-5">
        {project.technologies.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="px-2.5 py-1 text-xs rounded-full border border-border bg-background/50"
          >
            {tech}
          </span>
        ))}
      </div>

      <button
        onClick={() => onSelect(project)}
        className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
      >
        View Project Details
        <ArrowUpRight className="w-4 h-4" />
      </button>
    </motion.article>
  );
}