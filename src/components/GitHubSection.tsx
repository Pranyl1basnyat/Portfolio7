"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Star, GitFork, ExternalLink, Loader2 } from "lucide-react";
import { fetchGitHubData, type GitHubRepo } from "@/lib/github";
import { siteConfig } from "@/data/site";

const featuredRepoNames = [
  "Flutter-E-commerce-app-with-complete-backend-",
  "AI-Trading-App",
  "WhatsApp-clone-",
  "Book-it-Bot",
  "Machine-Learning-",
  "Medico",
];

export default function GitHubSection() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [repoCount, setRepoCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let mounted = true;

    fetchGitHubData()
      .then((data) => {
        if (!mounted) return;
        setRepoCount(data.profile.public_repos);
        const featured = featuredRepoNames
          .map((name) => data.repos.find((r) => r.name === name))
          .filter((r): r is GitHubRepo => Boolean(r));
        setRepos(featured);
        setLoading(false);
      })
      .catch(() => {
        if (!mounted) return;
        setError(true);
        setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section className="py-24 border-t border-border" aria-label="GitHub">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-sm text-primary mb-2">05 — GitHub</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Open source & repositories
          </h2>
          <p className="text-muted max-w-2xl">
            All my projects are public on GitHub. Here are some of the
            repositories I'm actively building.
          </p>
        </motion.div>

        {loading && (
          <div className="flex items-center justify-center py-16 text-muted">
            <Loader2 className="w-6 h-6 animate-spin mr-3" />
            Loading GitHub repositories...
          </div>
        )}

        {error && (
          <div className="p-8 rounded-xl border border-border bg-surface text-center">
            <p className="text-muted mb-4">
              Unable to load GitHub data right now.
            </p>
            <a
              href={siteConfig.githubProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white dark:text-background font-medium rounded-lg hover:opacity-90 transition-opacity"
            >
              <Github className="w-4 h-4" />
              Visit my GitHub
            </a>
          </div>
        )}

        {!loading && !error && (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {repos.map((repo, i) => (
                <motion.a
                  key={repo.name}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group p-6 rounded-xl border border-border bg-surface hover:border-primary/50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <Github className="w-5 h-5 text-primary" />
                    <ExternalLink className="w-4 h-4 text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors truncate">
                    {repo.name}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed mb-4 line-clamp-2">
                    {repo.description || "No description available."}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-muted">
                    {repo.language && (
                      <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-primary" />
                        {repo.language}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5" />
                      {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="w-3.5 h-3.5" />
                      {repo.forks_count}
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 p-6 rounded-xl border border-border bg-surface hover:border-primary/50 transition-colors">
              <div>
                <p className="font-semibold mb-1">
                  {repoCount !== null
                    ? `${repoCount} public repositories`
                    : "Explore my repositories"}
                </p>
                <p className="text-sm text-muted">
                  All projects are open source and available to explore.
                </p>
              </div>
              <a
                href={siteConfig.githubProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white dark:text-background font-medium rounded-lg hover:opacity-90 hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5 transition-all"
              >
                <Github className="w-4 h-4" />
                Explore my GitHub
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  );
}