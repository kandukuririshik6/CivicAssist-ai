import { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../assets/brand-icons.jsx";

function ResourcesPage({ pagesCopy, onOpenModal }) {
  const pageCopy = pagesCopy.resourcesPage;
  const [openFaqId, setOpenFaqId] = useState(pageCopy.faqs[0]?.id || null);

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow eyebrow-emerald">{pageCopy.eyebrow}</span>
          <h1 className="page-hero-title">{pageCopy.title}</h1>
          <p className="page-hero-subtitle">{pageCopy.subtitle}</p>
        </div>
      </section>

      <section className="section" style={{ background: "#ffffff", paddingTop: "3rem" }}>
        <div className="container">
          <div className="demo-banner" role="note">
            <span className="demo-banner-icon">
              <Icon name="info" size={20} />
            </span>
            <div>
              <strong>{pageCopy.disclaimerTitle}</strong> {pageCopy.disclaimerText}
            </div>
          </div>

          <h2 className="section-title" style={{ fontSize: "1.65rem", marginBottom: "1.35rem" }}>
            {pageCopy.resourcesHeading}
          </h2>

          <div className="resources-grid">
            {pageCopy.resources.map((res) => (
              <article className={`page-card ${res.accent}`} key={res.id}>
                <span className="page-card-icon">
                  <Icon name={res.icon} size={22} />
                </span>
                <span className="resource-tag">{res.tag}</span>
                <h3>{res.title}</h3>
                <p>{res.desc}</p>
                {res.to && (
                  <Link to={res.to} className="page-card-link">
                    {res.cta}
                    <Icon name="arrowRight" size={16} />
                  </Link>
                )}
              </article>
            ))}
          </div>

          <h2 className="section-title" style={{ fontSize: "1.65rem", marginBottom: "1.2rem" }}>
            {pageCopy.faqHeading}
          </h2>

          <div className="faq-list">
            {pageCopy.faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div className={`faq-item ${isOpen ? "is-open" : ""}`} key={faq.id}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  >
                    <span>{faq.q}</span>
                    <span
                      style={{
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.2s ease",
                        color: "var(--purple-600)",
                        flexShrink: 0,
                      }}
                    >
                      <Icon name="chevronDown" size={18} />
                    </span>
                  </button>
                  {isOpen && <div className="faq-answer">{faq.a}</div>}
                </div>
              );
            })}
          </div>

          <div className="arch-banner">
            <div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", marginBottom: "0.3rem", color: "var(--ink-950)" }}>
                {pageCopy.archTitle}
              </h3>
              <p style={{ fontSize: "0.92rem", color: "var(--ink-600)", maxWidth: "620px" }}>
                {pageCopy.archBody}
              </p>
            </div>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onOpenModal("architecture")}
            >
              {pageCopy.archBtn}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default ResourcesPage;
