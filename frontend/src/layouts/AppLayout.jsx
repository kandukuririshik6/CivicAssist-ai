import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Icon } from "../assets/brand-icons.jsx";
import FloatingChatbot from "../components/FloatingChatbot.jsx";
import Footer from "../components/Footer.jsx";
import Modal from "../components/Modal.jsx";
import Navbar from "../components/Navbar.jsx";

function AppLayout({
  copy,
  language,
  onLanguageChange,
  activeModalKey,
  onOpenModal,
  selectedScheme,
  onCloseModal,
}) {
  const { pathname } = useLocation();

  // Reset scroll cleanly to top and update browser tab title per route
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });

    const titles = {
      "/": `${copy.brandTag} — CivicAssist AI`,
      "/schemes": `${copy.nav.schemes} — CivicAssist AI`,
      "/assistant": `${copy.nav.assistant} — CivicAssist AI`,
      "/form-guide": `${copy.nav.formGuide} — CivicAssist AI`,
      "/resources": `${copy.nav.resources} — CivicAssist AI`,
    };
    document.title = titles[pathname] || "CivicAssist AI";
  }, [pathname, copy.brandTag, copy.nav.schemes, copy.nav.assistant, copy.nav.formGuide, copy.nav.resources]);

  const activeModalData = activeModalKey ? copy.modals[activeModalKey] : null;
  const closeDialogLabel = language === "te" ? "డైలాగ్ మూసివేయండి" : "Close dialog";

  return (
    <>
      <a href="#main-content" className="skip-link">
        {language === "te" ? "ప్రధాన విషయానికి వెళ్ళండి" : "Skip to main content"}
      </a>

      <div className="boot-progress" aria-hidden="true" />

      <Navbar
        copy={copy}
        language={language}
        onLanguageChange={onLanguageChange}
        onOpenModal={onOpenModal}
      />

      <main id="main-content" className="app-main">
        <Outlet />
      </main>

      <Footer copy={copy} onOpenModal={onOpenModal} />

      <FloatingChatbot />

      {/* General info / preview modal */}
      <Modal
        isOpen={Boolean(activeModalData)}
        onClose={onCloseModal}
        eyebrow={activeModalData?.eyebrow}
        eyebrowClass="eyebrow-blue"
        closeLabel={closeDialogLabel}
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
                onClick={onCloseModal}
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
        onClose={onCloseModal}
        eyebrow={copy.schemes.demoBadge}
        eyebrowClass="eyebrow-coral"
        closeLabel={closeDialogLabel}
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
                onClick={onCloseModal}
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

export default AppLayout;
