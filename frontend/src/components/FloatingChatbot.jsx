import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import mascot3D from "../assets/civic-mascot-3d.jpg";
import { Icon } from "../assets/brand-icons.jsx";
import { useChat } from "../context/ChatContext.jsx";
import { CHATBOT_COPY } from "../data/chatbotContent.js";

function FloatingChatbot() {
  const { pathname } = useLocation();
  const isOnAssistantPage = pathname === "/assistant";
  const {
    chatLanguage,
    setChatLanguage,
    messages,
    isTyping,
    sendMessage: sendChatMessage,
    retryMessage,
    clearChat,
  } = useChat();

  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [showGreeting, setShowGreeting] = useState(false);
  const [showMicNotice, setShowMicNotice] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const launcherRef = useRef(null);
  const closeTimerRef = useRef(null);
  const restoreFocusRef = useRef(false);
  const greetingDismissedRef = useRef(false);
  const isClosingRef = useRef(false);
  const isOpenRef = useRef(false);
  const dialogTitleId = useId();
  const dialogDescId = useId();

  const copy = CHATBOT_COPY[chatLanguage] || CHATBOT_COPY.en;

  useEffect(() => {
    isOpenRef.current = isOpen;
  }, [isOpen]);

  useEffect(() => {
    isClosingRef.current = isClosing;
  }, [isClosing]);

  // Occasional friendly welcome tooltip when minimized (suppressed on /assistant)
  useEffect(() => {
    if (isOpen || isOnAssistantPage || greetingDismissedRef.current) {
      setShowGreeting(false);
      return undefined;
    }
    const timer = setTimeout(() => {
      if (!isOpenRef.current && !greetingDismissedRef.current) {
        setShowGreeting(true);
      }
    }, 3200);
    return () => clearTimeout(timer);
  }, [isOpen, isOnAssistantPage]);

  // Scroll to newest message / typing indicator only once a conversation starts
  useEffect(() => {
    if (isOpen && (messages.length > 0 || isTyping)) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [messages, isTyping, isOpen]);

  const closePanel = useCallback(() => {
    if (!isOpenRef.current || isClosingRef.current) return;
    isClosingRef.current = true;
    restoreFocusRef.current = true;
    setIsClosing(true);
    setShowMicNotice(false);
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      isClosingRef.current = false;
      isOpenRef.current = false;
      setIsOpen(false);
      setIsClosing(false);
      closeTimerRef.current = null;
    }, 180);
  }, []);

  // Restore focus to launcher after closing/minimizing unless a modal is active
  useEffect(() => {
    if (isOpen || !restoreFocusRef.current) return;
    restoreFocusRef.current = false;
    if (!document.body.classList.contains("modal-open")) {
      launcherRef.current?.focus();
    }
  }, [isOpen]);

  // Clean up close timer on unmount
  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    };
  }, []);

  // Focus composer once when panel opens (unless a modal is holding focus)
  useEffect(() => {
    if (!isOpen) return undefined;
    const focusTimer = setTimeout(() => {
      if (!document.body.classList.contains("modal-open")) {
        inputRef.current?.focus();
      }
    }, 220);
    return () => clearTimeout(focusTimer);
  }, [isOpen]);

  // Handle Escape key while open without interfering with page modals
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (event) => {
      if (event.key === "Escape" && !document.body.classList.contains("modal-open")) {
        closePanel();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, closePanel]);

  const openPanel = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    isClosingRef.current = false;
    isOpenRef.current = true;
    setIsClosing(false);
    setIsOpen(true);
    setShowGreeting(false);
    setHasUnread(false);
  };

  const handleClear = () => {
    clearChat();
    setShowMicNotice(false);
  };

  const handleSend = (text, suggestionId = null) => {
    if (isTyping) return;
    const sent = sendChatMessage(text, suggestionId, chatLanguage);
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
    <div className="chatbot-root">
      {isOpen ? (
        <section
          className={`chatbot-panel ${isClosing ? "is-closing" : ""}`}
          role="dialog"
          aria-modal="false"
          aria-labelledby={dialogTitleId}
          aria-describedby={dialogDescId}
        >
          {/* Branded Header */}
          <header className="chatbot-header">
            <div className="chatbot-header-brand">
              <div className="chatbot-header-avatar">
                <img src={mascot3D} alt="" loading="lazy" decoding="async" />
              </div>
              <div>
                <h2 id={dialogTitleId} className="chatbot-header-title">
                  {copy.brandName}
                </h2>
                <div className="chatbot-header-status">
                  <span className="chatbot-header-dot" aria-hidden="true" />
                  {copy.statusLabel}
                </div>
              </div>
            </div>

            <div className="chatbot-header-actions">
              <button
                type="button"
                className="chatbot-icon-btn"
                onClick={closePanel}
                aria-label={copy.minimizeAria}
                title={copy.minimizeAria}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                  <path d="M5 12h14" />
                </svg>
              </button>
              <button
                type="button"
                className="chatbot-icon-btn"
                onClick={closePanel}
                aria-label={copy.closeAria}
                title={copy.closeAria}
              >
                <Icon name="close" size={16} />
              </button>
            </div>
          </header>

          {/* Language & Clear Toolbar */}
          <div className="chatbot-toolbar">
            <div className="chatbot-lang-group" role="group" aria-label={copy.langGroupAria}>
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
              className="chatbot-clear-btn"
              onClick={handleClear}
              disabled={messages.length === 0 && !isTyping}
              aria-label={copy.clearAria}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
              </svg>
              <span>{copy.clearLabel}</span>
            </button>
          </div>

          {/* Transparent Demo Banner */}
          <div id={dialogDescId} className="chatbot-demo-banner" role="note">
            <Icon name="info" size={14} />
            <span>{copy.demoBanner}</span>
          </div>

          {/* Conversation Area (live region scoped only to messages & typing) */}
          <div
            className="chatbot-messages"
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            aria-atomic="false"
          >
            <div className="chatbot-welcome-card">
              <div className="chatbot-welcome-title">{copy.welcomeTitle}</div>
              <p className="chatbot-welcome-text">{copy.welcomeText}</p>
            </div>

            {messages.length === 0 && (
              <div className="chatbot-suggestions-wrap">
                <span className="chatbot-suggestions-label">{copy.suggestedLabel}</span>
                {copy.suggestions.map((suggestion) => (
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
            )}

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`chat-item ${
                  msg.role === "user" ? "chat-item-user" : "chat-item-assistant"
                }`}
              >
                <div className="chat-item-meta">
                  <span>{msg.role === "user" ? copy.userTag : copy.assistantTag}</span>
                  {msg.isDemo && <span className="chat-demo-pill">{copy.demoTag}</span>}
                  {msg.isError && <span className="chat-error-pill">{copy.errorTag}</span>}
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
                      {copy.retryLabel}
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
            ))}

            {isTyping && (
              <div className="chat-item chat-item-assistant" role="status">
                <span className="sr-only">{copy.typingLabel}</span>
                <div className="chat-item-meta" aria-hidden="true">
                  <span>{copy.assistantTag}</span>
                </div>
                <div className="typing-bubble" aria-hidden="true">
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Inline Mic Demo Notice */}
          {showMicNotice && (
            <div className="chatbot-mic-notice" role="status">
              <span>{copy.micNotice}</span>
              <button
                type="button"
                aria-label={copy.dismissGreeting}
                onClick={() => setShowMicNotice(false)}
                style={{ color: "#1e40af", flexShrink: 0 }}
              >
                <Icon name="close" size={14} />
              </button>
            </div>
          )}

          {/* Input Composer */}
          <form className="chatbot-composer" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              className="chatbot-input"
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
              placeholder={copy.inputPlaceholder}
              aria-label={copy.inputPlaceholder}
            />

            <button
              type="button"
              className={`chatbot-mic-btn ${showMicNotice ? "is-active" : ""}`}
              onClick={() => setShowMicNotice((prev) => !prev)}
              aria-label={copy.micAria}
              aria-pressed={showMicNotice}
              title={copy.micAria}
            >
              <Icon name="mic" size={17} />
            </button>

            <button
              type="submit"
              className="chatbot-send-btn"
              disabled={!inputValue.trim() || isTyping}
              aria-label={copy.sendAria}
              title={copy.sendAria}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 2L11 13" />
                <path d="M22 2l-7 20-4-9-9-4 20-7z" />
              </svg>
            </button>
          </form>
        </section>
      ) : (
        <>
          {showGreeting && (
            <div className="chatbot-greeting" role="status">
              <button
                type="button"
                className="chatbot-greeting-text"
                onClick={openPanel}
                style={{ textAlign: "left" }}
              >
                {copy.greetingTooltip}
              </button>
              <button
                type="button"
                className="chatbot-greeting-close"
                aria-label={copy.dismissGreeting}
                onClick={() => {
                  greetingDismissedRef.current = true;
                  setShowGreeting(false);
                }}
              >
                <Icon name="close" size={13} />
              </button>
            </div>
          )}

          <button
            ref={launcherRef}
            type="button"
            className="chatbot-launcher"
            onClick={openPanel}
            aria-label={copy.launcherAria}
            title={copy.brandName}
          >
            <div className="chatbot-launcher-inner" aria-hidden="true">
              <img
                src={mascot3D}
                alt=""
                loading="lazy"
                decoding="async"
                className="chatbot-launcher-img"
              />
            </div>
            {hasUnread && (
              <span className="chatbot-badge-dot" aria-hidden="true" />
            )}
          </button>
        </>
      )}
    </div>
  );
}

export default FloatingChatbot;
