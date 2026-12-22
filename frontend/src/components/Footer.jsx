import { BrandLogoMark } from "../assets/brand-icons.jsx";

function Footer({ copy, onOpenModal }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <a href="#home" className="nav-brand">
              <BrandLogoMark size={38} />
              <div className="nav-brand-text">
                <span className="nav-brand-name">
                  CivicAssist <span>AI</span>
                </span>
                <span className="nav-brand-tag">{copy.brandTag}</span>
              </div>
            </a>
            <p>{copy.footer.about}</p>
          </div>

          <div>
            <h3 className="footer-heading">{copy.footer.navHeading}</h3>
            <ul className="footer-links">
              <li><a href="#home">{copy.nav.home}</a></li>
              <li><a href="#schemes">{copy.nav.schemes}</a></li>
              <li><a href="#assistant">{copy.nav.assistant}</a></li>
              <li><a href="#how-it-works">{copy.nav.dropdown[0].title}</a></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">{copy.footer.platformHeading}</h3>
            <ul className="footer-links">
              <li>
                <button type="button" onClick={() => onOpenModal("formGuide")}>
                  {copy.nav.formGuide}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenModal("checklist")}>
                  {copy.quickAccess.items[4].title}
                </button>
              </li>
              <li><a href="#trust">{copy.trust.eyebrow}</a></li>
              <li>
                <button type="button" onClick={() => onOpenModal("architecture")}>
                  {copy.nav.dropdown[3].title}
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
