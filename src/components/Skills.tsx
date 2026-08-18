"use client";

import { motion } from "framer-motion";
import { Code, Smartphone, Server, Brain, Wrench } from "lucide-react";
import { skillCategories } from "@/data/skills";

const iconMap = {
  code: Code,
  smartphone: Smartphone,
  server: Server,
  brain: Brain,
  wrench: Wrench,
};

const gradientMap = {
  code: "from-indigo-500/20 to-purple-500/20",
  smartphone: "from-emerald-500/20 to-teal-500/20",
  server: "from-sky-500/20 to-blue-500/20",
  brain: "from-pink-500/20 to-rose-500/20",
  wrench: "from-amber-500/20 to-orange-500/20",
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 border-t border-border" aria-label="Skills">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono text-sm text-primary mb-2">02 — Skills</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Technologies I work with
          </h2>
          <p className="text-muted max-w-2xl mb-12">
            The tools and technologies I use to build complete applications —
            from mobile interfaces to backend systems and intelligent features.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillCategories.map((category, i) => {
            const Icon = iconMap[category.icon as keyof typeof iconMap];
            const gradient = gradientMap[category.icon as keyof typeof gradientMap];
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative p-6 rounded-xl border border-border bg-surface hover:border-primary/50 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10 overflow-hidden"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-100 transition-opacity`}
                  aria-hidden="true"
                />
                <div className="relative">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-semibold">{category.title}</h3>
                  </div>
                  <ul className="space-y-3">
                    {category.skills.map((skill) => (
                      <li key={skill.name} className="group/skill">
                        <p className="font-medium text-sm">{skill.name}</p>
                        <p className="text-xs text-muted mt-0.5">
                          {skill.detail}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}