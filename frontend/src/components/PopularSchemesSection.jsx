import { useState } from "react";
import { Icon } from "../assets/brand-icons.jsx";
import Reveal from "./Reveal.jsx";

const BENTO_LAYOUT = [
  { span: "bento-span-7", theme: "bento-theme-blue" },
  { span: "bento-span-5", theme: "bento-theme-peach" },
  { span: "bento-span-4", theme: "bento-theme-lavender" },
  { span: "bento-span-4", theme: "bento-theme-mint" },
  { span: "bento-span-4", theme: "bento-theme-ice" },
  { span: "bento-span-12", theme: "bento-theme-wide" },
];

function PopularSchemesSection({ copy, onSelectScheme }) {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredSchemes =
    activeFilter === "all"
      ? copy.schemes.items
      : copy.schemes.items.filter((item) => item.category === activeFilter);

  return (
    <section id="schemes" className="section schemes-bento-section">
      <div className="container">
        <div className="bento-top-row">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow eyebrow-coral">{copy.schemes.eyebrow}</span>
              <h2 className="section-title">{copy.schemes.title}</h2>
              <p className="section-subtitle">{copy.schemes.subtitle}</p>
            </div>
          </Reveal>

          <div className="scheme-filters" role="tablist" aria-label="Filter sample schemes">
            {copy.schemes.filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter.id}
                className={`filter-btn ${activeFilter === filter.id ? "is-active" : ""}`}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <Reveal delay={60}>
          <div className="demo-banner" role="note">
            <span className="demo-banner-icon">
              <Icon name="info" size={20} />
            </span>
            <div>
              <strong>{copy.schemes.bannerTitle}</strong> {copy.schemes.bannerText}
            </div>
          </div>
        </Reveal>

        <div className="bento-grid">
          {filteredSchemes.map((scheme, idx) => {
            const layout =
              activeFilter === "all"
                ? BENTO_LAYOUT[idx] || BENTO_LAYOUT[2]
                : { span: idx === 0 ? "bento-span-7" : "bento-span-5", theme: BENTO_LAYOUT[idx + 1]?.theme || "bento-theme-lavender" };
            const isDarkCard = layout.theme === "bento-theme-blue";
            const isWideCard = layout.span === "bento-span-12";

            return (
              <div key={scheme.id} className={`${layout.span} bento-item-enter`}>
                <article className={`bento-card ${layout.theme}`} style={{ height: "100%" }}>
                  <div className="bento-card-top">
                    <span className="bento-cat">{scheme.categoryLabel}</span>
                    <span className="demo-tag">
                      <span className="demo-dot" aria-hidden="true" />
                      {copy.schemes.demoBadge}
                    </span>
                  </div>

                  {isWideCard ? (
                    <div className="bento-wide-inner">
                      <div>
                        <h3 className="bento-title">{scheme.title}</h3>
                        <div className="bento-audience">
                          <Icon name="users" size={16} />
                          <span>
                            {copy.schemes.audienceLabel} {scheme.audience}
                          </span>
                        </div>
                        <p className="bento-desc" style={{ marginBottom: 0 }}>
                          {scheme.description}
                        </p>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.65rem" }}>
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() => onSelectScheme(scheme)}
                        >
                          {copy.schemes.viewDetails}
                          <Icon name="arrowRight" size={14} />
                        </button>
                        <span className="bento-foot-note">{copy.schemes.sampleFooter}</span>
                      </div>
                    </div>
                  ) : (
                    <>
                      <h3 className="bento-title">{scheme.title}</h3>
                      <div className="bento-audience">
                        <Icon name="users" size={16} />
                        <span>
                          {copy.schemes.audienceLabel} {scheme.audience}
                        </span>
                      </div>
                      <p className="bento-desc">{scheme.description}</p>
                      <div className="bento-footer">
                        <span className="bento-foot-note">{copy.schemes.sampleFooter}</span>
                        <button
                          type="button"
                          className={`btn btn-sm ${isDarkCard ? "btn-dark-glass" : "btn-outline-accent"}`}
                          onClick={() => onSelectScheme(scheme)}
                        >
                          {copy.schemes.viewDetails}
                        </button>
                      </div>
                    </>
                  )}
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default PopularSchemesSection;
