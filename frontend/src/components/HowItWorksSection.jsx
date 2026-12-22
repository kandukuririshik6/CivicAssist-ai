import { StepIllustration } from "../assets/brand-icons.jsx";
import Reveal from "./Reveal.jsx";

function HowItWorksSection({ copy }) {
  return (
    <section id="how-it-works" className="section process-section">
      <div className="container">
        <Reveal>
          <div className="section-header section-header-center">
            <span className="eyebrow eyebrow-blue">{copy.howItWorks.eyebrow}</span>
            <h2 className="section-title">{copy.howItWorks.title}</h2>
            <p className="section-subtitle">{copy.howItWorks.subtitle}</p>
          </div>
        </Reveal>

        <div className="timeline-grid">
          <div className="timeline-rail" aria-hidden="true" />
          {copy.howItWorks.steps.map((step, idx) => (
            <Reveal key={step.number} delay={idx * 100}>
              <article className="timeline-step">
                <div className="timeline-badge">0{idx + 1}</div>
                <div className="timeline-illu-wrap">
                  <StepIllustration type={step.illustration} />
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorksSection;
