"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, FileDown, Terminal, MapPin, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/site";
import Image from "next/image";

const codeLines = [
  { indent: 0, text: "class Developer {", color: "text-purple-400" },
  { indent: 1, text: "final String name = 'Pranil Basnet';", color: "text-emerald-400" },
  { indent: 1, text: "final String role = 'Full-Stack Developer';", color: "text-emerald-400" },
  { indent: 1, text: "final List<String> stack = [", color: "text-emerald-400" },
  { indent: 2, text: "'Flutter', 'Backend', 'AI/ML'", color: "text-sky-400" },
  { indent: 1, text: "];", color: "text-slate-400" },
  { indent: 1, text: "final bool building = true;", color: "text-amber-400" },
  { indent: 0, text: "}", color: "text-slate-400" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="Introduction"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 bg-grid animate-grid-move opacity-40 dark:opacity-20"
        aria-hidden="true"
      />

      {/* Gradient orbs */}
      <div
        className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-primary/15 rounded-full blur-3xl animate-pulse-slow"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl animate-pulse-slow"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-500/5 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {/* Availability badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 mb-6"
            >
              <span className="relative flex w-2 h-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full w-2 h-2 bg-emerald-500" />
              </span>
              <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                Available for opportunities
              </span>
            </motion.div>

            <p className="font-mono text-sm text-primary mb-4 tracking-wider">
              {siteConfig.heroEyebrow}
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-6">
              {siteConfig.heroHeadline}
            </h1>

            <p className="text-lg text-muted mb-8 max-w-xl leading-relaxed">
              {siteConfig.heroSubtext}
            </p>

            <div className="flex items-center gap-2 text-sm text-muted mb-8">
              <MapPin className="w-4 h-4 text-primary" />
              <span>{siteConfig.location}</span>
              <span className="text-border">•</span>
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                IT Student
              </span>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-6 py-3 bg-primary text-white dark:text-background font-medium rounded-lg hover:opacity-90 transition-all hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5"
              >
                View My Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-border text-text font-medium rounded-lg hover:border-primary hover:text-primary hover:-translate-y-0.5 transition-all"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-border text-text font-medium rounded-lg hover:border-sky-500 hover:text-sky-500 hover:-translate-y-0.5 transition-all"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                href="/resume.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 text-muted font-medium rounded-lg hover:text-text transition-colors"
              >
                <FileDown className="w-4 h-4" />
                Download Resume
              </a>
            </div>
          </motion.div>

          {/* Right visual - profile image + code window */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative"
            aria-hidden="true"
          >
            <div className="relative animate-float">
              {/* Profile image with gradient ring */}
              <div className="relative mx-auto w-64 h-64 sm:w-72 sm:h-72 mb-8">
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary via-purple-500 to-pink-500 animate-spin-slow opacity-75 blur-sm" />
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary via-purple-500 to-pink-500 animate-spin-slow" />
                <div className="absolute inset-1.5 rounded-full bg-background" />
                <div className="absolute inset-2.5 rounded-full overflow-hidden">
                  <Image
                    src={siteConfig.profileImage}
                    alt="Pranil Basnet, Full-Stack Flutter Developer from Nepal"
                    fill
                    sizes="(max-width: 768px) 256px, 288px"
                    className="object-cover"
                    priority
                  />
                </div>
                {/* Floating badges */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2, duration: 0.4 }}
                  className="absolute -right-4 top-8 px-4 py-2 rounded-lg bg-surface border border-border shadow-lg"
                >
                  <p className="font-mono text-xs text-primary">
                    <span className="text-emerald-400">✓</span> Flutter
                  </p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.4, duration: 0.4 }}
                  className="absolute -left-4 bottom-8 px-4 py-2 rounded-lg bg-surface border border-border shadow-lg"
                >
                  <p className="font-mono text-xs text-primary">
                    <span className="text-sky-400">⚡</span> Backend
                  </p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.6, duration: 0.4 }}
                  className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-4 py-2 rounded-lg bg-surface border border-border shadow-lg"
                >
                  <p className="font-mono text-xs text-primary">
                    <span className="text-purple-400">✦</span> AI/ML
                  </p>
                </motion.div>
              </div>

              {/* Code window */}
              <div className="rounded-xl border border-border bg-surface shadow-2xl overflow-hidden">
                {/* Window header */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-background/50">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <div className="ml-4 flex items-center gap-2 font-mono text-xs text-muted">
                    <Terminal className="w-3.5 h-3.5" />
                    developer.dart
                  </div>
                </div>

                {/* Code content */}
                <div className="p-6 font-mono text-sm leading-7">
                  {codeLines.map((line, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + i * 0.15, duration: 0.3 }}
                      className={line.color}
                      style={{ paddingLeft: `${line.indent * 1.5}rem` }}
                    >
                      {line.text}
                    </motion.div>
                  ))}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.8 }}
                    className="text-primary"
                  >
                    <span className="text-muted">$</span> flutter run
                    <span className="animate-blink">▊</span>
                  </motion.div>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2, duration: 0.4 }}
                className="absolute -bottom-4 -left-4 px-4 py-2 rounded-lg bg-surface border border-border shadow-lg"
              >
                <p className="font-mono text-xs text-primary">
                  <span className="text-emerald-400">✓</span> Full-stack ready
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}