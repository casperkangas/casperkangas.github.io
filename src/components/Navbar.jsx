import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import "../styles/Navbar.css";

const links = [
  { label: "Projects", id: "projects" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

function Navbar({ isDark, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}
      aria-label="Primary navigation"
    >
      <button
        type="button"
        className="navbar__logo"
        onClick={() => scrollTo("hero")}
        aria-label="Back to top"
      >
        CK
      </button>
      <div className="navbar__right">
        <ul className="navbar__links">
          {links.map((link) => (
            <li key={link.id}>
              <button type="button" onClick={() => scrollTo(link.id)}>
                {link.label}
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="navbar__theme-toggle"
          onClick={onToggleTheme}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          title={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
