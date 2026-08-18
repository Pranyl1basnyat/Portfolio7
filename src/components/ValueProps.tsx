"use client";

import { motion } from "framer-motion";
import { Layers, Smartphone, Server, Brain } from "lucide-react";
import { siteConfig } from "@/data/site";

const iconMap = {
  layers: Layers,
  smartphone: Smartphone,
  server: Server,
  brain: Brain,
};

const gradientMap = {
  layers: "from-indigo-500/20 to-purple-500/20",
  smartphone: "from-emerald-500/20 to-teal-500/20",
  server: "from-sky-500/20 to-blue-500/20",
  brain: "from-pink-500/20 to-rose-500/20",
};

export default function ValueProps() {
  return (
    <section className="relative py-16 border-b border-border" aria-label="What I do">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {siteConfig.valueProps.map((prop, i) => {
            const Icon = iconMap[prop.icon as keyof typeof iconMap];
            const gradient = gradientMap[prop.icon as keyof typeof gradientMap];
            return (
              <motion.div
                key={prop.title}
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
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{prop.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {prop.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}