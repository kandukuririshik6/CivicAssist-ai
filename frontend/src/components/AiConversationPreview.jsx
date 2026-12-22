import { useState } from "react";
import { Icon } from "../assets/brand-icons.jsx";
import Reveal from "./Reveal.jsx";

function AiConversationPreview({ copy }) {
  const data = copy.conversationPreview;
  const [activePromptId, setActivePromptId] = useState(data.prompts[0].id);

  const activePrompt =
    data.prompts.find((item) => item.id === activePromptId) || data.prompts[0];

  return (
    <section id="ai-preview" className="section ai-preview-section">
      <div className="container ai-split">
        <Reveal>
          <div>
            <span className="eyebrow eyebrow-violet">{data.eyebrow}</span>
            <h2 className="section-title">{data.title}</h2>
            <p className="section-subtitle">{data.subtitle}</p>

            <div className="prompt-selector-list" role="tablist" aria-label="Sample questions">
              {data.prompts.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={activePrompt.id === item.id}
                  className={`prompt-pill-btn ${
                    activePrompt.id === item.id ? "is-active" : ""
                  }`}
                  onClick={() => setActivePromptId(item.id)}
                >
                  <div>
                    <div className="prompt-pill-title">{item.label}</div>
                    <div className="prompt-pill-sub">{item.sub}</div>
                  </div>
                  <span className="prompt-pill-arrow">
                    <Icon name="arrowRight" size={16} />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={120} scale>
          <div className="ai-window" aria-live="polite">
            <div className="ai-window-bar">
              <div className="window-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="ai-window-label">
                <Icon name="sparkles" size={14} />
                {data.windowTitle}
              </span>
              <span className="demo-tag">
                <span className="demo-dot" aria-hidden="true" />
                UI Demo
              </span>
            </div>

            <div className="ai-window-body" key={activePrompt.id}>
              <div className="msg-row">
                <div className="msg-user">
                  <span className="msg-role">{data.userRole}</span>
                  {activePrompt.user}
                </div>
              </div>

              <div className="msg-row">
                <div className="msg-ai">
                  <span className="msg-role">{data.aiRole}</span>
                  <p>{activePrompt.ai}</p>
                  <div className="msg-citations">
                    {activePrompt.citations.map((cite) => (
                      <span className="citation-chip" key={cite}>
                        <Icon name="shield" size={12} />
                        {data.citationPrefix} {cite}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="ai-window-foot">
              <Icon name="info" size={15} />
              <span>{data.disclaimer}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default AiConversationPreview;
