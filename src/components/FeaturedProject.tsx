"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github } from "lucide-react";
import { featuredProject } from "@/data/projects";

export default function FeaturedProject() {
  const project = featuredProject;

  return (
    <section className="py-24" aria-label="Featured project">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-sm text-primary mb-2">Featured Project</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            {project.name}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-border bg-surface overflow-hidden hover:shadow-xl hover:shadow-primary/10 transition-shadow"
        >
          <div className="grid lg:grid-cols-2">
            {/* Visual side */}
            <div className="relative min-h-[300px] bg-gradient-to-br from-primary/5 via-background/50 to-purple-500/5 border-b lg:border-b-0 lg:border-r border-border p-8 flex items-center justify-center">
              <div className="w-full max-w-sm">
                {/* Architecture diagram */}
                <div className="space-y-3">
                  {project.architecture.map((layer, i) => (
                    <motion.div
                      key={layer}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15, duration: 0.4 }}
                      className="flex items-center gap-3"
                    >
                      <div className="flex-1 px-4 py-3 rounded-lg border border-border bg-surface font-mono text-sm text-center">
                        {layer}
                      </div>
                      {i < project.architecture.length - 1 && (
                        <ArrowRight className="w-4 h-4 text-primary shrink-0" />
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Content side */}
            <div className="p-8 lg:p-10">
              <p className="text-muted mb-4">{project.tagline}</p>
              <p className="text-muted leading-relaxed mb-6">
                {project.description}
              </p>

              <div className="mb-6">
                <p className="font-mono text-xs text-primary mb-3">
                  BUILT WITH
                </p>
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
              </div>

              <div className="flex flex-wrap gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white dark:text-background font-medium rounded-lg hover:opacity-90 hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5 transition-all"
                >
                  <Github className="w-4 h-4" />
                  View on GitHub
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-border text-text font-medium rounded-lg hover:border-primary hover:text-primary transition-colors"
                >
                  View Project Details
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}