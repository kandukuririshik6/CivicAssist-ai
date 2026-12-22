export const UI_COPY = {
  en: {
    brandTag: "Scheme & Form Guide",
    nav: {
      home: "Home",
      schemes: "Explore Schemes",
      assistant: "AI Assistant",
      formGuide: "Form Guide",
      resources: "Resources",
      login: "Login",
      dropdown: [
        {
          id: "how",
          href: "#how-it-works",
          title: "How CivicAssist Works",
          desc: "3-step guided workflow overview",
        },
        {
          id: "showcase",
          href: "#assistant",
          title: "Multilingual & Voice Demo",
          desc: "English & Telugu concept preview",
        },
        {
          id: "trust",
          href: "#trust",
          title: "Trust & Transparency",
          desc: "Source-referenced design principles",
        },
        {
          id: "arch",
          action: "architecture",
          title: "Platform Architecture",
          desc: "Phase 1 & 2 service overview",
        },
      ],
    },
    hero: {
      badge: "Phase 2 UI Preview · Multilingual & Voice Concept",
      titleStart: "Government Schemes,",
      titleHighlight: "Made Simple.",
      description:
        "CivicAssist AI helps students and citizens discover relevant public schemes, understand documents clearly, and navigate application forms with planned English & Telugu voice guidance.",
      primaryCta: "Explore Government Schemes",
      secondaryCta: "Ask AI Assistant",
      highlights: [
        "English & Telugu Ready",
        "Plain-Language Guidance",
        "Source-First Design",
      ],
      previewCards: {
        discovery: {
          title: "Scheme Discovery",
          sub: "Curated categories for students & citizens",
        },
        eligibility: {
          title: "Eligibility Guide",
          sub: "Checklist preview · Official data pending",
        },
        form: {
          title: "Smart Form Help",
          sub: "Step-by-step field explanations",
        },
        voice: {
          title: "Voice Assistance",
          sub: "English / తెలుగు concept preview",
        },
      },
      demoCaption: "Visual concept preview — live AI and speech engines are not yet connected.",
    },
    quickAccess: {
      eyebrow: "Quick Access",
      title: "Everything You Need in One Guided Workspace",
      subtitle:
        "Explore the core workflows designed to make public welfare schemes easier to understand and apply for.",
      exploreLabel: "Preview",
      items: [
        {
          id: "find",
          icon: "compass",
          accent: "accent-blue",
          title: "Find Government Schemes",
          description:
            "Browse organized welfare and scholarship categories tailored for students and households.",
          target: "#schemes",
        },
        {
          id: "assistant",
          icon: "sparkles",
          accent: "accent-violet",
          title: "AI Scheme Assistant",
          description:
            "See how conversational guidance will explain schemes in simple, everyday language.",
          target: "#assistant",
        },
        {
          id: "form",
          icon: "form",
          accent: "accent-cyan",
          title: "Smart Form Guidance",
          description:
            "Preview step-by-step prompts designed to reduce mistakes while filling application forms.",
          modalKey: "formGuide",
        },
        {
          id: "voice",
          icon: "mic",
          accent: "accent-emerald",
          title: "Voice Assistance",
          description:
            "Explore the planned English and Telugu voice input and spoken response experience.",
          target: "#assistant",
        },
        {
          id: "docs",
          icon: "checklist",
          accent: "accent-orange",
          title: "Document Checklist",
          description:
            "Understand how required document lists will be organized before you start an application.",
          modalKey: "checklist",
        },
      ],
    },
    schemes: {
      eyebrow: "Sample Catalogue",
      title: "Popular Student Welfare & Scholarship Schemes",
      subtitle:
        "Preview cards showing how scheme listings will be organized for students and citizens.",
      bannerTitle: "Demonstration Content Only:",
      bannerText:
        "The entries below are placeholder samples created strictly for UI preview. No real eligibility criteria, benefit amounts, or official claims are listed until verified government sources are integrated.",
      filters: [
        { id: "all", label: "All Samples" },
        { id: "scholarships", label: "Scholarships" },
        { id: "skills", label: "Skill Training" },
        { id: "hostel", label: "Hostel & Study" },
      ],
      demoBadge: "Demo Sample",
      audienceLabel: "Audience:",
      sampleFooter: "Unverified placeholder entry",
      viewDetails: "View Details",
      items: [
        {
          id: "demo-1",
          category: "scholarships",
          categoryLabel: "Scholarships",
          title: "Undergraduate Merit Scholarship (Sample)",
          audience: "College & University Students",
          description:
            "Demonstration listing illustrating how tuition and academic support schemes will appear in the catalogue.",
          checklist: [
            "Sample placeholder: Identity proof reference",
            "Sample placeholder: Academic record summary",
            "Sample placeholder: Institution enrollment note",
          ],
        },
        {
          id: "demo-2",
          category: "scholarships",
          categoryLabel: "Scholarships",
          title: "Pre-Matric Student Support Grant (Sample)",
          audience: "School Students & Families",
          description:
            "Placeholder entry showing how school-level assistance programs will be summarized in plain language.",
          checklist: [
            "Sample placeholder: Student enrollment proof",
            "Sample placeholder: Guardian contact details",
            "Sample placeholder: Official portal reference link",
          ],
        },
        {
          id: "demo-3",
          category: "skills",
          categoryLabel: "Skill Training",
          title: "Youth Digital Skill Program (Sample)",
          audience: "Recent Graduates & Learners",
          description:
            "Sample card demonstrating how certification and career-readiness training initiatives can be discovered.",
          checklist: [
            "Sample placeholder: Course track preference",
            "Sample placeholder: Basic registration profile",
            "Sample placeholder: Training center listing",
          ],
        },
        {
          id: "demo-4",
          category: "hostel",
          categoryLabel: "Hostel & Study",
          title: "Student Hostel Accommodation Aid (Sample)",
          audience: "Outstation Higher-Ed Students",
          description:
            "Illustrative listing for residential and study-environment support programs awaiting official data sync.",
          checklist: [
            "Sample placeholder: College admission confirmation",
            "Sample placeholder: Residence category note",
            "Sample placeholder: Application window notice",
          ],
        },
        {
          id: "demo-5",
          category: "skills",
          categoryLabel: "Skill Training",
          title: "Technical Apprenticeship Bridge (Sample)",
          audience: "Diploma & Engineering Students",
          description:
            "Demonstration entry previewing how internship and hands-on technical guidance programs will be displayed.",
          checklist: [
            "Sample placeholder: Academic discipline details",
            "Sample placeholder: Skill interest selection",
            "Sample placeholder: Mentor program overview",
          ],
        },
        {
          id: "demo-6",
          category: "hostel",
          categoryLabel: "Hostel & Study",
          title: "Higher Studies Device & Book Aid (Sample)",
          audience: "Eligible Demo Cohort",
          description:
            "Sample placeholder showing how learning-resource and study-equipment support schemes will be presented.",
          checklist: [
            "Sample placeholder: Semester enrollment status",
            "Sample placeholder: Supporting document guide",
            "Sample placeholder: Official verification link",
          ],
        },
      ],
    },
    howItWorks: {
      eyebrow: "Simple 3-Step Flow",
      title: "How CivicAssist AI Works",
      subtitle:
        "A clear, guided journey built to take the confusion out of public scheme discovery and applications.",
      steps: [
        {
          number: "STEP 01",
          illustration: "discover",
          title: "Discover Relevant Schemes",
          description:
            "Browse organized categories or ask in English or Telugu to surface schemes relevant to your student or citizen profile.",
        },
        {
          number: "STEP 02",
          illustration: "understand",
          title: "Understand Requirements",
          description:
            "Review plain-language explanations, eligibility checklists, and required documents backed by official source references.",
        },
        {
          number: "STEP 03",
          illustration: "apply",
          title: "Follow Guided Application Steps",
          description:
            "Prepare your information with step-by-step smart form prompts before submitting directly on the official portal.",
        },
      ],
    },
    showcase: {
      eyebrow: "Multilingual & Voice Concept",
      title: "Designed to Speak Your Language",
      subtitle:
        "CivicAssist AI is architected for inclusive access across English and Telugu, combining text clarity with voice-first simplicity.",
      features: [
        {
          icon: "globe",
          bg: "rgba(37, 99, 235, 0.1)",
          color: "#2563eb",
          title: "English & Telugu Support",
          desc: "Switch languages smoothly so instructions feel natural for students and parents alike.",
        },
        {
          icon: "chat",
          bg: "rgba(124, 58, 237, 0.1)",
          color: "#7c3aed",
          title: "Text-Based Guidance Concept",
          desc: "Clear Q&A bubbles turn complex scheme wording into readable, step-by-step summaries.",
        },
        {
          icon: "mic",
          bg: "rgba(6, 182, 212, 0.11)",
          color: "#0891b2",
          title: "Voice Input Concept",
          desc: "Planned speech-to-text flow lets users ask questions hands-free instead of typing long queries.",
        },
        {
          icon: "speaker",
          bg: "rgba(16, 185, 129, 0.11)",
          color: "#059669",
          title: "Spoken Response Concept",
          desc: "Future text-to-speech playback reads explanations aloud for better accessibility.",
        },
      ],
      consoleTitle: "Interactive UI Concept Preview",
      tabText: "Text Chat",
      tabVoice: "Voice Mode",
      userLabel: "Student (Sample Prompt)",
      aiLabel: "CivicAssist AI (Concept Response)",
      playVoice: "Simulate Voice Preview",
      stopVoice: "Stop Visual Preview",
      voiceIdle: "Press the button to preview the animated voice-listening state.",
      voiceActive: "Visual waveform playing — no microphone or speech API is active.",
      disclaimer:
        "Frontend demonstration only — live AI, translation, and speech features are not implemented yet.",
      sampleDialogs: {
        en: {
          user: "How can I prepare documents before applying for a student scholarship?",
          ai: "In future phases, CivicAssist AI will retrieve verified source checklists and guide you step by step — including identity proof, enrollment details, and form-field tips — in plain English.",
        },
        te: {
          user: "విద్యార్థి స్కాలర్‌షిప్ దరఖాస్తుకు ముందు నేను ఏ పత్రాలు సిద్ధం చేసుకోవాలి?",
          ai: "రాబోయే దశలలో, CivicAssist AI అధికారిక మూలాల ఆధారంగా పత్రాల జాబితా మరియు ఫారమ్ సూచనలను సులభమైన తెలుగులో దశలవారీగా వివరిస్తుంది.",
        },
      },
    },
    trust: {
      eyebrow: "Trust & Transparency",
      title: "Built Around Clarity, Sources, and Privacy",
      subtitle:
        "Citizens deserve understandable guidance they can double-check—not opaque guesses or confusing jargon.",
      pillars: [
        {
          icon: "shield",
          title: "Official Source Basis",
          desc: "Planned guidance workflows are designed to draw strictly from published official government portals and circulars.",
        },
        {
          icon: "link",
          title: "Clear Source References",
          desc: "Future RAG responses will attach transparent references so users can verify every detail themselves.",
        },
        {
          icon: "book",
          title: "Plain-Language Explanations",
          desc: "Complex policy text will be broken down into concise, student-friendly instructions without altering meaning.",
        },
        {
          icon: "check",
          title: "Transparent Guidance",
          desc: "Demonstration data is clearly marked, and the platform distinguishes previews from verified official records.",
        },
        {
          icon: "lock",
          title: "Privacy-Conscious Design",
          desc: "Built to minimize personal data collection and keep sensitive documents under the user's control.",
        },
      ],
      disclaimerTitle: "Independent Platform Notice",
      disclaimerText:
        "CivicAssist AI is an independent B.Tech academic project and digital assistance concept. It is not affiliated with, operated by, or officially endorsed by any government department or agency.",
    },
    footer: {
      about:
        "A multilingual, voice-assisted AI platform concept helping students and citizens understand government schemes and prepare application forms with clarity.",
      navHeading: "Navigation",
      platformHeading: "Platform",
      legalHeading: "Info & Placeholders",
      contact: "Contact (Placeholder)",
      privacy: "Privacy Policy (Placeholder)",
      terms: "Terms & Conditions (Placeholder)",
      copyright: "© 2026 CivicAssist AI · Phase 2 Frontend Preview",
      note: "Not affiliated with any government agency.",
    },
    conversationPreview: {
      eyebrow: "Interactive AI Concept",
      title: "Ask Once. Understand Every Step.",
      subtitle:
        "Preview how CivicAssist AI will turn long scheme notices into clear, source-backed answers in everyday language.",
      windowTitle: "CivicAssist AI · Preview Console",
      userRole: "Student Question",
      aiRole: "Concept Response",
      citationPrefix: "Future Citation:",
      disclaimer:
        "Frontend concept preview only — live AI responses and official citations will connect in a later phase.",
      prompts: [
        {
          id: "scholarship",
          label: "Scholarship Checklist",
          sub: "Document prep example",
          user: "What documents should I organize before starting a student scholarship form?",
          ai: "I will generate a clean checklist grouped by identity proof, academic records, and institution details — plus tips to avoid common upload mismatches on the official portal.",
          citations: ["Official Portal Link (Planned)", "Document Guide v1"],
        },
        {
          id: "skills",
          label: "Digital Skill Programs",
          sub: "Category discovery example",
          user: "How do I find training programs suited for college students?",
          ai: "In future phases, CivicAssist AI will filter verified skill initiatives by study level and interest, then summarize deadlines and application steps in plain English or Telugu.",
          citations: ["Verified Circular (Planned)", "Skill Directory"],
        },
        {
          id: "hostel",
          label: "Hostel & Study Support",
          sub: "Eligibility guide example",
          user: "Can you explain the application steps for hostel support in simple words?",
          ai: "Once connected to verified government records, I will walk you through each requirement line by line and flag fields that need attention before you submit.",
          citations: ["Scheme Guidelines (Planned)", "Form Helper"],
        },
      ],
    },
    formShowcase: {
      eyebrow: "Smart Form Assistance",
      title: "Stop Guessing What Each Form Field Means",
      subtitle:
        "Preview an interactive 3-step form helper built to explain tricky fields, format dates correctly, and keep documents ready before submission.",
      progressLabel: "Preview Progress",
      helperLabel: "AI Helper Tip (Concept)",
      steps: [
        {
          id: "profile",
          tab: "Profile",
          progress: 34,
          fields: [
            { label: "Full Name (As per ID)", value: "Rishi Kumar (Sample)", highlight: true },
            { label: "Preferred Language", value: "English / తెలుగు", highlight: false },
          ],
          tip: "Tip: Matching your exact name spelling with your official identity document prevents verification delays.",
        },
        {
          id: "education",
          tab: "Education",
          progress: 68,
          fields: [
            { label: "Current Course", value: "B.Tech · Year 3 (Sample)", highlight: true },
            { label: "Institution Verification", value: "Ready to attach note", highlight: false },
          ],
          tip: "Tip: Select your current enrolled academic year rather than your completed semester to match portal records.",
        },
        {
          id: "documents",
          tab: "Documents",
          progress: 100,
          fields: [
            { label: "Checklist Status", value: "3 sample items reviewed", highlight: true },
            { label: "File Format Reminder", value: "Clear PDF / JPG scan", highlight: false },
          ],
          tip: "Tip: Review file readability and size guidelines directly on the authorized government website before uploading.",
        },
      ],
      quickTiles: [
        { icon: "form", color: "#2563eb", bg: "rgba(37,99,235,0.1)", title: "Full Form Guide", sub: "View concept outline", modalKey: "formGuide" },
        { icon: "checklist", color: "#059669", bg: "rgba(16,185,129,0.12)", title: "Document Checklist", sub: "Sample prep items", modalKey: "checklist" },
        { icon: "mic", color: "#7c3aed", bg: "rgba(124,58,237,0.12)", title: "Voice Mode", sub: "Jump to voice demo", target: "#assistant" },
        { icon: "compass", color: "#ea580c", bg: "rgba(249,115,22,0.12)", title: "Scheme Bento", sub: "Browse sample cards", target: "#schemes" },
      ],
    },
    modals: {
      login: {
        eyebrow: "Authentication Preview",
        title: "Login Coming Soon",
        body:
          "User accounts and saved scheme checklists will be powered by Supabase Authentication in a future phase. This button is a non-functional UI preview for Phase 2.",
        notice: "No credentials are collected or transmitted.",
      },
      formGuide: {
        eyebrow: "Smart Form Guide · Concept Preview",
        title: "Step-by-Step Form Assistance",
        body:
          "In upcoming phases, CivicAssist AI will walk users through common application sections with plain-language explanations and bilingual voice prompts.",
        items: [
          "Preview: Personal & student profile field explanations",
          "Preview: Common formatting checks (dates, IDs, addresses)",
          "Preview: Pre-submission review checklist",
        ],
        notice: "This is a frontend concept preview — form submission is not enabled yet.",
      },
      checklist: {
        eyebrow: "Document Checklist · Concept Preview",
        title: "Organized Document Preparation",
        body:
          "Before visiting an official portal, CivicAssist AI will generate a source-backed checklist so students can gather everything ahead of time.",
        items: [
          "Sample category: Proof of identity & residency",
          "Sample category: Academic enrollment & previous marks",
          "Sample category: Supporting certificates (where required)",
        ],
        notice: "Placeholder outline only — always verify exact documents on the official scheme portal.",
      },
      architecture: {
        eyebrow: "Technical Architecture",
        title: "CivicAssist AI Service Stack",
        body:
          "Phase 2 upgrades the React + Vite frontend while keeping the Phase 1 Express backend and FastAPI AI service untouched and independent.",
        items: [
          "Frontend: React + Vite + JavaScript + Standard CSS3 (Active in Phase 2)",
          "Main Backend: Node.js + Express.js (Health check active)",
          "AI Service: Python 3.13 + FastAPI (Health check active)",
          "Planned Database: Supabase PostgreSQL + pgvector (RAG)",
        ],
        notice: "Backend, database, and AI pipelines will be connected in later phases.",
      },
      contact: {
        eyebrow: "Placeholder Page",
        title: "Contact Information",
        body:
          "Contact channels, student feedback forms, and support emails will be added once CivicAssist AI moves beyond the academic prototype stage.",
        notice: "Phase 2 placeholder — no messages are sent from this preview.",
      },
      privacy: {
        eyebrow: "Placeholder Policy",
        title: "Privacy Policy",
        body:
          "CivicAssist AI is designed with privacy-conscious principles: minimal data collection, transparent source citations, and no unauthorized document storage.",
        notice: "This summary is a placeholder until the formal policy is published.",
      },
      terms: {
        eyebrow: "Placeholder Terms",
        title: "Terms & Conditions",
        body:
          "CivicAssist AI provides informational UI demonstrations and is not an official government portal. Users should always verify final requirements and submit applications through authorized government websites.",
        notice: "Phase 2 placeholder — formal terms will be added before production release.",
      },
    },
  },
  te: {
    brandTag: "పథకాలు & ఫారమ్ గైడ్",
    nav: {
      home: "హోమ్",
      schemes: "పథకాలు చూడండి",
      assistant: "AI అసిస్టెంట్",
      formGuide: "ఫారమ్ గైడ్",
      resources: "వనరులు",
      login: "లాగిన్",
      dropdown: [
        {
          id: "how",
          href: "#how-it-works",
          title: "CivicAssist ఎలా పనిచేస్తుంది",
          desc: "3-దశల మార్గదర్శక విధానం",
        },
        {
          id: "showcase",
          href: "#assistant",
          title: "బహుభాషా & వాయిస్ డెమో",
          desc: "ఇంగ్లీష్ & తెలుగు కాన్సెప్ట్ ప్రివ్యూ",
        },
        {
          id: "trust",
          href: "#trust",
          title: "నమ్మకం & పారదర్శకత",
          desc: "మూల ఆధారిత డిజైన్ సూత్రాలు",
        },
        {
          id: "arch",
          action: "architecture",
          title: "ప్లాట్‌ఫారమ్ ఆర్కిటెక్చర్",
          desc: "ఫేజ్ 1 & 2 సర్వీసుల వివరాలు",
        },
      ],
    },
    hero: {
      badge: "ఫేజ్ 2 UI ప్రివ్యూ · బహుభాషా & వాయిస్ కాన్సెప్ట్",
      titleStart: "ప్రభుత్వ పథకాలు,",
      titleHighlight: "ఇప్పుడు మరింత సులభం.",
      description:
        "విద్యార్థులు మరియు పౌరులు తగిన పథకాలను తెలుసుకోవడానికి, అవసరమైన పత్రాలను అర్థం చేసుకోవడానికి మరియు దరఖాస్తు ఫారమ్‌లను సులభంగా పూర్తి చేయడానికి CivicAssist AI రూపొందించబడింది.",
      primaryCta: "ప్రభుత్వ పథకాలు చూడండి",
      secondaryCta: "AI అసిస్టెంట్‌ను అడగండి",
      highlights: [
        "ఇంగ్లీష్ & తెలుగు సిద్ధత",
        "సులభమైన వివరణలు",
        "మూల ఆధారిత డిజైన్",
      ],
      previewCards: {
        discovery: {
          title: "పథకాల అన్వేషణ",
          sub: "విద్యార్థులు & పౌరుల కోసం వర్గాలు",
        },
        eligibility: {
          title: "అర్హత గైడ్",
          sub: "చెక్‌లిస్ట్ ప్రివ్యూ · డేటా ఇంకా కలపలేదు",
        },
        form: {
          title: "స్మార్ట్ ఫారమ్ సహాయం",
          sub: "దశలవారీ ఫీల్డ్ వివరణలు",
        },
        voice: {
          title: "వాయిస్ అసిస్టెన్స్",
          sub: "English / తెలుగు కాన్సెప్ట్ ప్రివ్యూ",
        },
      },
      demoCaption: "ఇది విజువల్ కాన్సెప్ట్ ప్రివ్యూ మాత్రమే — లైవ్ AI ఇంకా అనుసంధానించబడలేదు.",
    },
    quickAccess: {
      eyebrow: "త్వరిత సేవలు",
      title: "మీకు అవసరమైన అన్నీ ఒకే చోట",
      subtitle:
        "ప్రభుత్వ సంక్షేమ పథకాలను సులభంగా అర్థం చేసుకోవడానికి రూపొందించిన ప్రధాన ఫీచర్లను పరిశీలించండి.",
      exploreLabel: "ప్రివ్యూ",
      items: [
        {
          id: "find",
          icon: "compass",
          accent: "accent-blue",
          title: "పథకాలను కనుగొనండి",
          description:
            "విద్యార్థులు మరియు కుటుంబాల కోసం వర్గీకరించబడిన నమూనా పథకాలను చూడండి.",
          target: "#schemes",
        },
        {
          id: "assistant",
          icon: "sparkles",
          accent: "accent-violet",
          title: "AI స్కీమ్ అసిస్టెంట్",
          description:
            "సంభాషణ ద్వారా పథకాల వివరాలను సులభమైన భాషలో ఎలా అర్థం చేసుకోవచ్చో చూడండి.",
          target: "#assistant",
        },
        {
          id: "form",
          icon: "form",
          accent: "accent-cyan",
          title: "స్మార్ట్ ఫారమ్ గైడ్",
          description:
            "దరఖాస్తు ఫారమ్‌లలో తప్పులు తగ్గించేందుకు దశలవారీ సూచనల ప్రివ్యూ.",
          modalKey: "formGuide",
        },
        {
          id: "voice",
          icon: "mic",
          accent: "accent-emerald",
          title: "వాయిస్ అసిస్టెన్స్",
          description:
            "ఇంగ్లీష్ మరియు తెలుగులో వాయిస్ ప్రశ్నలు & సమాధానాల కాన్సెప్ట్ ప్రివ్యూ.",
          target: "#assistant",
        },
        {
          id: "docs",
          icon: "checklist",
          accent: "accent-orange",
          title: "పత్రాల చెక్‌లిస్ట్",
          description:
            "దరఖాస్తుకు ముందు అవసరమైన పత్రాల జాబితా ఎలా చూపబడుతుందో తెలుసుకోండి.",
          modalKey: "checklist",
        },
      ],
    },
    schemes: {
      eyebrow: "నమూనా జాబితా",
      title: "విద్యార్థి సంక్షేమ & స్కాలర్‌షిప్ పథకాలు (నమూనా)",
      subtitle:
        "విద్యార్థులు మరియు పౌరుల కోసం పథకాల కార్డులు ఎలా కనిపిస్తాయో చూపే ప్రివ్యూ.",
      bannerTitle: "డెమో సమాచారం మాత్రమే:",
      bannerText:
        "ఈ దిగువ కార్డులు UI ప్రివ్యూ కోసం మాత్రమే తయారు చేసిన నమూనా ఎంట్రీలు. అధికారిక ప్రభుత్వ మూలాలు కలిపే వరకు అసలైన అర్హతలు లేదా ప్రయోజనాలను చూపించడం లేదు.",
      filters: [
        { id: "all", label: "అన్నీ" },
        { id: "scholarships", label: "స్కాలర్‌షిప్‌లు" },
        { id: "skills", label: "నైపుణ్య శిక్షణ" },
        { id: "hostel", label: "హాస్టల్ & చదువు" },
      ],
      demoBadge: "డెమో నమూనా",
      audienceLabel: "లబ్ధిదారులు:",
      sampleFooter: "ధృవీకరించని నమూనా ఎంట్రీ",
      viewDetails: "వివరాలు చూడండి",
      items: [
        {
          id: "demo-1",
          category: "scholarships",
          categoryLabel: "స్కాలర్‌షిప్",
          title: "అండర్ గ్రాడ్యుయేట్ మెరిట్ స్కాలర్‌షిప్ (నమూనా)",
          audience: "కళాశాల & విశ్వవిద్యాలయ విద్యార్థులు",
          description:
            "విద్యా సహాయ పథకాలు జాబితాలో ఎలా కనిపిస్తాయో చూపే నమూనా కార్డు.",
          checklist: [
            "నమూనా: గుర్తింపు కార్డు సూచన",
            "నమూనా: విద్యా రికార్డుల సారాంశం",
            "నమూనా: కళాశాల నమోదు వివరాలు",
          ],
        },
        {
          id: "demo-2",
          category: "scholarships",
          categoryLabel: "స్కాలర్‌షిప్",
          title: "ప్రీ-మెట్రిక్ విద్యార్థి సహాయం (నమూనా)",
          audience: "పాఠశాల విద్యార్థులు & కుటుంబాలు",
          description:
            "పాఠశాల స్థాయి సహాయ కార్యక్రమాలను సులభమైన భాషలో చూపే నమూనా ఎంట్రీ.",
          checklist: [
            "నమూనా: విద్యార్థి నమోదు పత్రం",
            "నమూనా: సంరక్షకుల సంప్రదింపు వివరాలు",
            "నమూనా: అధికారిక పోర్టల్ లింక్",
          ],
        },
        {
          id: "demo-3",
          category: "skills",
          categoryLabel: "నైపుణ్య శిక్షణ",
          title: "యూత్ డిజిటల్ స్కిల్ ప్రోగ్రామ్ (నమూనా)",
          audience: "పట్టభద్రులు & అభ్యాసకులు",
          description:
            "శిక్షణ మరియు ఉద్యోగ నైపుణ్య కార్యక్రమాల ప్రివ్యూ కార్డు.",
          checklist: [
            "నమూనా: కోర్సు ఎంపిక వివరాలు",
            "నమూనా: ప్రాథమిక నమోదు ప్రొఫైల్",
            "నమూనా: శిక్షణ కేంద్రం జాబితా",
          ],
        },
        {
          id: "demo-4",
          category: "hostel",
          categoryLabel: "హాస్టల్ & చదువు",
          title: "విద్యార్థి హాస్టల్ సహాయం (నమూనా)",
          audience: "బయట ఊళ్ల విద్యార్థులు",
          description:
            "వసతి మరియు చదువు వాతావరణ సహాయ పథకాల కోసం నమూనా కార్డు.",
          checklist: [
            "నమూనా: కళాశాల ప్రవేశ ధృవీకరణ",
            "నమూనా: నివాస వర్గం గమనిక",
            "నమూనా: దరఖాస్తు గడువు సమాచారం",
          ],
        },
        {
          id: "demo-5",
          category: "skills",
          categoryLabel: "నైపుణ్య శిక్షణ",
          title: "టెక్నికల్ అప్రెంటిస్‌షిప్ బ్రిడ్జ్ (నమూనా)",
          audience: "డిప్లొమా & ఇంజనీరింగ్ విద్యార్థులు",
          description:
            "ప్రాక్టికల్ సాంకేతిక శిక్షణ కార్యక్రమాలను చూపే నమూనా ఎంట్రీ.",
          checklist: [
            "నమూనా: విద్యా విభాగం వివరాలు",
            "నమూనా: నైపుణ్య ఆసక్తి ఎంపిక",
            "నమూనా: మెంటర్ ప్రోగ్రామ్ వివరాలు",
          ],
        },
        {
          id: "demo-6",
          category: "hostel",
          categoryLabel: "హాస్టల్ & చదువు",
          title: "పుస్తకాలు & పరికరాల సహాయం (నమూనా)",
          audience: "అర్హమైన నమూనా సమూహం",
          description:
            "అభ్యాస వనరుల సహాయ పథకాల ప్రదర్శన కోసం రూపొందించిన నమూనా కార్డు.",
          checklist: [
            "నమూనా: సెమిస్టర్ నమోదు స్థితి",
            "నమూనా: సహాయక పత్రాల గైడ్",
            "నమూనా: అధికారిక ధృవీకరణ లింక్",
          ],
        },
      ],
    },
    howItWorks: {
      eyebrow: "సులభమైన 3 దశలు",
      title: "CivicAssist AI ఎలా పనిచేస్తుంది",
      subtitle:
        "ప్రభుత్వ పథకాలను అర్థం చేసుకుని దరఖాస్తు చేయడంలో గందరగోళాన్ని తొలగించే స్పష్టమైన ప్రక్రియ.",
      steps: [
        {
          number: "దశ 01",
          illustration: "discover",
          title: "సరైన పథకాలను కనుగొనండి",
          description:
            "మీ అవసరాలకు సరిపోయే పథకాలను వర్గాల ద్వారా లేదా ఇంగ్లీష్ / తెలుగులో సులభంగా శోధించండి.",
        },
        {
          number: "దశ 02",
          illustration: "understand",
          title: "అవసరాలు & పత్రాలు తెలుసుకోండి",
          description:
            "అధికారిక మూలాలతో కూడిన అర్హత చెక్‌లిస్ట్ మరియు పత్రాల జాబితాను సులభమైన భాషలో చదవండి.",
        },
        {
          number: "దశ 03",
          illustration: "apply",
          title: "మార్గదర్శకత్వంతో దరఖాస్తు చేయండి",
          description:
            "అధికారిక పోర్టల్‌లో సమర్పించే ముందు దశలవారీ ఫారమ్ సూచనలతో మీ సమాచారాన్ని సిద్ధం చేసుకోండి.",
        },
      ],
    },
    showcase: {
      eyebrow: "బహుభాషా & వాయిస్ కాన్సెప్ట్",
      title: "మీ భాషలో సహాయం చేసే విధంగా రూపొందించబడింది",
      subtitle:
        "ఇంగ్లీష్ మరియు తెలుగు భాషల్లో స్పష్టమైన టెక్స్ట్ & వాయిస్ సహాయం అందించేలా CivicAssist AI ప్రణాళిక చేయబడింది.",
      features: [
        {
          icon: "globe",
          bg: "rgba(37, 99, 235, 0.1)",
          color: "#2563eb",
          title: "ఇంగ్లీష్ & తెలుగు మద్దతు",
          desc: "విద్యార్థులు మరియు తల్లిదండ్రులకు సులభంగా అర్థమయ్యేలా భాషను మార్చుకోవచ్చు.",
        },
        {
          icon: "chat",
          bg: "rgba(124, 58, 237, 0.1)",
          color: "#7c3aed",
          title: "టెక్స్ట్ ఆధారిత సహాయం",
          desc: "సంక్లిష్టమైన నిబంధనలను చిన్న, స్పష్టమైన ప్రశ్నోత్తరాల రూపంలో అందిస్తుంది.",
        },
        {
          icon: "mic",
          bg: "rgba(6, 182, 212, 0.11)",
          color: "#0891b2",
          title: "వాయిస్ ఇన్‌పుట్ కాన్సెప్ట్",
          desc: "టైప్ చేయాల్సిన అవసరం లేకుండా మాట్లాడి ప్రశ్నలు అడిగే భవిష్యత్ ఫీచర్.",
        },
        {
          icon: "speaker",
          bg: "rgba(16, 185, 129, 0.11)",
          color: "#059669",
          title: "స్పోకెన్ రెస్పాన్స్ కాన్సెప్ట్",
          desc: "సమాధానాలను చదివి వినిపించే యాక్సెసిబిలిటీ ఫీచర్ ప్రణాళికలో ఉంది.",
        },
      ],
      consoleTitle: "ఇంటరాక్టివ్ UI కాన్సెప్ట్ ప్రివ్యూ",
      tabText: "టెక్స్ట్ చాట్",
      tabVoice: "వాయిస్ మోడ్",
      userLabel: "విద్యార్థి (నమూనా ప్రశ్న)",
      aiLabel: "CivicAssist AI (కాన్సెప్ట్ సమాధానం)",
      playVoice: "వాయిస్ ప్రివ్యూ చూడండి",
      stopVoice: "ప్రివ్యూ ఆపండి",
      voiceIdle: "యానిమేటెడ్ వాయిస్ వేవ్‌ఫార్మ్ ప్రివ్యూ కోసం బటన్ నొక్కండి.",
      voiceActive: "విజువల్ వేవ్‌ఫార్మ్ నడుస్తోంది — మైక్రోఫోన్ లేదా AI యాక్టివ్ కాదు.",
      disclaimer:
        "ఇది ఫ్రంటెండ్ డెమో మాత్రమే — లైవ్ AI, అనువాదం మరియు స్పీచ్ ఫీచర్లు ఇంకా అమలు చేయబడలేదు.",
      sampleDialogs: {
        en: {
          user: "How can I prepare documents before applying for a student scholarship?",
          ai: "In future phases, CivicAssist AI will retrieve verified source checklists and guide you step by step — including identity proof, enrollment details, and form-field tips — in plain English.",
        },
        te: {
          user: "విద్యార్థి స్కాలర్‌షిప్ దరఖాస్తుకు ముందు నేను ఏ పత్రాలు సిద్ధం చేసుకోవాలి?",
          ai: "రాబోయే దశలలో, CivicAssist AI అధికారిక మూలాల ఆధారంగా పత్రాల జాబితా మరియు ఫారమ్ సూచనలను సులభమైన తెలుగులో దశలవారీగా వివరిస్తుంది.",
        },
      },
    },
    trust: {
      eyebrow: "నమ్మకం & పారదర్శకత",
      title: "స్పష్టత, మూలాలు మరియు గోప్యత ఆధారంగా నిర్మించబడింది",
      subtitle:
        "పౌరులకు అంచనాలు కాకుండా, సులభంగా ధృవీకరించదగిన స్పష్టమైన సమాచారం అందాలి.",
      pillars: [
        {
          icon: "shield",
          title: "అధికారిక మూల ఆధారితం",
          desc: "భవిష్యత్ మార్గదర్శకత్వం అధికారిక ప్రభుత్వ పోర్టల్‌లు మరియు ప్రకటనల ఆధారంగా మాత్రమే ఉంటుంది.",
        },
        {
          icon: "link",
          title: "స్పష్టమైన సోర్స్ రిఫరెన్స్‌లు",
          desc: "రాబోయే RAG సమాధానాలలో ప్రతి వివరంతో పాటు మూల లింకులు ఇవ్వబడతాయి.",
        },
        {
          icon: "book",
          title: "సులభమైన భాషలో వివరణలు",
          desc: "అర్థం మారకుండా సంక్లిష్టమైన విధానాలను విద్యార్థులకు అనువుగా వివరిస్తుంది.",
        },
        {
          icon: "check",
          title: "పారదర్శక మార్గదర్శకత్వం",
          desc: "డెమో సమాచారం స్పష్టంగా గుర్తించబడి, ధృవీకరించిన డేటా నుండి వేరు చేయబడుతుంది.",
        },
        {
          icon: "lock",
          title: "గోప్యతకు ప్రాధాన్యత",
          desc: "వ్యక్తిగత డేటా సేకరణను తగ్గించి, పత్రాలపై నియంత్రణ వినియోగదారుడి వద్దే ఉండేలా రూపొందించబడింది.",
        },
      ],
      disclaimerTitle: "స్వతంత్ర ప్లాట్‌ఫారమ్ గమనిక",
      disclaimerText:
        "CivicAssist AI అనేది స్వతంత్ర B.Tech ప్రాజెక్ట్ మరియు డిజిటల్ అసిస్టెన్స్ కాన్సెప్ట్ మాత్రమే. ఇది ఏ ప్రభుత్వ శాఖకు అనుబంధంగా లేదు మరియు అధికారిక ఆమోదం పొందలేదు.",
    },
    footer: {
      about:
        "విద్యార్థులు మరియు పౌరులు ప్రభుత్వ పథకాలను అర్థం చేసుకుని ఫారమ్‌లను సులభంగా సిద్ధం చేసేందుకు రూపొందించిన బహుభాషా AI ప్లాట్‌ఫారమ్ కాన్సెప్ట్.",
      navHeading: "నావిగేషన్",
      platformHeading: "ప్లాట్‌ఫారమ్",
      legalHeading: "సమాచారం",
      contact: "సంప్రదింపు (ప్లేస్‌హోల్డర్)",
      privacy: "గోప్యతా విధానం (ప్లేస్‌హోల్డర్)",
      terms: "నియమాలు & షరతులు (ప్లేస్‌హోల్డర్)",
      copyright: "© 2026 CivicAssist AI · ఫేజ్ 2 ఫ్రంటెండ్ ప్రివ్యూ",
      note: "ఏ ప్రభుత్వ సంస్థకు అనుబంధం లేదు.",
    },
    conversationPreview: {
      eyebrow: "ఇంటరాక్టివ్ AI కాన్సెప్ట్",
      title: "ఒక్క ప్రశ్న అడగండి. ప్రతి దశను సులభంగా అర్థం చేసుకోండి.",
      subtitle:
        "పెద్ద ప్రభుత్వ పథకాల నోటీసులను సులభమైన, మూల ఆధారిత సమాధానాలుగా CivicAssist AI ఎలా మారుస్తుందో చూడండి.",
      windowTitle: "CivicAssist AI · ప్రివ్యూ కన్సోల్",
      userRole: "విద్యార్థి ప్రశ్న",
      aiRole: "కాన్సెప్ట్ సమాధానం",
      citationPrefix: "భవిష్యత్ రిఫరెన్స్:",
      disclaimer:
        "ఇది ఫ్రంటెండ్ కాన్సెప్ట్ ప్రివ్యూ మాత్రమే — లైవ్ AI మరియు అధికారిక మూలాలు తదుపరి దశలో కలుపబడతాయి.",
      prompts: [
        {
          id: "scholarship",
          label: "స్కాలర్‌షిప్ చెక్‌లిస్ట్",
          sub: "పత్రాల సిద్ధత ఉదాహరణ",
          user: "విద్యార్థి స్కాలర్‌షిప్ ఫారమ్ నింపే ముందు నేను ఏ పత్రాలను సిద్ధం చేసుకోవాలి?",
          ai: "గుర్తింపు పత్రాలు, విద్యా రికార్డులు మరియు కళాశాల వివరాల వారీగా స్పష్టమైన చెక్‌లిస్ట్ మరియు అప్‌లోడ్ సూచనలను నేను అందిస్తాను.",
          citations: ["అధికారిక పోర్టల్ లింక్ (ప్రణాళిక)", "డాక్యుమెంట్ గైడ్"],
        },
        {
          id: "skills",
          label: "డిజిటల్ స్కిల్ ప్రోగ్రామ్‌లు",
          sub: "వర్గాల అన్వేషణ ఉదాహరణ",
          user: "కళాశాల విద్యార్థులకు తగిన శిక్షణ కార్యక్రమాలను ఎలా కనుగొనాలి?",
          ai: "భవిష్యత్ దశలలో, మీ చదువు స్థాయి మరియు ఆసక్తి ఆధారంగా ధృవీకరించిన శిక్షణ కార్యక్రమాలను సులభమైన తెలుగు లేదా ఇంగ్లీష్‌లో చూపిస్తాను.",
          citations: ["ధృవీకరించిన సర్క్యులర్ (ప్రణాళిక)", "స్కిల్ డైరెక్టరీ"],
        },
        {
          id: "hostel",
          label: "హాస్టల్ & చదువు సహాయం",
          sub: "అర్హత గైడ్ ఉదాహరణ",
          user: "హాస్టల్ సహాయ దరఖాస్తు దశలను సులభమైన మాటల్లో వివరించగలరా?",
          ai: "అధికారిక ప్రభుత్వ డేటాను అనుసంధానించిన తర్వాత, ప్రతి నియమాన్ని దశలవారీగా వివరిస్తూ ఫారమ్ ఫీల్డ్ సూచనలను అందిస్తాను.",
          citations: ["స్కీమ్ మార్గదర్శకాలు (ప్రణాళిక)", "ఫారమ్ హెల్పర్"],
        },
      ],
    },
    formShowcase: {
      eyebrow: "స్మార్ట్ ఫారమ్ సహాయం",
      title: "ప్రతి ఫారమ్ ఫీల్డ్ అర్థం ఏమిటో సులభంగా తెలుసుకోండి",
      subtitle:
        "క్లిష్టమైన ఫీల్డ్‌లను వివరించి, దరఖాస్తు సమర్పించే ముందు పత్రాలను సిద్ధంగా ఉంచే 3-దశల ఇంటరాక్టివ్ ప్రివ్యూ.",
      progressLabel: "ప్రివ్యూ పురోగతి",
      helperLabel: "AI సూచన (కాన్సెప్ట్)",
      steps: [
        {
          id: "profile",
          tab: "ప్రొఫైల్",
          progress: 34,
          fields: [
            { label: "పూర్తి పేరు (గుర్తింపు పత్రం ప్రకారం)", value: "రిషి కుమార్ (నమూనా)", highlight: true },
            { label: "ఇష్టమైన భాష", value: "English / తెలుగు", highlight: false },
          ],
          tip: "సూచన: మీ అధికారిక గుర్తింపు పత్రంలోని పేరు స్పెల్లింగ్‌తో సరిపోల్చడం వల్ల ఆలస్యాన్ని తగ్గించవచ్చు.",
        },
        {
          id: "education",
          tab: "విద్య",
          progress: 68,
          fields: [
            { label: "ప్రస్తుత కోర్సు", value: "B.Tech · 3వ సంవత్సరం (నమూనా)", highlight: true },
            { label: "కళాశాల ధృవీకరణ", value: "పత్రం జోడించడానికి సిద్ధం", highlight: false },
          ],
          tip: "సూచన: పూర్తయిన సెమిస్టర్ కాకుండా ప్రస్తుతం చదువుతున్న విద్యా సంవత్సరాన్ని ఎంచుకోండి.",
        },
        {
          id: "documents",
          tab: "పత్రాలు",
          progress: 100,
          fields: [
            { label: "చెక్‌లిస్ట్ స్థితి", value: "3 నమూనా అంశాలు పరిశీలించబడ్డాయి", highlight: true },
            { label: "ఫైల్ ఫార్మాట్ సూచన", value: "స్పష్టమైన PDF / JPG స్కాన్", highlight: false },
          ],
          tip: "సూచన: అప్‌లోడ్ చేయడానికి ముందు అధికారిక ప్రభుత్వ వెబ్‌సైట్‌లో ఫైల్ పరిమాణ నియమాలను తనిఖీ చేయండి.",
        },
      ],
      quickTiles: [
        { icon: "form", color: "#2563eb", bg: "rgba(37,99,235,0.1)", title: "పూర్తి ఫారమ్ గైడ్", sub: "కాన్సెప్ట్ వివరాలు", modalKey: "formGuide" },
        { icon: "checklist", color: "#059669", bg: "rgba(16,185,129,0.12)", title: "పత్రాల చెక్‌లిస్ట్", sub: "నమూనా అంశాలు", modalKey: "checklist" },
        { icon: "mic", color: "#7c3aed", bg: "rgba(124,58,237,0.12)", title: "వాయిస్ మోడ్", sub: "వాయిస్ డెమోకు వెళ్ళండి", target: "#assistant" },
        { icon: "compass", color: "#ea580c", bg: "rgba(249,115,22,0.12)", title: "స్కీమ్ బెంటో", sub: "నమూనా కార్డులు", target: "#schemes" },
      ],
    },
    modals: {
      login: {
        eyebrow: "లాగిన్ ప్రివ్యూ",
        title: "లాగిన్ త్వరలో అందుబాటులోకి వస్తుంది",
        body:
          "భవిష్యత్ దశలో Supabase Authentication ద్వారా వినియోగదారు ఖాతాలు జోడించబడతాయి. ప్రస్తుతం ఇది UI ప్రివ్యూ మాత్రమే.",
        notice: "ఎలాంటి పాస్‌వర్డ్‌లు సేకరించబడవు.",
      },
      formGuide: {
        eyebrow: "స్మార్ట్ ఫారమ్ గైడ్ · ప్రివ్యూ",
        title: "దశలవారీ ఫారమ్ సహాయం",
        body:
          "రాబోయే దశలలో, సాధారణ దరఖాస్తు విభాగాలను సులభమైన భాషలో మరియు వాయిస్ సూచనలతో CivicAssist AI వివరిస్తుంది.",
        items: [
          "ప్రివ్యూ: వ్యక్తిగత & విద్యార్థి ప్రొఫైల్ ఫీల్డ్ వివరణలు",
          "ప్రివ్యూ: తేదీలు, ఐడీలు, చిరునామాల తనిఖీ సూచనలు",
          "ప్రివ్యూ: సమర్పణకు ముందు చెక్‌లిస్ట్",
        ],
        notice: "ఇది ఫ్రంటెండ్ కాన్సెప్ట్ ప్రివ్యూ మాత్రమే.",
      },
      checklist: {
        eyebrow: "పత్రాల చెక్‌లిస్ట్ · ప్రివ్యూ",
        title: "పత్రాలను ముందే సిద్ధం చేసుకోండి",
        body:
          "అధికారిక పోర్టల్‌కు వెళ్లే ముందు అవసరమైన పత్రాల జాబితాను CivicAssist AI ఒకే చోట అందిస్తుంది.",
        items: [
          "నమూనా: గుర్తింపు & నివాస పత్రాలు",
          "నమూనా: విద్యా నమోదు & మార్కుల వివరాలు",
          "నమూనా: అవసరమైన సహాయక ధృవపత్రాలు",
        ],
        notice: "ఇది నమూనా జాబితా మాత్రమే — అధికారిక పోర్టల్‌లో తనిఖీ చేయండి.",
      },
      architecture: {
        eyebrow: "సాంకేతిక నిర్మాణం",
        title: "CivicAssist AI సర్వీస్ స్టాక్",
        body:
          "ఫేజ్ 2లో React + Vite ఫ్రంటెండ్ మెరుగుపరచబడింది; Express మరియు FastAPI సర్వీసులు స్వతంత్రంగా కొనసాగుతాయి.",
        items: [
          "ఫ్రంటెండ్: React + Vite + JavaScript + CSS3",
          "మెయిన్ బ్యాకెండ్: Node.js + Express.js",
          "AI సర్వీస్: Python 3.13 + FastAPI",
          "భవిష్యత్ డేటాబేస్: Supabase PostgreSQL + pgvector",
        ],
        notice: "బ్యాకెండ్ మరియు AI కనెక్షన్లు రాబోయే దశలలో జోడించబడతాయి.",
      },
      contact: {
        eyebrow: "ప్లేస్‌హోల్డర్ పేజీ",
        title: "సంప్రదింపు వివరాలు",
        body:
          "ఈ ప్రాజెక్ట్ ప్రోటోటైప్ దశ దాటిన తర్వాత సంప్రదింపు వివరాలు మరియు ఫీడ్‌బ్యాక్ ఫారమ్ జోడించబడతాయి.",
        notice: "ఫేజ్ 2 ప్లేస్‌హోల్డర్ మాత్రమే.",
      },
      privacy: {
        eyebrow: "ప్లేస్‌హోల్డర్ విధానం",
        title: "గోప్యతా విధానం",
        body:
          "తక్కువ డేటా సేకరణ మరియు వినియోగదారుడి నియంత్రణ అనే సూత్రాల ఆధారంగా CivicAssist AI రూపొందించబడింది.",
        notice: "పూర్తి విధానం త్వరలో ప్రచురించబడుతుంది.",
      },
      terms: {
        eyebrow: "ప్లేస్‌హోల్డర్ షరతులు",
        title: "నియమాలు & షరతులు",
        body:
          "CivicAssist AI సమాచార UI ప్రదర్శన మాత్రమే. ఇది అధికారిక ప్రభుత్వ పోర్టల్ కాదు.",
        notice: "ఫేజ్ 2 ప్లేస్‌హోల్డర్ మాత్రమే.",
      },
    },
  },
};
