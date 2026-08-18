"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";

const workflow = [
  "Idea",
  "Requirements",
  "Architecture",
  "Development",
  "Testing",
  "Deployment",
  "Iteration",
];

export default function Engineering() {
  return (
    <section className="py-24 border-t border-border" aria-label="How I build">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-sm text-primary mb-2">How I Build</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Engineering principles
          </h2>
        </motion.div>

        {/* Workflow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-12 p-6 rounded-xl border border-border bg-surface"
        >
          <p className="font-mono text-xs text-primary mb-4">WORKFLOW</p>
          <div className="flex flex-wrap items-center gap-2">
            {workflow.map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <span className="px-3 py-1.5 rounded-lg border border-border bg-background/50 text-sm">
                  {step}
                </span>
                {i < workflow.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-primary" />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Principles */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {siteConfig.engineeringPrinciples.map((principle, i) => (
            <motion.div
              key={principle.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-6 rounded-xl border border-border bg-surface hover:border-primary/50 transition-colors"
            >
              <p className="font-mono text-xs text-primary mb-3">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="font-semibold mb-2">{principle.title}</h3>
              <p className="text-sm text-muted leading-relaxed">
                {principle.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}