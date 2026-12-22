import { useEffect, useRef, useState } from "react";

/**
 * Scroll-triggered reveal animation using IntersectionObserver.
 * Respects prefers-reduced-motion automatically via CSS and media query check.
 */
function Reveal({ children, className = "", delay = 0, scale = false }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -36px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ "--reveal-delay": `${delay}ms` }}
      className={`reveal ${scale ? "reveal-scale" : ""} ${
        isVisible ? "is-visible" : ""
      } ${className}`.trim()}
    >
      {children}
    </div>
  );
}

export default Reveal;
