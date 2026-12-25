import { useState } from "react";
import { Icon } from "../assets/brand-icons.jsx";

function FormGuidePage({ pagesCopy }) {
  const pageCopy = pagesCopy.formGuidePage;
  const steps = pageCopy.steps;

  const [stepIndex, setStepIndex] = useState(0);
  const [formValues, setFormValues] = useState({});
  const [checkedDocs, setCheckedDocs] = useState({});

  const currentStep = steps[stepIndex];
  const progress = Math.round(((stepIndex + 1) / steps.length) * 100);

  const checklistItems = steps.find((step) => step.checklist)?.checklist || [];
  const checkedCount = checklistItems.filter((item) => checkedDocs[item.id]).length;

  const handleFieldChange = (key, value) => {
    setFormValues((prev) => ({ ...prev, [key]: value }));
  };

  const toggleDoc = (id) => {
    setCheckedDocs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleRestart = () => {
    setStepIndex(0);
    setFormValues({});
    setCheckedDocs({});
  };

  const allProfileFields = [
    ...steps[0].fields,
    ...steps[1].fields,
  ];

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow eyebrow-blue">{pageCopy.eyebrow}</span>
          <h1 className="page-hero-title">{pageCopy.title}</h1>
          <p className="page-hero-subtitle">{pageCopy.subtitle}</p>
        </div>
      </section>

      <section className="section" style={{ background: "#f7f9ff", paddingTop: "2.75rem" }}>
        <div className="container">
          <div className="demo-banner" role="note">
            <span className="demo-banner-icon">
              <Icon name="info" size={20} />
            </span>
            <div>
              <strong>{pageCopy.disclaimerTitle}</strong> {pageCopy.disclaimerText}
            </div>
          </div>

          <div className="form-page-grid">
            {/* Step Progress Sidebar */}
            <aside className="form-steps-sidebar">
              <div className="form-progress-row">
                <span>{pageCopy.progressLabel}</span>
                <span>{progress}%</span>
              </div>
              <div className="form-progress-bar" aria-hidden="true">
                <div className="form-progress-fill" style={{ width: `${progress}%` }} />
              </div>

              <div className="form-step-nav-list" role="group" aria-label={pageCopy.eyebrow}>
                {steps.map((step, idx) => (
                  <button
                    key={step.id}
                    type="button"
                    aria-current={stepIndex === idx ? "step" : undefined}
                    className={`form-step-nav-btn ${stepIndex === idx ? "is-active" : ""}`}
                    onClick={() => setStepIndex(idx)}
                  >
                    <span className="form-step-nav-num">{idx + 1}</span>
                    <span style={{ fontWeight: 700, fontSize: "0.9rem", color: "var(--ink-950)" }}>
                      {step.label}
                    </span>
                  </button>
                ))}
              </div>
            </aside>

            {/* Active Step Workspace */}
            <article className="form-workspace-card">
              <h2>{currentStep.heading}</h2>
              <p className="form-workspace-desc">{currentStep.description}</p>

              {currentStep.fields && (
                <div>
                  {currentStep.fields.map((field) => (
                    <div className="form-field-group" key={field.key}>
                      <label htmlFor={`guide-${field.key}`}>{field.label}</label>
                      <input
                        id={`guide-${field.key}`}
                        type="text"
                        className="form-field-input"
                        value={formValues[field.key] || ""}
                        onChange={(event) => handleFieldChange(field.key, event.target.value)}
                        placeholder={field.placeholder}
                      />
                      <span className="form-field-hint">{field.hint}</span>
                    </div>
                  ))}
                </div>
              )}

              {currentStep.checklist && (
                <div>
                  <p style={{ fontSize: "0.86rem", fontWeight: 600, color: "var(--ink-700)" }}>
                    {pageCopy.checklistHint}
                  </p>
                  <div className="checklist-items">
                    {currentStep.checklist.map((item) => {
                      const checked = Boolean(checkedDocs[item.id]);
                      return (
                        <label
                          key={item.id}
                          className={`checklist-row ${checked ? "is-checked" : ""}`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleDoc(item.id)}
                          />
                          <span style={{ fontSize: "0.91rem", color: "var(--ink-900)" }}>
                            {item.label}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

              {currentStep.id === "review" && (
                <div>
                  <p style={{ fontSize: "0.92rem", color: "var(--ink-600)", marginBottom: "0.5rem" }}>
                    {pageCopy.reviewBody}
                  </p>
                  <div className="review-summary-grid">
                    {allProfileFields.map((field) => (
                      <div className="review-summary-item" key={field.key}>
                        <div className="review-summary-label">{field.label}</div>
                        <div className="review-summary-val">
                          {formValues[field.key]?.trim() || pageCopy.reviewEmptyField}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="modal-list" style={{ marginTop: "1rem" }}>
                    <li>
                      <span style={{ color: "var(--emerald-600)", flexShrink: 0 }}>
                        <Icon name="checklist" size={16} />
                      </span>
                      <span>
                        {pageCopy.reviewChecklistDone
                          .replace("{done}", String(checkedCount))
                          .replace("{total}", String(checklistItems.length))}
                      </span>
                    </li>
                  </div>
                </div>
              )}

              <div className="helper-callout" style={{ marginTop: "1.4rem" }}>
                <span className="helper-callout-icon">
                  <Icon name="sparkles" size={18} />
                </span>
                <div>
                  <strong>{pageCopy.helperLabel}:</strong> {currentStep.tip}
                </div>
              </div>

              <div className="form-nav-actions">
                <button
                  type="button"
                  className="btn btn-ghost-light btn-sm"
                  disabled={stepIndex === 0}
                  onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
                >
                  {pageCopy.prevBtn}
                </button>

                {stepIndex < steps.length - 1 ? (
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => setStepIndex((prev) => Math.min(steps.length - 1, prev + 1))}
                  >
                    {pageCopy.nextBtn}
                    <Icon name="arrowRight" size={15} />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-outline-accent btn-sm"
                    onClick={handleRestart}
                  >
                    {pageCopy.restartBtn}
                  </button>
                )}
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}

export default FormGuidePage;
