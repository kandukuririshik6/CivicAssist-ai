import { useEffect, useState } from "react";
import { Icon } from "./assets/brand-icons.jsx";
import AiConversationPreview from "./components/AiConversationPreview.jsx";
import FloatingChatbot from "./components/FloatingChatbot.jsx";
import Footer from "./components/Footer.jsx";
import HeroSection from "./components/HeroSection.jsx";
import HowItWorksSection from "./components/HowItWorksSection.jsx";
import Modal from "./components/Modal.jsx";
import MultilingualShowcase from "./components/MultilingualShowcase.jsx";
import Navbar from "./components/Navbar.jsx";
import PopularSchemesSection from "./components/PopularSchemesSection.jsx";
import SmartFormShowcase from "./components/SmartFormShowcase.jsx";
import TrustSection from "./components/TrustSection.jsx";
import { UI_COPY } from "./data/content.js";

function App() {
  const [language, setLanguage] = useState("en");
  const [activeSection, setActiveSection] = useState("home");
  const [activeModalKey, setActiveModalKey] = useState(null);
  const [selectedScheme, setSelectedScheme] = useState(null);

  const copy = UI_COPY[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  // Track which major section is in view for active navbar highlight
  useEffect(() => {
    const sectionIds = ["home", "ai-preview", "schemes", "form-showcase", "assistant", "how-it-works", "trust"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { threshold: [0.2, 0.45], rootMargin: "-76px 0px -30% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleCloseModal = () => {
    setActiveModalKey(null);
    setSelectedScheme(null);
  };

  const activeModalData = activeModalKey ? copy.modals[activeModalKey] : null;

  return (
    <>
      <div className="boot-progress" aria-hidden="true" />

      <Navbar
        copy={copy}
        language={language}
        onLanguageChange={setLanguage}
        activeSection={activeSection}
        onOpenModal={setActiveModalKey}
      />

      <main>
        <HeroSection copy={copy} />
        <AiConversationPreview copy={copy} />
        <PopularSchemesSection copy={copy} onSelectScheme={setSelectedScheme} />
        <SmartFormShowcase copy={copy} onOpenModal={setActiveModalKey} />
        <MultilingualShowcase copy={copy} language={language} />
        <HowItWorksSection copy={copy} />
        <TrustSection copy={copy} />
      </main>

      <Footer copy={copy} onOpenModal={setActiveModalKey} />

      <FloatingChatbot siteLanguage={language} />

      {/* General info / preview modal */}
      <Modal
        isOpen={Boolean(activeModalData)}
        onClose={handleCloseModal}
        eyebrow={activeModalData?.eyebrow}
        eyebrowClass="eyebrow-blue"
        title={activeModalData?.title}
      >
        {activeModalData && (
          <>
            <p className="modal-body">{activeModalData.body}</p>

            {activeModalKey === "login" && (
              <div>
                <div className="modal-field">
                  <label htmlFor="preview-email">
                    {language === "te" ? "ఇమెయిల్ (ప్రివ్యూ మాత్రమే)" : "Email (disabled preview)"}
                  </label>
                  <input id="preview-email" type="email" value="student@example.com" disabled />
                </div>
                <div className="modal-field">
                  <label htmlFor="preview-password">
                    {language === "te" ? "పాస్‌వర్డ్ (ప్రివ్యూ మాత్రమే)" : "Password (disabled preview)"}
                  </label>
                  <input id="preview-password" type="password" value="••••••••" disabled />
                </div>
              </div>
            )}

            {activeModalData.items && (
              <ul className="modal-list">
                {activeModalData.items.map((item) => (
                  <li key={item}>
                    <span style={{ color: "#059669", flexShrink: 0 }}>
                      <Icon name="check" size={16} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="modal-notice">{activeModalData.notice}</div>

            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={handleCloseModal}
              >
                {language === "te" ? "మూసివేయండి" : "Close Preview"}
              </button>
            </div>
          </>
        )}
      </Modal>

      {/* Sample scheme details modal */}
      <Modal
        isOpen={Boolean(selectedScheme)}
        onClose={handleCloseModal}
        eyebrow={copy.schemes.demoBadge}
        eyebrowClass="eyebrow-coral"
        title={selectedScheme?.title}
      >
        {selectedScheme && (
          <>
            <p className="modal-body" style={{ marginBottom: "0.75rem" }}>
              <strong>{copy.schemes.audienceLabel}</strong> {selectedScheme.audience}
            </p>
            <p className="modal-body">{selectedScheme.description}</p>

            <ul className="modal-list">
              {selectedScheme.checklist.map((doc) => (
                <li key={doc}>
                  <span style={{ color: "#2563eb", flexShrink: 0 }}>
                    <Icon name="checklist" size={16} />
                  </span>
                  <span>{doc}</span>
                </li>
              ))}
            </ul>

            <div className="modal-notice">
              <strong>{copy.schemes.bannerTitle}</strong> {copy.schemes.bannerText}
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={handleCloseModal}
              >
                {language === "te" ? "మూసివేయండి" : "Close"}
              </button>
            </div>
          </>
        )}
      </Modal>
    </>
  );
}

export default App;
