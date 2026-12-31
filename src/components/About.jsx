import { motion } from "framer-motion";
import "../styles/About.css";

const highlights = [
  {
    label: "Education",
    value: "Åbo Akademi University",
    detail: "B.Sc. 2026 · M.Sc. Computer Engineering (est. 2028)",
  },
  {
    label: "Current Role",
    value: "Fraud Investigator @ Nordea",
    detail: "Fraud prevention & transaction monitoring",
  },
  {
    label: "Languages & Stack",
    value: "FI · SV · EN",
    detail: "Python, React, Kotlin, Swift, Data & ML",
  },
];

function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <span className="section__eyebrow">About Me</span>
        <h2 className="section__heading" id="about-title">
          A bit about my background
        </h2>

        <div className="about__body">
          <p>
            I&apos;m a fourth-year Computer Engineering student at{" "}
            <strong>Åbo Akademi University</strong> in Turku, Finland, currently
            working alongside my studies as a{" "}
            <strong>Fraud Investigator at Nordea</strong>.
          </p>
          <p>
            My work sits at the intersection of technology, financial services,
            and analytical problem-solving. Outside university and work, I learn
            best by building practical tools — from automated equity screening
            pipelines and data analysis scripts to native Android and macOS
            apps.
          </p>
        </div>

        <dl className="about__grid">
          {highlights.map((item) => (
            <div key={item.label} className="about__fact">
              <dt className="about__fact-label">{item.label}</dt>
              <dd className="about__fact-value">{item.value}</dd>
              <dd className="about__fact-detail">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  );
}

export default About;
