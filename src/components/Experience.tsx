"use client";

import { motion } from "framer-motion";
import { GraduationCap, FolderGit2, Flag } from "lucide-react";
import { timeline } from "@/data/experience";

const typeIcons = {
  education: GraduationCap,
  project: FolderGit2,
  milestone: Flag,
};

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-24 border-t border-border"
      aria-label="Experience and journey"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-sm text-primary mb-2">04 — Journey</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Experience & milestones
          </h2>
          <p className="text-muted max-w-2xl">
            My path as a developer — education, projects, and the milestones
            that shaped how I build software.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div
            className="absolute left-4 sm:left-1/2 sm:-translate-x-px top-0 bottom-0 w-px bg-border"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {timeline.map((item, i) => {
              const Icon = typeIcons[item.type];
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={`${item.year}-${item.title}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className={`relative flex ${
                    isLeft ? "sm:justify-start" : "sm:justify-end"
                  } pl-12 sm:pl-0`}
                >
                  {/* Dot */}
                  <div
                    className="absolute left-4 sm:left-1/2 -translate-x-1/2 top-6 w-3 h-3 rounded-full bg-primary ring-4 ring-background"
                    aria-hidden="true"
                  />

                  <div
                    className={`sm:w-[calc(50%-2rem)] w-full p-6 rounded-xl border border-border bg-surface hover:border-primary/50 transition-colors ${
                      isLeft ? "sm:mr-8" : "sm:ml-8"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <Icon className="w-4 h-4 text-primary" />
                      <span className="font-mono text-xs text-primary">
                        {item.year}
                      </span>
                    </div>
                    <h3 className="font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}