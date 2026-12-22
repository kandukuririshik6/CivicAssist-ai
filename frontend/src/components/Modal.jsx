import { useEffect } from "react";
import { Icon } from "../assets/brand-icons.jsx";

function Modal({ isOpen, onClose, title, eyebrow, eyebrowClass = "eyebrow-light", children }) {
  useEffect(() => {
    if (!isOpen) return;

    document.body.classList.add("modal-open");
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="civic-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close dialog"
        >
          <Icon name="close" size={18} />
        </button>

        {eyebrow && (
          <div className={`eyebrow ${eyebrowClass} modal-eyebrow`}>
            {eyebrow}
          </div>
        )}

        <h2 id="civic-modal-title" className="modal-title">
          {title}
        </h2>

        {children}
      </div>
    </div>
  );
}

export default Modal;
