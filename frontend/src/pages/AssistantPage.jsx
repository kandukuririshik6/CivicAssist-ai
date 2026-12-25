import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import mascot3D from "../assets/civic-mascot-3d.jpg";
import { Icon } from "../assets/brand-icons.jsx";
import { useChat } from "../context/ChatContext.jsx";
import { CHATBOT_COPY } from "../data/chatbotContent.js";

const WAVE_BARS = Array.from({ length: 16 }, (_, idx) => idx);

function AssistantPage({ copy, pagesCopy }) {
  const {
    chatLanguage,
    setChatLanguage,
    messages,
    isTyping,
    sendMessage,
    retryMessage,
    clearChat,
  } = useChat();

  const [inputValue, setInputValue] = useState("");
  const [showMicNotice, setShowMicNotice] = useState(false);
  const [isVoicePlaying, setIsVoicePlaying] = useState(false);
  const endRef = useRef(null);

  const chatCopy = CHATBOT_COPY[chatLanguage] || CHATBOT_COPY.en;
  const pageCopy = pagesCopy.assistantPage;

  useEffect(() => {
    if (messages.length > 0 || isTyping) {
      endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [messages, isTyping]);

  const handleSend = (text, suggestionId = null) => {
    if (isTyping) return;
    const sent = sendMessage(text, suggestionId, chatLanguage);
    if (sent) {
      setInputValue("");
      setShowMicNotice(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    handleSend(inputValue);
  };

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow eyebrow-violet">{pageCopy.eyebrow}</span>
          <h1 className="page-hero-title">{pageCopy.title}</h1>
          <p className="page-hero-subtitle">{pageCopy.subtitle}</p>
        </div>
      </section>

      <section className="section" style={{ background: "#f7f5ff", paddingTop: "2.75rem" }}>
        <div className="container">
          <div className="assistant-workspace-grid">
            {/* Main Dedicated Conversation Workspace */}
            <div>
              <div className="assistant-card">
                <header className="assistant-card-header">
                  <div className="chatbot-header-brand">
                    <div className="chatbot-header-avatar">
                      <img src={mascot3D} alt="" loading="lazy" decoding="async" />
                    </div>
                    <div>
                      <h2 className="chatbot-header-title">{pageCopy.workspaceTitle}</h2>
                      <div className="chatbot-header-status">
                        <span className="chatbot-header-dot" aria-hidden="true" />
                        {chatCopy.statusLabel}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
                    <div className="chatbot-lang-group" role="group" aria-label={chatCopy.langGroupAria}>
                      <button
                        type="button"
                        className={`chatbot-lang-btn ${chatLanguage === "en" ? "is-active" : ""}`}
                        aria-pressed={chatLanguage === "en"}
                        onClick={() => setChatLanguage("en")}
                      >
                        EN
                      </button>
                      <button
                        type="button"
                        className={`chatbot-lang-btn ${chatLanguage === "te" ? "is-active" : ""}`}
                        aria-pressed={chatLanguage === "te"}
                        onClick={() => setChatLanguage("te")}
                      >
                        తెలుగు
                      </button>
                    </div>

                    <button
                      type="button"
                      className="btn btn-dark-glass btn-sm"
                      aria-label={chatCopy.clearAria}
                      disabled={messages.length === 0 && !isTyping}
                      onClick={() => {
                        clearChat();
                        setShowMicNotice(false);
                      }}
                    >
                      {chatCopy.clearLabel}
                    </button>
                  </div>
                </header>

                <div className="chatbot-demo-banner" role="note">
                  <Icon name="info" size={14} />
                  <span>{chatCopy.demoBanner}</span>
                </div>

                <div
                  className="assistant-card-messages"
                  role="log"
                  aria-live="polite"
                  aria-relevant="additions"
                  aria-atomic="false"
                >
                  {messages.length === 0 ? (
                    <div>
                      <div className="chatbot-welcome-card" style={{ marginBottom: "1rem" }}>
                        <div className="chatbot-welcome-title">{pageCopy.emptyTitle}</div>
                        <p className="chatbot-welcome-text">{pageCopy.emptyBody}</p>
                      </div>
                      <span className="chatbot-suggestions-label">{chatCopy.suggestedLabel}</span>
                      <div className="assistant-suggestions-grid">
                        {chatCopy.suggestions.map((suggestion) => (
                          <button
                            key={suggestion.id}
                            type="button"
                            className="chatbot-chip"
                            disabled={isTyping}
                            onClick={() => handleSend(suggestion.text, suggestion.id)}
                          >
                            <span>{suggestion.text}</span>
                            <span className="chatbot-chip-arrow">
                              <Icon name="arrowRight" size={14} />
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`chat-item ${
                          msg.role === "user" ? "chat-item-user" : "chat-item-assistant"
                        }`}
                      >
                        <div className="chat-item-meta">
                          <span>{msg.role === "user" ? chatCopy.userTag : chatCopy.assistantTag}</span>
                          {msg.isDemo && <span className="chat-demo-pill">{chatCopy.demoTag}</span>}
                          {msg.isError && <span className="chat-error-pill">{chatCopy.errorTag}</span>}
                        </div>

                        {msg.isError ? (
                          <div className="chat-bubble-error" role="alert">
                            <p>{msg.text}</p>
                            <button
                              type="button"
                              className="chat-retry-btn"
                              disabled={isTyping}
                              onClick={() => retryMessage(msg)}
                            >
                              {chatCopy.retryLabel}
                            </button>
                          </div>
                        ) : (
                          <div
                            className={
                              msg.role === "user" ? "chat-bubble-user" : "chat-bubble-assistant"
                            }
                          >
                            {msg.text}
                          </div>
                        )}
                      </div>
                    ))
                  )}

                  {isTyping && (
                    <div className="chat-item chat-item-assistant" role="status">
                      <span className="sr-only">{chatCopy.typingLabel}</span>
                      <div className="chat-item-meta" aria-hidden="true">
                        <span>{chatCopy.assistantTag}</span>
                      </div>
                      <div className="typing-bubble" aria-hidden="true">
                        <span className="typing-dot" />
                        <span className="typing-dot" />
                        <span className="typing-dot" />
                      </div>
                    </div>
                  )}

                  <div ref={endRef} />
                </div>

                {showMicNotice && (
                  <div className="chatbot-mic-notice" role="status">
                    <span>{chatCopy.micNotice}</span>
                    <button
                      type="button"
                      aria-label={chatCopy.dismissGreeting}
                      onClick={() => setShowMicNotice(false)}
                      style={{ color: "#1e40af", flexShrink: 0 }}
                    >
                      <Icon name="close" size={14} />
                    </button>
                  </div>
                )}

                <form className="chatbot-composer" onSubmit={handleSubmit}>
                  <input
                    type="text"
                    className="chatbot-input"
                    value={inputValue}
                    onChange={(event) => setInputValue(event.target.value)}
                    placeholder={chatCopy.inputPlaceholder}
                    aria-label={chatCopy.inputPlaceholder}
                  />
                  <button
                    type="button"
                    className={`chatbot-mic-btn ${showMicNotice ? "is-active" : ""}`}
                    onClick={() => setShowMicNotice((prev) => !prev)}
                    aria-label={chatCopy.micAria}
                    aria-pressed={showMicNotice}
                  >
                    <Icon name="mic" size={17} />
                  </button>
                  <button
                    type="submit"
                    className="chatbot-send-btn"
                    disabled={!inputValue.trim() || isTyping}
                    aria-label={chatCopy.sendAria}
                  >
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M22 2L11 13" />
                      <path d="M22 2l-7 20-4-9-9-4 20-7z" />
                    </svg>
                  </button>
                </form>
              </div>

              <div className="assistant-shared-note">
                <Icon name="info" size={16} />
                <span>{pageCopy.sharedNote}</span>
              </div>
            </div>

            {/* Right: Voice Concept Panel */}
            <aside className="assistant-side-voice">
              <span className="eyebrow eyebrow-cyan-dark" style={{ marginBottom: "1.1rem" }}>
                {copy.showcase.eyebrow}
              </span>
              <h2>{pageCopy.voiceTitle}</h2>
              <p>{pageCopy.voiceSubtitle}</p>

              <div className={`voice-orb ${isVoicePlaying ? "is-playing" : ""}`} style={{ width: "110px", height: "110px", marginBottom: "1.15rem" }}>
                <Icon name={isVoicePlaying ? "speaker" : "mic"} size={38} />
              </div>

              <div className={`waveform ${isVoicePlaying ? "is-playing" : ""}`} aria-hidden="true">
                {WAVE_BARS.map((bar) => (
                  <span key={bar} className="wave-bar" />
                ))}
              </div>

              <button
                type="button"
                className={`btn ${isVoicePlaying ? "btn-dark-glass" : "btn-primary"} btn-sm`}
                onClick={() => setIsVoicePlaying((prev) => !prev)}
              >
                <Icon name={isVoicePlaying ? "speaker" : "mic"} size={16} />
                {isVoicePlaying ? copy.showcase.stopVoice : copy.showcase.playVoice}
              </button>

              <p className="voice-status-text">
                {isVoicePlaying ? copy.showcase.voiceActive : copy.showcase.voiceIdle}
              </p>

              <div className="voice-demo-note" style={{ marginTop: "1.2rem", textAlign: "left" }}>
                <Icon name="info" size={15} />
                <span>{copy.showcase.disclaimer}</span>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.55rem", marginTop: "1.4rem", width: "100%" }}>
                <Link to="/schemes" className="btn btn-dark-glass btn-sm" style={{ flex: 1 }}>
                  {pageCopy.backToSchemes}
                </Link>
                <Link to="/form-guide" className="btn btn-dark-glass btn-sm" style={{ flex: 1 }}>
                  {pageCopy.openFormGuide}
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

export default AssistantPage;
