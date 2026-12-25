import { CHATBOT_COPY } from "../data/chatbotContent.js";

/**
 * Modular chat service layer.
 *
 * Phase 2 / 3.1A: Returns clearly labelled predefined demonstration responses
 * with zero external API calls and zero invented official government claims.
 *
 * Future Phase (FastAPI integration):
 * Replace the simulated delay and `resolveDemoResponse` inside
 * `sendAssistantMessage` with a `fetch(..., { signal })` call to your
 * backend/AI service endpoint (e.g. via `import.meta.env.VITE_API_BASE_URL`).
 * Never place private LLM API keys in frontend code.
 */

function createAbortError() {
  if (typeof DOMException === "function") {
    return new DOMException("Chat request cancelled.", "AbortError");
  }
  const error = new Error("Chat request cancelled.");
  error.name = "AbortError";
  return error;
}

function waitWithSignal(delayMs, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(createAbortError());
      return;
    }

    const handleAbort = () => {
      clearTimeout(timerId);
      reject(createAbortError());
    };

    const timerId = setTimeout(() => {
      signal?.removeEventListener("abort", handleAbort);
      resolve();
    }, delayMs);

    signal?.addEventListener("abort", handleAbort, { once: true });
  });
}

function resolveDemoResponse(message, language) {
  const copy = CHATBOT_COPY[language]?.responses || CHATBOT_COPY.en.responses;
  const normalized = message.toLowerCase();

  if (
    normalized.includes("scholarship") ||
    normalized.includes("college") ||
    normalized.includes("స్కాలర్") ||
    normalized.includes("కళాశాల")
  ) {
    return copy.collegeScholarships;
  }

  if (
    normalized.includes("eligib") ||
    normalized.includes("qualify") ||
    normalized.includes("అర్హు") ||
    normalized.includes("అర్హత")
  ) {
    return copy.eligibility;
  }

  if (
    normalized.includes("document") ||
    normalized.includes("certificate") ||
    normalized.includes("upload") ||
    normalized.includes("పత్ర")
  ) {
    return copy.documents;
  }

  if (
    normalized.includes("fill") ||
    normalized.includes("form") ||
    normalized.includes("apply") ||
    normalized.includes("ఫారమ్") ||
    normalized.includes("దరఖాస్తు")
  ) {
    return copy.formGuide;
  }

  if (
    normalized.includes("understand") ||
    normalized.includes("explain") ||
    normalized.includes("scheme") ||
    normalized.includes("అర్థం") ||
    normalized.includes("పథక")
  ) {
    return copy.understandScheme;
  }

  return copy.fallback;
}

export async function sendAssistantMessage({
  message,
  language = "en",
  suggestionId = null,
  signal,
}) {
  // Brief simulated delay so the typing indicator feels responsive and natural.
  // Respects AbortSignal so clearing chat or unmounting cancels immediately.
  const delayMs = 680 + Math.floor(Math.random() * 420);
  await waitWithSignal(delayMs, signal);

  if (signal?.aborted) {
    throw createAbortError();
  }

  const langCopy = CHATBOT_COPY[language]?.responses || CHATBOT_COPY.en.responses;

  let text;
  if (suggestionId === "college-scholarships") {
    text = langCopy.collegeScholarships;
  } else if (suggestionId === "eligibility-check") {
    text = langCopy.eligibility;
  } else if (suggestionId === "required-documents") {
    text = langCopy.documents;
  } else if (suggestionId === "form-guide") {
    text = langCopy.formGuide;
  } else if (suggestionId === "understand-scheme") {
    text = langCopy.understandScheme;
  } else {
    text = resolveDemoResponse(message, language);
  }

  return {
    id: `assistant-${Date.now()}`,
    role: "assistant",
    text,
    isDemo: true,
    language,
    timestamp: new Date().toISOString(),
  };
}
