import { Icon } from "../assets/brand-icons.jsx";
import Reveal from "./Reveal.jsx";

function TrustSection({ copy }) {
  const fourPillars = copy.trust.pillars.slice(0, 4);

  return (
    <section id="trust" className="section trust-section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="eyebrow eyebrow-emerald">{copy.trust.eyebrow}</span>
            <h2 className="section-title">{copy.trust.title}</h2>
            <p className="section-subtitle">{copy.trust.subtitle}</p>
          </div>
        </Reveal>

        <div className="trust-layout">
          <Reveal scale>
            <aside className="trust-anchor-card" style={{ height: "100%" }}>
              <div>
                <span className="trust-badge-row">
                  <Icon name="shield" size={18} />
                  {copy.trust.pillars[4]?.title || "Privacy-Conscious Design"}
                </span>
                <h3>{copy.trust.disclaimerTitle}</h3>
                <p>{copy.trust.disclaimerText}</p>
              </div>
              <p style={{ marginTop: "1.5rem", fontSize: "0.84rem", color: "#a7f3d0" }}>
                {copy.trust.pillars[4]?.desc}
              </p>
            </aside>
          </Reveal>

          <Reveal delay={100}>
            <div className="trust-hairline-grid" style={{ height: "100%" }}>
              {fourPillars.map((pillar) => (
                <article className="trust-cell" key={pillar.title}>
                  <span className="trust-cell-icon">
                    <Icon name={pillar.icon} size={20} />
                  </span>
                  <h4>{pillar.title}</h4>
                  <p>{pillar.desc}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default TrustSection;
