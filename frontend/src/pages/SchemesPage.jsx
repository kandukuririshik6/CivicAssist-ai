import { useMemo, useState } from "react";
import { Icon } from "../assets/brand-icons.jsx";

const BENTO_THEMES = [
  "bento-theme-blue",
  "bento-theme-peach",
  "bento-theme-lavender",
  "bento-theme-mint",
  "bento-theme-ice",
  "bento-theme-wide",
];

function getBentoSpan(index, total, isFiltered) {
  if (total === 1) return "bento-span-12";
  if (total === 2) return index === 0 ? "bento-span-7" : "bento-span-5";
  if (!isFiltered && total === 6) {
    return ["bento-span-7", "bento-span-5", "bento-span-4", "bento-span-4", "bento-span-4", "bento-span-12"][index];
  }
  return "bento-span-4";
}

function SchemesPage({ copy, pagesCopy, onSelectScheme }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [query, setQuery] = useState("");
  const pageCopy = pagesCopy.schemesPage;

  const filteredSchemes = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return copy.schemes.items.filter((item) => {
      const matchesCategory = activeFilter === "all" || item.category === activeFilter;
      if (!matchesCategory) return false;
      if (!trimmed) return true;
      return (
        item.title.toLowerCase().includes(trimmed) ||
        item.description.toLowerCase().includes(trimmed) ||
        item.audience.toLowerCase().includes(trimmed) ||
        item.categoryLabel.toLowerCase().includes(trimmed)
      );
    });
  }, [copy.schemes.items, activeFilter, query]);

  const handleReset = () => {
    setActiveFilter("all");
    setQuery("");
  };

  const countLabel =
    filteredSchemes.length === 1
      ? pageCopy.resultCountSingle
      : pageCopy.resultCountPlural.replace("{count}", String(filteredSchemes.length));

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow eyebrow-coral">{pageCopy.eyebrow}</span>
          <h1 className="page-hero-title">{pageCopy.title}</h1>
          <p className="page-hero-subtitle">{pageCopy.subtitle}</p>
        </div>
      </section>

      <section className="section schemes-bento-section" style={{ paddingTop: "3rem" }}>
        <div className="container">
          <div className="demo-banner" role="note">
            <span className="demo-banner-icon">
              <Icon name="info" size={20} />
            </span>
            <div>
              <strong>{copy.schemes.bannerTitle}</strong> {copy.schemes.bannerText}
            </div>
          </div>

          <div className="schemes-controls">
            <div className="search-box">
              <span className="search-box-icon" aria-hidden="true">
                <Icon name="search" size={17} />
              </span>
              <input
                type="search"
                className="search-input"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={pageCopy.searchPlaceholder}
                aria-label={pageCopy.searchLabel}
              />
              {query && (
                <button
                  type="button"
                  className="search-clear-btn"
                  aria-label={pageCopy.clearSearch}
                  onClick={() => setQuery("")}
                >
                  <Icon name="close" size={16} />
                </button>
              )}
            </div>

            <div className="scheme-filters" role="group" aria-label={pageCopy.eyebrow}>
              {copy.schemes.filters.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={activeFilter === filter.id}
                  className={`filter-btn ${activeFilter === filter.id ? "is-active" : ""}`}
                  onClick={() => setActiveFilter(filter.id)}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          <p className="schemes-count" aria-live="polite">
            {countLabel}
          </p>

          {filteredSchemes.length === 0 ? (
            <div className="empty-state-card">
              <h3>{pageCopy.emptyTitle}</h3>
              <p>{pageCopy.emptyBody}</p>
              <button type="button" className="btn btn-primary btn-sm" onClick={handleReset}>
                {pageCopy.resetFilters}
              </button>
            </div>
          ) : (
            <div className="bento-grid">
              {filteredSchemes.map((scheme, idx) => {
                const isFiltered = activeFilter !== "all" || query.trim().length > 0;
                const span = getBentoSpan(idx, filteredSchemes.length, isFiltered);
                const theme = BENTO_THEMES[idx % BENTO_THEMES.length];
                const isDarkCard = theme === "bento-theme-blue";
                const isWideCard = span === "bento-span-12";

                return (
                  <div key={scheme.id} className={`${span} bento-item-enter`}>
                    <article className={`bento-card ${theme}`} style={{ height: "100%" }}>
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
                            <h2 className="bento-title">{scheme.title}</h2>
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
                              className={`btn btn-sm ${isDarkCard ? "btn-dark-glass" : "btn-primary"}`}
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
                          <h2 className="bento-title">{scheme.title}</h2>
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
          )}
        </div>
      </section>
    </>
  );
}

export default SchemesPage;
