import { ArrowUpRight } from "lucide-react";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer__inner">
        <div className="footer__left">
          <p className="footer__heading">Want to get in touch?</p>
          <p className="footer__note">
            Always happy to connect, talk tech, or explore new opportunities.
          </p>
        </div>

        <div className="footer__links">
          <a href="mailto:casperkangas@gmail.com" className="footer__link">
            <span>casperkangas@gmail.com</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a
            href="https://www.linkedin.com/in/casperkangas/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__link"
          >
            <span>LinkedIn</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a
            href="https://github.com/casperkangas"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__link"
          >
            <span>GitHub</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} Casper Kangas · Turku, Finland</span>
      </div>
    </footer>
  );
}

export default Footer;
