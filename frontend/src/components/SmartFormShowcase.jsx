import { useState } from "react";
import { Icon } from "../assets/brand-icons.jsx";
import Reveal from "./Reveal.jsx";

function SmartFormShowcase({ copy, onOpenModal }) {
  const data = copy.formShowcase;
  const [activeIndex, setActiveIndex] = useState(0);
  const current = data.steps[activeIndex];

  const handleTileClick = (tile) => {
    if (tile.modalKey) {
      onOpenModal(tile.modalKey);
    } else if (tile.target) {
      const target = document.querySelector(tile.target);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="form-showcase" className="section form-showcase-section">
      <div className="container form-split">
        {/* Left: Interactive Smart Form Mockup */}
        <Reveal scale>
          <div className="form-mockup">
            <div className="form-stepper-tabs" role="tablist" aria-label="Form preview steps">
              {data.steps.map((step, idx) => (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={activeIndex === idx}
                  className={`stepper-tab ${activeIndex === idx ? "is-active" : ""}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <span className="stepper-num">{idx + 1}</span>
                  <span>{step.tab}</span>
                </button>
              ))}
            </div>

            <div className="form-card-inner">
              <div className="form-progress-row">
                <span>{data.progressLabel}</span>
                <span>{current.progress}%</span>
              </div>
              <div className="form-progress-bar" aria-hidden="true">
                <div
                  className="form-progress-fill"
                  style={{ width: `${current.progress}%` }}
                />
              </div>

              {current.fields.map((field) => (
                <div
                  key={field.label}
                  className={`mock-field ${field.highlight ? "is-highlighted" : ""}`}
                >
                  <div className="mock-field-label">{field.label}</div>
                  <div className="mock-field-val">{field.value}</div>
                </div>
              ))}

              <div className="helper-callout">
                <span className="helper-callout-icon">
                  <Icon name="sparkles" size={18} />
                </span>
                <div>
                  <strong>{data.helperLabel}:</strong> {current.tip}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right: Editorial Copy & Quick Action Tiles */}
        <Reveal delay={100}>
          <div>
            <span className="eyebrow eyebrow-blue">{data.eyebrow}</span>
            <h2 className="section-title">{data.title}</h2>
            <p className="section-subtitle">{data.subtitle}</p>

            <div className="quick-actions-compact">
              {data.quickTiles.map((tile) => (
                <button
                  key={tile.title}
                  type="button"
                  className="mini-action-tile"
                  onClick={() => handleTileClick(tile)}
                >
                  <span
                    className="mini-action-icon"
                    style={{ background: tile.bg, color: tile.color }}
                  >
                    <Icon name={tile.icon} size={18} />
                  </span>
                  <div>
                    <div className="mini-action-title">{tile.title}</div>
                    <div className="mini-action-sub">{tile.sub}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default SmartFormShowcase;
