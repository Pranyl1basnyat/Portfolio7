import { Github, Linkedin, Mail, Heart, ArrowUp } from "lucide-react";
import { siteConfig } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-border" aria-label="Footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6">
          <div className="text-center">
            <p className="font-bold text-lg mb-1 bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
              {siteConfig.name}
            </p>
            <p className="text-sm text-muted">
              Full-Stack Developer • Flutter • Backend • AI/ML
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2.5 text-muted hover:text-text hover:bg-primary/10 hover:scale-110 transition-all rounded-lg"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 text-muted hover:text-sky-500 hover:bg-sky-500/10 hover:scale-110 transition-all rounded-lg"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              aria-label="Email"
              className="p-2.5 text-muted hover:text-text hover:bg-primary/10 hover:scale-110 transition-all rounded-lg"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          <div className="flex items-center gap-2 text-xs text-muted">
            <p>
              © {year} {siteConfig.name}. All rights reserved.
            </p>
            <span className="flex items-center gap-1">
              · Built with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> in Nepal
            </span>
          </div>

          <a
            href="#home"
            aria-label="Back to top"
            className="p-2.5 text-muted hover:text-primary hover:bg-primary/10 hover:scale-110 transition-all rounded-lg"
          >
            <ArrowUp className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}