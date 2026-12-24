"use client";

import { motion } from "framer-motion";
import { GraduationCap, Sparkles, MapPin, Code2, Rocket } from "lucide-react";
import { siteConfig } from "@/data/site";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-24" aria-label="About">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono text-sm text-primary mb-2">01 — About</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-8">
            Building toward professional full-stack engineering
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4 text-muted leading-relaxed"
          >
            <p>
              I'm a Bachelor of Information Technology student at{" "}
              <span className="text-text font-medium">
                {siteConfig.education.institution}
              </span>
              , where I've been building real applications that go beyond
              classroom exercises.
            </p>
            <p>
              My focus is full-stack development — building complete products
              with Flutter for mobile, backend systems for APIs and data, and
              increasingly integrating AI/ML into practical applications.
            </p>
            <p>
              I believe in learning by building. Every project on my GitHub is
              an attempt to solve a real problem, understand a system deeply,
              and ship something that works.
            </p>

            <div className="flex items-start gap-3 pt-4 p-4 rounded-xl border border-border bg-surface">
              <GraduationCap className="w-5 h-5 text-primary mt-1 shrink-0" />
              <div>
                <p className="font-semibold text-text">
                  {siteConfig.education.degree}
                </p>
                <p className="text-sm">{siteConfig.education.institution}</p>
                <p className="text-sm text-primary">
                  {siteConfig.education.status}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-muted pt-2">
              <MapPin className="w-4 h-4 text-primary" />
              <span>Based in {siteConfig.location}</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4"
          >
            {/* Profile image card */}
            <div className="p-6 rounded-xl border border-border bg-surface">
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-16 h-16 rounded-full overflow-hidden ring-2 ring-primary/30">
                  <Image
                    src={siteConfig.profileImage}
                    alt="Pranil Basnet, Full-Stack Flutter Developer from Nepal"
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold text-text">{siteConfig.name}</p>
                  <p className="text-sm text-muted">{siteConfig.role}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="w-5 h-5 text-primary" />
                <h3 className="font-semibold">Currently building</h3>
              </div>
              <ul className="space-y-3">
                {siteConfig.currentlyBuilding.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-muted"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-border bg-surface text-center">
                <Code2 className="w-5 h-5 text-primary mx-auto mb-2" />
                <p className="font-bold text-2xl text-text">Full-Stack</p>
                <p className="text-xs text-muted">Developer</p>
              </div>
              <div className="p-4 rounded-xl border border-border bg-surface text-center">
                <Rocket className="w-5 h-5 text-primary mx-auto mb-2" />
                <p className="font-bold text-2xl text-text">AI/ML</p>
                <p className="text-xs text-muted">Enthusiast</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}