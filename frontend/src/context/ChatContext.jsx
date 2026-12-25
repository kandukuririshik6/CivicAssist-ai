import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { CHATBOT_COPY } from "../data/chatbotContent.js";
import { sendAssistantMessage } from "../services/chatService.js";

const STORAGE_KEY = "civicassist_chat_history_v1";

function loadSessionMessages() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item) => item && typeof item.id === "string" && !item.isError)
      : [];
  } catch {
    return [];
  }
}

const ChatContext = createContext(null);

export function ChatProvider({ siteLanguage = "en", children }) {
  const [chatLanguage, setChatLanguage] = useState(siteLanguage);
  const [messages, setMessages] = useState(loadSessionMessages);
  const [isTyping, setIsTyping] = useState(false);

  const activeRequestIdRef = useRef(0);
  const abortControllerRef = useRef(null);
  const inFlightRef = useRef(false);

  useEffect(() => {
    setChatLanguage(siteLanguage);
  }, [siteLanguage]);

  useEffect(() => {
    try {
      const persistable = messages.filter((msg) => !msg.isError);
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(persistable));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [messages]);

  const cancelActiveRequest = useCallback(() => {
    activeRequestIdRef.current += 1;
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    inFlightRef.current = false;
  }, []);

  useEffect(() => {
    return () => cancelActiveRequest();
  }, [cancelActiveRequest]);

  const clearChat = useCallback(() => {
    cancelActiveRequest();
    setIsTyping(false);
    setMessages([]);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, [cancelActiveRequest]);

  const requestAssistantReply = useCallback(
    async ({ text, suggestionId = null, language, errorIdToRemove = null }) => {
      if (inFlightRef.current) return;

      const requestId = activeRequestIdRef.current + 1;
      activeRequestIdRef.current = requestId;

      const controller = new AbortController();
      abortControllerRef.current = controller;
      inFlightRef.current = true;

      if (errorIdToRemove) {
        setMessages((prev) => prev.filter((item) => item.id !== errorIdToRemove));
      }

      setIsTyping(true);

      try {
        const reply = await sendAssistantMessage({
          message: text,
          language,
          suggestionId,
          signal: controller.signal,
        });

        if (requestId !== activeRequestIdRef.current || controller.signal.aborted) {
          return;
        }

        setMessages((prev) => [...prev, reply]);
      } catch (error) {
        if (
          error?.name === "AbortError" ||
          requestId !== activeRequestIdRef.current ||
          controller.signal.aborted
        ) {
          return;
        }

        const activeCopy = CHATBOT_COPY[language] || CHATBOT_COPY.en;
        setMessages((prev) => [
          ...prev,
          {
            id: `error-${Date.now()}`,
            role: "assistant",
            isError: true,
            text: activeCopy.errorMessage,
            language,
            retryPayload: { text, suggestionId, language },
            timestamp: new Date().toISOString(),
          },
        ]);
      } finally {
        if (requestId === activeRequestIdRef.current) {
          abortControllerRef.current = null;
          inFlightRef.current = false;
          setIsTyping(false);
        }
      }
    },
    []
  );

  const sendMessage = useCallback(
    (text, suggestionId = null, languageOverride = null) => {
      const trimmed = text.trim();
      if (!trimmed || inFlightRef.current) return false;

      const lang = languageOverride || chatLanguage;
      const userMsg = {
        id: `user-${Date.now()}-${activeRequestIdRef.current + 1}`,
        role: "user",
        text: trimmed,
        language: lang,
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, userMsg]);
      requestAssistantReply({ text: trimmed, suggestionId, language: lang });
      return true;
    },
    [chatLanguage, requestAssistantReply]
  );

  const retryMessage = useCallback(
    (errorMsg) => {
      if (!errorMsg?.retryPayload || inFlightRef.current) return;
      requestAssistantReply({
        ...errorMsg.retryPayload,
        errorIdToRemove: errorMsg.id,
      });
    },
    [requestAssistantReply]
  );

  const value = {
    chatLanguage,
    setChatLanguage,
    messages,
    isTyping,
    sendMessage,
    retryMessage,
    clearChat,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) {
    throw new Error("useChat must be used within a ChatProvider.");
  }
  return ctx;
}
