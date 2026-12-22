import { useEffect, useRef, useState } from "react";
import mascot3D from "../assets/civic-mascot-3d.jpg";
import { Icon } from "../assets/brand-icons.jsx";
import { CHATBOT_COPY } from "../data/chatbotContent.js";
import { sendAssistantMessage } from "../services/chatService.js";

const STORAGE_KEY = "civicassist_chat_history_v1";

function loadSessionMessages() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function FloatingChatbot({ siteLanguage = "en" }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [chatLanguage, setChatLanguage] = useState(siteLanguage);
  const [messages, setMessages] = useState(loadSessionMessages);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showGreeting, setShowGreeting] = useState(false);
  const [showMicNotice, setShowMicNotice] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const closeTimerRef = useRef(null);
  const greetingDismissedRef = useRef(false);

  const copy = CHATBOT_COPY[chatLanguage] || CHATBOT_COPY.en;

  // Sync chat language only when closed so user's in-panel choice stays preserved while open
  useEffect(() => {
    if (!isOpen) {
      setChatLanguage(siteLanguage);
    }
  }, [siteLanguage, isOpen]);

  // Persist conversation history across page scrolling and soft reloads in the session
  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [messages]);

  // Occasional friendly welcome tooltip when minimized
  useEffect(() => {
    if (isOpen || greetingDismissedRef.current) return undefined;
    const timer = setTimeout(() => {
      if (!isOpen && !greetingDismissedRef.current) {
        setShowGreeting(true);
      }
    }, 3200);
    return () => clearTimeout(timer);
  }, [isOpen]);

  // Scroll to newest message / typing indicator only once a conversation starts
  useEffect(() => {
    if (isOpen && (messages.length > 0 || isTyping)) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [messages, isTyping, isOpen]);

  // Clean close animation helper
  const closePanel = () => {
    if (!isOpen || isClosing) return;
    setIsClosing(true);
    setShowMicNotice(false);
    closeTimerRef.current = setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
    }, 180);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  // Focus composer & support Escape key while open
  useEffect(() => {
    if (!isOpen) return undefined;
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 220);

    const handleKey = (event) => {
      if (event.key === "Escape") {
        // Only handle Escape when no global modal is open
        if (!document.body.classList.contains("modal-open")) {
          closePanel();
        }
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKey);
    };
  });

  const openPanel = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setIsClosing(false);
    setIsOpen(true);
    setShowGreeting(false);
    setHasUnread(false);
  };

  const handleClear = () => {
    setMessages([]);
    setShowMicNotice(false);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const sendMessage = async (text, suggestionId = null) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
      language: chatLanguage,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setShowMicNotice(false);
    setIsTyping(true);

    try {
      const reply = await sendAssistantMessage({
        message: trimmed,
        language: chatLanguage,
        suggestionId,
      });
      setMessages((prev) => [...prev, reply]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(inputValue);
  };

  return (
    <div className="chatbot-root" aria-live="polite">
      {isOpen ? (
        <section
          className={`chatbot-panel ${isClosing ? "is-closing" : ""}`}
          role="dialog"
          aria-modal="false"
          aria-label={copy.brandName}
        >
          {/* Branded Header */}
          <header className="chatbot-header">
            <div className="chatbot-header-brand">
              <div className="chatbot-header-avatar">
                <img src={mascot3D} alt="" />
              </div>
              <div>
                <div className="chatbot-header-title">{copy.brandName}</div>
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
            <div className="chatbot-lang-group" role="group" aria-label="Chatbot language">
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
          <div className="chatbot-demo-banner" role="note">
            <Icon name="info" size={14} />
            <span>{copy.demoBanner}</span>
          </div>

          {/* Conversation Area */}
          <div className="chatbot-messages">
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
                    onClick={() => sendMessage(suggestion.text, suggestion.id)}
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
                </div>
                <div
                  className={
                    msg.role === "user" ? "chat-bubble-user" : "chat-bubble-assistant"
                  }
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="chat-item chat-item-assistant" aria-label={copy.typingLabel}>
                <div className="chat-item-meta">
                  <span>{copy.assistantTag}</span>
                </div>
                <div className="typing-bubble">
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
            type="button"
            className="chatbot-launcher"
            onClick={openPanel}
            aria-label={copy.launcherAria}
            title={copy.brandName}
          >
            <div className="chatbot-launcher-inner">
              <img
                src={mascot3D}
                alt="CivicAssist AI robot assistant"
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
