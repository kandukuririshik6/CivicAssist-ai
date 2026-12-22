import { useState } from "react";
import mascot3D from "../assets/civic-mascot-3d.jpg";
import { Icon } from "../assets/brand-icons.jsx";

function HeroSection({ copy }) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 10;
    setParallax({ x, y });
  };

  const handleMouseLeave = () => setParallax({ x: 0, y: 0 });

  const cards = copy.hero.previewCards;

  return (
    <section
      id="home"
      className="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="hero-bg-grid" aria-hidden="true" />
      <div className="hero-ambient hero-ambient-a" aria-hidden="true" />
      <div className="hero-ambient hero-ambient-b" aria-hidden="true" />

      <div className="container hero-inner">
        {/* Left: Bold Editorial Copy */}
        <div className="hero-copy">
          <div className="hero-eyebrow-row">
            <span className="hero-pill">
              <span className="live-dot" aria-hidden="true" />
              {copy.hero.badge}
            </span>
          </div>

          <h1 className="hero-title">
            {copy.hero.titleStart}{" "}
            <span className="gradient-text">{copy.hero.titleHighlight}</span>
          </h1>

          <p className="hero-description">{copy.hero.description}</p>

          <div className="hero-ctas">
            <a href="#schemes" className="btn btn-primary">
              {copy.hero.primaryCta}
              <Icon name="arrowRight" size={18} />
            </a>
            <a href="#assistant" className="btn btn-ghost-light">
              <Icon name="sparkles" size={18} />
              {copy.hero.secondaryCta}
            </a>
          </div>

          <div className="hero-meta-strip">
            <div className="hero-meta-item">
              <strong>EN + తెలుగు</strong>
              <span>{copy.hero.highlights[0]}</span>
            </div>
            <div className="hero-meta-item">
              <strong>Voice &amp; Text</strong>
              <span>{copy.hero.highlights[1]}</span>
            </div>
            <div className="hero-meta-item">
              <strong>Source-First</strong>
              <span>{copy.hero.highlights[2]}</span>
            </div>
          </div>
        </div>

        {/* Right: Studio 3D Mascot & Floating Preview Cards */}
        <div className="hero-visual">
          <div
            className="hero-showcase-frame"
            style={{ transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)` }}
          >
            <div className="hero-mascot-window">
              <img
                src={mascot3D}
                alt="CivicAssist AI 3D assistant companion mascot"
                className="hero-mascot-img"
              />
              <span className="hero-mascot-tag">
                <span className="live-dot" aria-hidden="true" />
                {cards.discovery.title}
              </span>
            </div>
          </div>

          <div className="hero-float-grid">
            <div className="hero-float-card float-eligibility">
              <div className="float-head">
                <span className="float-icon float-icon-emerald">
                  <Icon name="shield" size={15} />
                </span>
                <span className="float-title">{cards.eligibility.title}</span>
              </div>
              <p className="float-sub">{cards.eligibility.sub}</p>
            </div>

            <div className="hero-float-card float-voice">
              <div className="float-head">
                <span className="float-icon float-icon-purple">
                  <Icon name="mic" size={15} />
                </span>
                <span className="float-title">{cards.voice.title}</span>
              </div>
              <p className="float-sub">{cards.voice.sub}</p>
              <div className="float-bars" aria-hidden="true">
                <span /><span /><span /><span /><span /><span /><span />
              </div>
            </div>

            <div className="hero-float-card float-form">
              <div className="float-head">
                <span className="float-icon float-icon-peach">
                  <Icon name="form" size={15} />
                </span>
                <span className="float-title">{cards.form.title}</span>
              </div>
              <p className="float-sub">{cards.form.sub}</p>
              <div className="float-meter" aria-hidden="true">
                <div className="float-meter-fill" />
              </div>
            </div>
          </div>

          <p className="hero-demo-caption">{copy.hero.demoCaption}</p>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
