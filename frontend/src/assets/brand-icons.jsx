/* Custom SVG icons, logo mark, CivicAssist AI mascot, and step illustrations */

export function BrandLogoMark({ size = 38 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="caLogoGrad" x1="4" y1="4" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="50%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="13" fill="url(#caLogoGrad)" />
      <path
        d="M22 10L32 14.8V22.2C32 28.4 27.6 32.8 22 34.8C16.4 32.8 12 28.4 12 22.2V14.8L22 10Z"
        fill="rgba(255,255,255,0.16)"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M17.5 22.3L20.6 25.4L26.8 18.8"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="32.5" cy="11.5" r="3" fill="#34d399" stroke="#070d1f" strokeWidth="1.4" />
    </svg>
  );
}

export function Icon({ name, size = 22 }) {
  const props = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
  };

  switch (name) {
    case "compass":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5" />
        </svg>
      );
    case "sparkles":
      return (
        <svg {...props}>
          <path d="M12 3l1.9 5.3L19 10l-5.1 1.7L12 17l-1.9-5.3L5 10l5.1-1.7L12 3z" />
          <path d="M19 16l.7 1.9L21.5 18.5l-1.8.6L19 21l-.7-1.9-1.8-.6 1.8-.6L19 16z" />
        </svg>
      );
    case "form":
      return (
        <svg {...props}>
          <rect x="5" y="3" width="14" height="18" rx="2.5" />
          <path d="M9 8h6M9 12h6M9 16h3.5" />
        </svg>
      );
    case "mic":
      return (
        <svg {...props}>
          <rect x="9" y="3" width="6" height="11" rx="3" />
          <path d="M5 11a7 7 0 0 0 14 0" />
          <path d="M12 18v3M8 21h8" />
        </svg>
      );
    case "checklist":
      return (
        <svg {...props}>
          <path d="M9 6h11M9 12h11M9 18h11" />
          <path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2" />
        </svg>
      );
    case "shield":
      return (
        <svg {...props}>
          <path d="M12 3l8 3.5v5.5c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10V6.5L12 3z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case "link":
      return (
        <svg {...props}>
          <path d="M10 13a5 5 0 0 0 7.1.1l2.8-2.8a5 5 0 0 0-7.1-7.1L11 5" />
          <path d="M14 11a5 5 0 0 0-7.1-.1L4.1 13.7a5 5 0 1 0 7.1 7.1L13 19" />
        </svg>
      );
    case "book":
      return (
        <svg {...props}>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16z" />
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        </svg>
      );
    case "check":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M8.5 12.2l2.4 2.4 4.8-5" />
        </svg>
      );
    case "lock":
      return (
        <svg {...props}>
          <rect x="5" y="11" width="14" height="10" rx="2.5" />
          <path d="M8 11V8a4 4 0 0 1 8 0v3" />
        </svg>
      );
    case "globe":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18" />
        </svg>
      );
    case "chat":
      return (
        <svg {...props}>
          <path d="M4 6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-6l-4.5 4v-4H7a3 3 0 0 1-3-3V6z" />
        </svg>
      );
    case "speaker":
      return (
        <svg {...props}>
          <path d="M11 5L6 9H3v6h3l5 4V5z" />
          <path d="M15.5 8.5a5 5 0 0 1 0 7" />
          <path d="M18.5 5.5a9 9 0 0 1 0 13" />
        </svg>
      );
    case "arrowRight":
      return (
        <svg {...props}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );
    case "chevronDown":
      return (
        <svg {...props}>
          <path d="M6 9l6 6 6-6" />
        </svg>
      );
    case "menu":
      return (
        <svg {...props}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      );
    case "close":
      return (
        <svg {...props}>
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      );
    case "info":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5M12 8h.01" />
        </svg>
      );
    case "users":
      return (
        <svg {...props}>
          <circle cx="9" cy="8" r="3" />
          <path d="M3 19a6 6 0 0 1 12 0" />
          <circle cx="17" cy="9" r="2.2" />
          <path d="M16 14.5a4.5 4.5 0 0 1 5 4.5" />
        </svg>
      );
    default:
      return null;
  }
}

export function MascotIllustration({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 280 280"
      fill="none"
      role="img"
      aria-label="CivicAssist AI friendly assistant illustration"
    >
      <defs>
        <linearGradient id="mBodyGrad" x1="65" y1="60" x2="215" y2="230" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="50%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#6d28d9" />
        </linearGradient>
        <linearGradient id="mShellGrad" x1="80" y1="45" x2="200" y2="175" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="55%" stopColor="#93c5fd" />
          <stop offset="100%" stopColor="#c4b5fd" />
        </linearGradient>
        <linearGradient id="mVisorGrad" x1="86" y1="95" x2="194" y2="152" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#050b1d" />
          <stop offset="100%" stopColor="#111d42" />
        </linearGradient>
        <linearGradient id="mAccentGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
        <filter id="mGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="140" cy="248" rx="64" ry="12" fill="rgba(56, 189, 248, 0.22)" />

      {/* Antenna */}
      <line x1="140" y1="56" x2="140" y2="34" stroke="#60a5fa" strokeWidth="5" strokeLinecap="round" />
      <circle cx="140" cy="27" r="9" fill="#22d3ee" filter="url(#mGlow)" />
      <circle cx="137" cy="24" r="2.8" fill="#ffffff" />

      {/* Left & Right Ear pods */}
      <rect x="44" y="102" width="22" height="44" rx="11" fill="url(#mAccentGrad)" />
      <rect x="214" y="102" width="22" height="44" rx="11" fill="url(#mAccentGrad)" />

      {/* Head shell */}
      <rect
        x="62"
        y="56"
        width="156"
        height="118"
        rx="48"
        fill="url(#mShellGrad)"
        stroke="rgba(255,255,255,0.72)"
        strokeWidth="2.5"
      />

      {/* Inner dark visor */}
      <rect
        x="82"
        y="80"
        width="116"
        height="68"
        rx="28"
        fill="url(#mVisorGrad)"
        stroke="rgba(56,189,248,0.45)"
        strokeWidth="2"
      />

      {/* Glowing eyes */}
      <g filter="url(#mGlow)">
        <ellipse cx="116" cy="112" rx="10" ry="12" fill="#22d3ee" />
        <ellipse cx="164" cy="112" rx="10" ry="12" fill="#22d3ee" />
      </g>
      <circle cx="119" cy="107" r="3.5" fill="#ffffff" />
      <circle cx="167" cy="107" r="3.5" fill="#ffffff" />

      {/* Friendly smile */}
      <path
        d="M126 132C132 139 148 139 154 132"
        stroke="#34d399"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Floating torso */}
      <path
        d="M90 186C90 177 97 170 106 170H174C183 170 190 177 190 186V198C190 220 172 234 140 234C108 234 90 220 90 198V186Z"
        fill="url(#mBodyGrad)"
        stroke="rgba(147,197,253,0.55)"
        strokeWidth="2"
      />

      {/* Chest emblem (shield + check) */}
      <path
        d="M140 184L156 190V201C156 210 149 216 140 219C131 216 124 210 124 201V190L140 184Z"
        fill="rgba(255,255,255,0.16)"
        stroke="#67e8f9"
        strokeWidth="2"
      />
      <path
        d="M134 201.5L138 205.5L146.5 196.5"
        stroke="#34d399"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Decorative sparkle accents */}
      <path d="M40 58l2.5 7 7 2.5-7 2.5L40 77l-2.5-7-7-2.5 7-2.5L40 58z" fill="#fb923c" opacity="0.9" />
      <path d="M238 66l2 5.5 5.5 2-5.5 2L238 81l-2-5.5-5.5-2 5.5-2L238 66z" fill="#22d3ee" opacity="0.9" />
      <circle cx="242" cy="186" r="5" fill="#a78bfa" opacity="0.85" />
    </svg>
  );
}

export function StepIllustration({ type }) {
  if (type === "discover") {
    return (
      <svg className="step-illustration" viewBox="0 0 120 92" fill="none" aria-hidden="true">
        <rect x="14" y="14" width="66" height="60" rx="12" fill="#ffffff" stroke="#c7d2fe" strokeWidth="2" />
        <rect x="26" y="28" width="42" height="6" rx="3" fill="#2563eb" opacity="0.8" />
        <rect x="26" y="41" width="32" height="6" rx="3" fill="#7c3aed" opacity="0.72" />
        <rect x="26" y="54" width="38" height="6" rx="3" fill="#06b6d4" opacity="0.75" />
        <circle cx="82" cy="49" r="19" fill="#ffffff" stroke="#2563eb" strokeWidth="3" />
        <circle cx="82" cy="49" r="8" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" />
        <line x1="96" y1="63" x2="108" y2="75" stroke="#7c3aed" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "understand") {
    return (
      <svg className="step-illustration" viewBox="0 0 120 92" fill="none" aria-hidden="true">
        <rect x="18" y="12" width="84" height="68" rx="14" fill="#ffffff" stroke="#ddd6fe" strokeWidth="2" />
        <circle cx="38" cy="31" r="7.5" fill="#d1fae5" stroke="#059669" strokeWidth="2" />
        <path d="M35 31l2 2 4-4" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="52" y="28" width="38" height="6" rx="3" fill="#1e293b" opacity="0.82" />
        <circle cx="38" cy="51" r="7.5" fill="#d1fae5" stroke="#059669" strokeWidth="2" />
        <path d="M35 51l2 2 4-4" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="52" y="48" width="32" height="6" rx="3" fill="#7c3aed" opacity="0.78" />
        <rect x="30" y="65" width="60" height="5" rx="2.5" fill="#c4b5fd" />
      </svg>
    );
  }
  return (
    <svg className="step-illustration" viewBox="0 0 120 92" fill="none" aria-hidden="true">
      <rect x="16" y="14" width="84" height="64" rx="14" fill="#ffffff" stroke="#bae6fd" strokeWidth="2" />
      <rect x="28" y="27" width="58" height="10" rx="5" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.5" />
      <rect x="28" y="44" width="42" height="10" rx="5" fill="#f5f3ff" stroke="#c4b5fd" strokeWidth="1.5" />
      <circle cx="88" cy="59" r="15" fill="#059669" />
      <path d="M82 59l4 4 8-8" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="28" y="62" width="32" height="6" rx="3" fill="#fb923c" opacity="0.85" />
    </svg>
  );
}
