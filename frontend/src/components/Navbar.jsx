import { useEffect, useRef, useState } from "react";
import { BrandLogoMark, Icon } from "../assets/brand-icons.jsx";

function Navbar({ copy, language, onLanguageChange, activeSection, onOpenModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    const handleKey = (event) => {
      if (event.key === "Escape") {
        setIsDropdownOpen(false);
        setIsMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const closeMenus = () => {
    setIsDropdownOpen(false);
    setIsMobileOpen(false);
  };

  const handleDropdownItem = (item) => {
    closeMenus();
    if (item.action) {
      onOpenModal(item.action);
    } else if (item.href) {
      const target = document.querySelector(item.href);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className={`navbar ${isScrolled ? "is-scrolled" : ""}`}>
        <div className="nav-inner">
          <a href="#home" className="nav-brand" onClick={closeMenus}>
            <BrandLogoMark size={38} />
            <div className="nav-brand-text">
              <span className="nav-brand-name">
                CivicAssist <span>AI</span>
              </span>
              <span className="nav-brand-tag">{copy.brandTag}</span>
            </div>
          </a>

          <nav aria-label="Main navigation">
            <ul className="nav-links">
              <li>
                <a
                  href="#home"
                  className={`nav-link ${activeSection === "home" ? "is-active" : ""}`}
                >
                  {copy.nav.home}
                </a>
              </li>
              <li>
                <a
                  href="#schemes"
                  className={`nav-link ${activeSection === "schemes" ? "is-active" : ""}`}
                >
                  {copy.nav.schemes}
                </a>
              </li>
              <li>
                <a
                  href="#assistant"
                  className={`nav-link ${activeSection === "assistant" ? "is-active" : ""}`}
                >
                  {copy.nav.assistant}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  className="nav-link"
                  onClick={() => onOpenModal("formGuide")}
                >
                  {copy.nav.formGuide}
                </button>
              </li>
              <li className="nav-dropdown-wrapper" ref={dropdownRef}>
                <button
                  type="button"
                  className="nav-link"
                  aria-expanded={isDropdownOpen}
                  aria-haspopup="menu"
                  onClick={() => setIsDropdownOpen((prev) => !prev)}
                >
                  {copy.nav.resources}
                  <span className={`nav-chevron ${isDropdownOpen ? "is-open" : ""}`}>
                    <Icon name="chevronDown" size={16} />
                  </span>
                </button>

                {isDropdownOpen && (
                  <div className="nav-dropdown" role="menu">
                    {copy.nav.dropdown.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        role="menuitem"
                        className="nav-dropdown-item"
                        onClick={() => handleDropdownItem(item)}
                      >
                        <span className="nav-dropdown-title">{item.title}</span>
                        <span className="nav-dropdown-desc">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                )}
              </li>
            </ul>
          </nav>

          <div className="nav-actions">
            <div className="lang-switcher" role="group" aria-label="Language selector">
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
              aria-label={isMobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileOpen}
              onClick={() => setIsMobileOpen((prev) => !prev)}
            >
              <Icon name={isMobileOpen ? "close" : "menu"} size={22} />
            </button>
          </div>
        </div>
      </header>

      {isMobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile navigation">
          <a
            href="#home"
            className={`mobile-link ${activeSection === "home" ? "is-active" : ""}`}
            onClick={closeMenus}
          >
            {copy.nav.home}
          </a>
          <a
            href="#schemes"
            className={`mobile-link ${activeSection === "schemes" ? "is-active" : ""}`}
            onClick={closeMenus}
          >
            {copy.nav.schemes}
          </a>
          <a
            href="#assistant"
            className={`mobile-link ${activeSection === "assistant" ? "is-active" : ""}`}
            onClick={closeMenus}
          >
            {copy.nav.assistant}
          </a>
          <button
            type="button"
            className="mobile-link"
            onClick={() => {
              closeMenus();
              onOpenModal("formGuide");
            }}
          >
            {copy.nav.formGuide}
          </button>
          <a href="#how-it-works" className="mobile-link" onClick={closeMenus}>
            {copy.nav.dropdown[0].title}
          </a>
          <a href="#trust" className="mobile-link" onClick={closeMenus}>
            {copy.nav.dropdown[2].title}
          </a>

          <div className="mobile-actions">
            <div className="lang-switcher" role="group" aria-label="Mobile language selector">
              <button
                type="button"
                className={`lang-btn ${language === "en" ? "is-active" : ""}`}
                onClick={() => {
                  onLanguageChange("en");
                  closeMenus();
                }}
              >
                English
              </button>
              <button
                type="button"
                className={`lang-btn ${language === "te" ? "is-active" : ""}`}
                onClick={() => {
                  onLanguageChange("te");
                  closeMenus();
                }}
              >
                తెలుగు
              </button>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                closeMenus();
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
