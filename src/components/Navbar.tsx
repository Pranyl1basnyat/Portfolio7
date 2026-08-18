"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Github, Linkedin, Menu, Moon, Sun, X, FileDown } from "lucide-react";
import { navLinks, siteConfig } from "@/data/site";
import { useTheme } from "./ThemeProvider";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border py-3"
          : "bg-transparent py-5"
      }`}
    >
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between"
        aria-label="Main navigation"
      >
        <Link
          href="#home"
          className="font-bold text-lg tracking-tight text-text hover:text-primary transition-colors"
          onClick={() => setMobileOpen(false)}
        >
          <span className="bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
            {siteConfig.name}
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-2 text-sm text-muted hover:text-text transition-colors rounded-md"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-2">
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="p-2 text-muted hover:text-text transition-colors rounded-md"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="p-2 text-muted hover:text-sky-500 hover:bg-sky-500/10 transition-all rounded-md"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <button
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="p-2 text-muted hover:text-text transition-colors rounded-md"
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>
          <a
            href="/resume.pdf"
            className="ml-2 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-primary text-white dark:text-background rounded-lg hover:opacity-90 transition-opacity"
          >
            <FileDown className="w-4 h-4" />
            Resume
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="p-2 text-muted hover:text-text transition-colors rounded-md"
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="p-2 text-muted hover:text-text transition-colors rounded-md"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 top-[57px] bg-background z-40">
          <div className="flex flex-col p-6 gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 text-lg text-text hover:text-primary transition-colors rounded-lg"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-4 mt-4 px-4">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="p-2 text-muted hover:text-text transition-colors"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="p-2 text-muted hover:text-sky-500 hover:bg-sky-500/10 transition-all rounded-lg"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="/resume.pdf"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-primary text-white dark:text-background rounded-lg"
              >
                <FileDown className="w-4 h-4" />
                Resume
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}