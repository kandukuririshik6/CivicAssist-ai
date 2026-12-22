import { useEffect, useState } from "react";
import { Icon } from "../assets/brand-icons.jsx";
import Reveal from "./Reveal.jsx";

const WAVE_BARS = Array.from({ length: 18 }, (_, idx) => idx);

function MultilingualShowcase({ copy, language }) {
  const [demoLang, setDemoLang] = useState(language);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setDemoLang(language);
  }, [language]);

  const dialog = copy.showcase.sampleDialogs[demoLang];

  return (
    <section id="assistant" className="section voice-band-section">
      <div className="container">
        <Reveal>
          <div className="section-header section-header-center">
            <span className="eyebrow eyebrow-cyan-dark">
              {copy.showcase.eyebrow}
            </span>
            <h2 className="section-title">{copy.showcase.title}</h2>
            <p className="section-subtitle">{copy.showcase.subtitle}</p>
          </div>
        </Reveal>

        <div className="voice-console-grid">
          {/* Left: Pulsing Orbital Voice Interaction Stage */}
          <Reveal scale>
            <div className="voice-orb-stage">
              <div className={`voice-orb ${isPlaying ? "is-playing" : ""}`}>
                <Icon name={isPlaying ? "speaker" : "mic"} size={46} />
              </div>

              <div className={`waveform ${isPlaying ? "is-playing" : ""}`} aria-hidden="true">
                {WAVE_BARS.map((bar) => (
                  <span key={bar} className="wave-bar" />
                ))}
              </div>

              <button
                type="button"
                className={`btn ${isPlaying ? "btn-dark-glass" : "btn-primary"}`}
                onClick={() => setIsPlaying((prev) => !prev)}
              >
                <Icon name={isPlaying ? "speaker" : "mic"} size={18} />
                {isPlaying ? copy.showcase.stopVoice : copy.showcase.playVoice}
              </button>

              <p className="voice-status-text">
                {isPlaying ? copy.showcase.voiceActive : copy.showcase.voiceIdle}
              </p>
            </div>
          </Reveal>

          {/* Right: Bilingual Spoken Transcript Panel */}
          <Reveal delay={120}>
            <div className="voice-transcript-panel">
              <div className="voice-lang-bar">
                <span style={{ fontSize: "0.84rem", fontWeight: 700, color: "#e2e8f0" }}>
                  {copy.showcase.consoleTitle}
                </span>

                <div className="voice-tabs" role="group" aria-label="Voice dialogue language">
                  <button
                    type="button"
                    className={`voice-tab ${demoLang === "en" ? "is-active" : ""}`}
                    onClick={() => setDemoLang("en")}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    className={`voice-tab ${demoLang === "te" ? "is-active" : ""}`}
                    onClick={() => setDemoLang("te")}
                  >
                    తెలుగు
                  </button>
                </div>
              </div>

              <div className="voice-bubble-user">
                <span className="voice-bubble-meta">{copy.showcase.userLabel}</span>
                {dialog.user}
              </div>

              <div className="voice-bubble-ai">
                <span className="voice-bubble-meta">{copy.showcase.aiLabel}</span>
                {dialog.ai}
              </div>

              <div className="voice-demo-note">
                <Icon name="info" size={16} />
                <span>{copy.showcase.disclaimer}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default MultilingualShowcase;
