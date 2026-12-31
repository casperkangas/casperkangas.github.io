import { motion } from "framer-motion";
import { ArrowUpRight, Code2 } from "lucide-react";
import "../styles/FeaturedProject.css";

const NORDNET_LIVE_URL = "https://casperkangas.github.io/nordnet-scraper/";
const NORDNET_REPO_URL = "https://github.com/casperkangas/nordnet-scraper";

const stack = ["Python", "Playwright", "GitHub Actions", "GitHub Pages"];

function FeaturedProject() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <span className="section__eyebrow">Featured Project</span>
        <h2 className="section__heading" id="projects-title">
          What I&apos;ve been building
        </h2>

        <article className="project-card">
          <div className="project-card__header">
            <div>
              <h3 className="project-card__title">
                Nordnet Quantitative Stock Screener
              </h3>
              <p className="project-card__subtitle">
                Nasdaq Helsinki (OMXH) · Updated weekdays via GitHub Actions
              </p>
            </div>
            <span className="project-card__meta">GitHub Pages</span>
          </div>

          <p className="project-card__description">
            An automated equity scraper and quantitative scoring pipeline for
            Nasdaq Helsinki stocks. Scrapes fundamental data with Playwright,
            ranks companies using percentile and Bayesian scoring models, and
            publishes an interactive static dashboard on GitHub Pages.
          </p>

          <ul className="project-card__stack" aria-label="Technologies used">
            {stack.map((tech) => (
              <li key={tech} className="project-card__tag">
                {tech}
              </li>
            ))}
          </ul>

          <div className="project-card__actions">
            <a
              id="project-nordnet-live"
              href={NORDNET_LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card__btn project-card__btn--primary"
            >
              <span>Open Live Dashboard</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a
              id="project-nordnet-source"
              href={NORDNET_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card__btn project-card__btn--secondary"
            >
              <Code2 size={16} aria-hidden="true" />
              <span>Source Code</span>
            </a>
          </div>
        </article>

        <div className="projects__more">
          <a
            href="https://github.com/casperkangas?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="projects__more-link"
          >
            <span>More repositories on GitHub</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}

export default FeaturedProject;
