"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Github, ExternalLink, ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    // Focus the dialog for accessibility
    dialogRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-label={`${project.name} project details`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
          aria-hidden="true"
        />

        {/* Dialog */}
        <motion.div
          ref={dialogRef}
          tabIndex={-1}
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.98 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-border bg-surface shadow-2xl outline-none"
        >
          {/* Header */}
          <div className="sticky top-0 flex items-start justify-between gap-4 p-6 border-b border-border bg-surface/95 backdrop-blur-sm">
            <div>
              <p className="font-mono text-xs text-primary mb-1">
                {project.category} • {project.year}
              </p>
              <h3 className="text-2xl font-bold tracking-tight">
                {project.name}
              </h3>
            </div>
            <button
              onClick={onClose}
              aria-label="Close project details"
              className="p-2 text-muted hover:text-text transition-colors rounded-md"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 space-y-8">
            {/* Overview */}
            <section>
              <h4 className="font-mono text-sm text-primary mb-3">Overview</h4>
              <p className="text-muted leading-relaxed">{project.description}</p>
            </section>

            {/* Problem */}
            <section>
              <h4 className="font-mono text-sm text-primary mb-3">Problem</h4>
              <p className="text-muted leading-relaxed">{project.problem}</p>
            </section>

            {/* Solution */}
            <section>
              <h4 className="font-mono text-sm text-primary mb-3">Solution</h4>
              <p className="text-muted leading-relaxed">{project.solution}</p>
            </section>

            {/* Architecture */}
            <section>
              <h4 className="font-mono text-sm text-primary mb-4">Architecture</h4>
              <div className="flex flex-wrap items-center gap-2">
                {project.architecture.map((layer, i) => (
                  <div key={layer} className="flex items-center gap-2">
                    <span className="px-3 py-2 rounded-lg border border-border bg-background/50 font-mono text-xs">
                      {layer}
                    </span>
                    {i < project.architecture.length - 1 && (
                      <ArrowRight className="w-4 h-4 text-primary" />
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Technologies */}
            <section>
              <h4 className="font-mono text-sm text-primary mb-3">
                Technologies
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs rounded-full border border-border bg-background/50"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            {/* Key Features */}
            <section>
              <h4 className="font-mono text-sm text-primary mb-3">
                Key Features
              </h4>
              <ul className="space-y-2">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-muted">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </section>

            {/* Challenges */}
            <section>
              <h4 className="font-mono text-sm text-primary mb-3">Challenges</h4>
              <ul className="space-y-2">
                {project.challenges.map((challenge) => (
                  <li key={challenge} className="flex items-start gap-3 text-muted">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    {challenge}
                  </li>
                ))}
              </ul>
            </section>

            {/* What I Learned */}
            <section>
              <h4 className="font-mono text-sm text-primary mb-3">
                What I Learned
              </h4>
              <ul className="space-y-2">
                {project.learned.map((lesson) => (
                  <li key={lesson} className="flex items-start gap-3 text-muted">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    {lesson}
                  </li>
                ))}
              </ul>
            </section>

            {/* Links */}
            <section className="flex flex-wrap gap-4 pt-2 border-t border-border">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white dark:text-background font-medium rounded-lg hover:opacity-90 transition-opacity"
              >
                <Github className="w-4 h-4" />
                View on GitHub
              </a>
              {project.homepage && (
                <a
                  href={project.homepage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-border text-text font-medium rounded-lg hover:border-primary hover:text-primary transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
              )}
            </section>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}