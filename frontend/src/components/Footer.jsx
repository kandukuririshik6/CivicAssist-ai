import { Link } from "react-router-dom";
import { BrandLogoMark } from "../assets/brand-icons.jsx";

function Footer({ copy, onOpenModal }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <Link to="/" className="nav-brand">
              <BrandLogoMark size={38} />
              <div className="nav-brand-text">
                <span className="nav-brand-name">
                  CivicAssist <span>AI</span>
                </span>
                <span className="nav-brand-tag">{copy.brandTag}</span>
              </div>
            </Link>
            <p>{copy.footer.about}</p>
          </div>

          <div>
            <h3 className="footer-heading">{copy.footer.navHeading}</h3>
            <ul className="footer-links">
              <li><Link to="/">{copy.nav.home}</Link></li>
              <li><Link to="/schemes">{copy.nav.schemes}</Link></li>
              <li><Link to="/assistant">{copy.nav.assistant}</Link></li>
              <li><Link to="/form-guide">{copy.nav.formGuide}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">{copy.footer.platformHeading}</h3>
            <ul className="footer-links">
              <li><Link to="/resources">{copy.nav.resources}</Link></li>
              <li>
                <button type="button" onClick={() => onOpenModal("checklist")}>
                  {copy.footer.checklistLabel}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenModal("architecture")}>
                  {copy.footer.architectureLabel}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">{copy.footer.legalHeading}</h3>
            <ul className="footer-links">
              <li>
                <button type="button" onClick={() => onOpenModal("contact")}>
                  {copy.footer.contact}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenModal("privacy")}>
                  {copy.footer.privacy}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenModal("terms")}>
                  {copy.footer.terms}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{copy.footer.copyright}</span>
          <span>{copy.footer.note}</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
