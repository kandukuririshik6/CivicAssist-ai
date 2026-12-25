import { Link } from "react-router-dom";
import { Icon } from "../assets/brand-icons.jsx";
import HeroSection from "../components/HeroSection.jsx";
import HowItWorksSection from "../components/HowItWorksSection.jsx";
import Reveal from "../components/Reveal.jsx";
import TrustSection from "../components/TrustSection.jsx";

function HomePage({ copy, pagesCopy }) {
  const overview = pagesCopy.homeOverview;

  return (
    <>
      <HeroSection copy={copy} />

      {/* Focused Platform Overview directing to dedicated pages */}
      <section className="section" style={{ background: "#ffffff", borderTop: "1px solid var(--line-light)" }}>
        <div className="container">
          <Reveal>
            <div className="section-header section-header-center">
              <span className="eyebrow eyebrow-violet">{overview.eyebrow}</span>
              <h2 className="section-title">{overview.title}</h2>
              <p className="section-subtitle">{overview.subtitle}</p>
            </div>
          </Reveal>

          <div className="overview-grid">
            {overview.cards.map((card, idx) => (
              <Reveal key={card.id} delay={idx * 80} scale>
                <article className={`page-card ${card.accent}`} style={{ height: "100%" }}>
                  <span className="page-card-icon">
                    <Icon name={card.icon} size={22} />
                  </span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <Link to={card.to} className="page-card-link">
                    {card.cta}
                    <Icon name="arrowRight" size={16} />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <HowItWorksSection copy={copy} />
      <TrustSection copy={copy} />

      {/* Compact CTA Band */}
      <section className="section" style={{ paddingTop: "2.5rem", paddingBottom: "4.5rem", background: "#ffffff" }}>
        <div className="container">
          <Reveal scale>
            <div className="cta-band">
              <div className="cta-band-copy">
                <h2>{overview.ctaBandTitle}</h2>
                <p>{overview.ctaBandBody}</p>
              </div>
              <div className="cta-band-actions">
                <Link to="/schemes" className="btn btn-primary">
                  {overview.ctaPrimary}
                  <Icon name="arrowRight" size={16} />
                </Link>
                <Link to="/assistant" className="btn btn-dark-glass">
                  <Icon name="sparkles" size={16} />
                  {overview.ctaSecondary}
                </Link>
                <Link to="/form-guide" className="btn btn-dark-glass">
                  <Icon name="form" size={16} />
                  {overview.ctaTertiary}
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export default HomePage;
