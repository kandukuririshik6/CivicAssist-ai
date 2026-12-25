import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { BrandLogoMark, Icon } from "../assets/brand-icons.jsx";

function Navbar({ copy, language, onLanguageChange, onOpenModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === "Escape") {
        setIsMobileOpen(false);
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  const closeMenu = () => setIsMobileOpen(false);

  const navItems = [
    { to: "/", label: copy.nav.home, end: true },
    { to: "/schemes", label: copy.nav.schemes },
    { to: "/assistant", label: copy.nav.assistant },
    { to: "/form-guide", label: copy.nav.formGuide },
    { to: "/resources", label: copy.nav.resources },
  ];

  return (
    <>
      <header className={`navbar ${isScrolled ? "is-scrolled" : ""}`}>
        <div className="nav-inner">
          <Link to="/" className="nav-brand" onClick={closeMenu}>
            <BrandLogoMark size={38} />
            <div className="nav-brand-text">
              <span className="nav-brand-name">
                CivicAssist <span>AI</span>
              </span>
              <span className="nav-brand-tag">{copy.brandTag}</span>
            </div>
          </Link>

          <nav aria-label={language === "te" ? "ప్రధాన నావిగేషన్" : "Main navigation"}>
            <ul className="nav-links">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `nav-link ${isActive ? "is-active" : ""}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <div
              className="lang-switcher"
              role="group"
              aria-label={language === "te" ? "భాష ఎంపిక" : "Language selector"}
            >
              <button
                type="button"
                className={`lang-btn ${language === "en" ? "is-active" : ""}`}
                aria-pressed={language === "en"}
                onClick={() => onLanguageChange("en")}
              >
                EN
              </button>
              <button
                type="button"
                className={`lang-btn ${language === "te" ? "is-active" : ""}`}
                aria-pressed={language === "te"}
                onClick={() => onLanguageChange("te")}
              >
                తెలుగు
              </button>
            </div>

            <button
              type="button"
              className="btn btn-primary nav-login"
              onClick={() => onOpenModal("login")}
            >
              {copy.nav.login}
            </button>

            <button
              type="button"
              className="nav-menu-toggle"
              aria-label={
                isMobileOpen
                  ? language === "te" ? "మెనూ మూసివేయండి" : "Close menu"
                  : language === "te" ? "మెనూ తెరవండి" : "Open menu"
              }
              aria-expanded={isMobileOpen}
              onClick={() => setIsMobileOpen((prev) => !prev)}
            >
              <Icon name={isMobileOpen ? "close" : "menu"} size={22} />
            </button>
          </div>
        </div>
      </header>

      {isMobileOpen && (
        <div
          className="mobile-drawer"
          role="dialog"
          aria-label={language === "te" ? "మొబైల్ నావిగేషన్" : "Mobile navigation"}
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `mobile-link ${isActive ? "is-active" : ""}`
              }
              onClick={closeMenu}
            >
              {item.label}
            </NavLink>
          ))}

          <div className="mobile-actions">
            <div
              className="lang-switcher"
              role="group"
              aria-label={language === "te" ? "మొబైల్ భాష ఎంపిక" : "Mobile language selector"}
            >
              <button
                type="button"
                className={`lang-btn ${language === "en" ? "is-active" : ""}`}
                aria-pressed={language === "en"}
                onClick={() => {
                  onLanguageChange("en");
                  closeMenu();
                }}
              >
                English
              </button>
              <button
                type="button"
                className={`lang-btn ${language === "te" ? "is-active" : ""}`}
                aria-pressed={language === "te"}
                onClick={() => {
                  onLanguageChange("te");
                  closeMenu();
                }}
              >
                తెలుగు
              </button>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                closeMenu();
                onOpenModal("login");
              }}
            >
              {copy.nav.login}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
