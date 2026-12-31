import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import profileImg from "../assets/profile.jpg";
import "../styles/Hero.css";

const NORDNET_SCRAPER_URL = "https://casperkangas.github.io/nordnet-scraper/";

const item = (delay) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] },
});

function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero" id="hero">
      <motion.div className="hero__image-wrapper" {...item(0.08)}>
        <img
          src={profileImg}
          alt="Portrait of Casper Kangas"
          className="hero__image"
        />
      </motion.div>

      <div className="hero__content">
        <motion.span className="hero__greeting" {...item(0.1)}>
          Hello, I&apos;m
        </motion.span>

        <motion.h1 className="hero__name" {...item(0.22)}>
          Casper Kangas.
        </motion.h1>

        <motion.p className="hero__title" {...item(0.34)}>
          Fraud Investigator @ Nordea · Computer Engineering Student
        </motion.p>

        <motion.p className="hero__bio" {...item(0.46)}>
          Based in Turku, Finland — working at the intersection of software
          engineering, data analysis, and financial services.
        </motion.p>

        <motion.div className="hero__buttons" {...item(0.58)}>
          <a
            id="hero-nordnet-cta"
            className="hero__btn hero__btn--primary"
            href={NORDNET_SCRAPER_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Nordnet Stock Screener</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <button
            type="button"
            id="hero-about-cta"
            className="hero__btn hero__btn--secondary"
            onClick={() => scrollTo("about")}
          >
            About Me
          </button>
        </motion.div>

        <motion.div className="hero__socials" {...item(0.7)}>
          <a
            href="https://github.com/casperkangas"
            target="_blank"
            rel="noopener noreferrer"
            className="hero__social-link"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
            <span>GitHub</span>
          </a>
          <span className="hero__social-dot" aria-hidden="true">
            ·
          </span>
          <a
            href="https://www.linkedin.com/in/casperkangas/"
            target="_blank"
            rel="noopener noreferrer"
            className="hero__social-link"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
            <span>LinkedIn</span>
          </a>
          <span className="hero__social-dot" aria-hidden="true">
            ·
          </span>
          <a
            href="mailto:casperkangas@gmail.com"
            className="hero__social-link"
          >
            <Mail size={16} aria-hidden="true" />
            <span>Email</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
