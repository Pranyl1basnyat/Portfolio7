"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { regularProjects, type Project } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 border-t border-border" aria-label="Projects">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-sm text-primary mb-2">03 — Projects</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Selected work
          </h2>
          <p className="text-muted max-w-2xl">
            Real applications I've built — full-stack systems, mobile apps, and
            AI experiments. Each project represents a problem I wanted to solve
            and the engineering required to solve it.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {regularProjects.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={i}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}