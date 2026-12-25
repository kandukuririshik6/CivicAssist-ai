export const PAGES_COPY = {
  en: {
    homeOverview: {
      eyebrow: "Platform Overview",
      title: "Three Focused Workspaces. One Clear Journey.",
      subtitle:
        "CivicAssist AI organizes scheme discovery, multilingual guidance, and smart form preparation into dedicated tools—so nothing feels overwhelming.",
      cards: [
        {
          id: "schemes",
          to: "/schemes",
          icon: "compass",
          accent: "page-card-blue",
          title: "Explore Schemes",
          description:
            "Search and filter organized scheme samples, review target audiences, and inspect document outlines in one catalogue.",
          cta: "Open Schemes",
        },
        {
          id: "assistant",
          to: "/assistant",
          icon: "sparkles",
          accent: "page-card-violet",
          title: "AI Assistant",
          description:
            "Try the dedicated English & Telugu conversation workspace alongside our animated voice-assistance concept preview.",
          cta: "Open AI Assistant",
        },
        {
          id: "form-guide",
          to: "/form-guide",
          icon: "form",
          accent: "page-card-emerald",
          title: "Form Guide",
          description:
            "Practice a 4-step guided form flow with field explanations, interactive checklists, and a clear review stage.",
          cta: "Open Form Guide",
        },
      ],
      ctaBandTitle: "Ready to Explore the Platform?",
      ctaBandBody:
        "Start with sample student schemes, preview bilingual guidance, or walk through a guided application checklist.",
      ctaPrimary: "Browse Schemes",
      ctaSecondary: "Try AI Assistant",
      ctaTertiary: "Start Form Guide",
    },
    schemesPage: {
      eyebrow: "Explore Schemes",
      title: "Discover Government Schemes",
      subtitle:
        "Search and filter sample student welfare and scholarship entries to preview how verified scheme discovery will work.",
      searchLabel: "Search sample schemes",
      searchPlaceholder: "Search by scheme name, audience, or topic...",
      clearSearch: "Clear search",
      resultCountSingle: "1 sample entry shown",
      resultCountPlural: "{count} sample entries shown",
      emptyTitle: "No matching sample schemes",
      emptyBody: "Try a different search keyword or reset the category filter.",
      resetFilters: "Reset Filters",
      modalClose: "Close",
    },
    assistantPage: {
      eyebrow: "AI Assistant Workspace",
      title: "Bilingual Scheme Guidance & Voice Concept",
      subtitle:
        "Ask questions in English or Telugu using the shared session workspace. Responses are predefined UI demonstrations until FastAPI RAG is connected.",
      workspaceTitle: "Conversation Workspace",
      voiceTitle: "Voice Assistance Concept",
      voiceSubtitle:
        "Preview how planned English & Telugu speech input and spoken responses will complement text guidance.",
      sharedNote:
        "Session messages sync automatically with the floating CivicAssist AI mascot across all pages.",
      emptyTitle: "Start a guided preview",
      emptyBody:
        "Choose one of the suggested prompts below or type your own question to see a clearly labelled demonstration response.",
      backToSchemes: "Explore Schemes",
      openFormGuide: "Open Form Guide",
    },
    formGuidePage: {
      eyebrow: "Smart Form Guide",
      title: "Step-by-Step Application Preparation",
      subtitle:
        "Walk through a safe practice workflow designed to explain tricky fields, organize required documents, and review entries before using an official portal.",
      disclaimerTitle: "Practice Preview Only:",
      disclaimerText:
        "Nothing entered here is stored, sent, or submitted to any government portal. Always complete final applications directly on authorized official websites.",
      progressLabel: "Guide Progress",
      helperLabel: "Field Guidance Tip",
      prevBtn: "Previous Step",
      nextBtn: "Next Step",
      restartBtn: "Restart Practice",
      reviewTitle: "Pre-Submission Review Summary",
      reviewBody:
        "Double-check your practice entries and checklist below before moving to an official government portal.",
      reviewChecklistDone: "{done} of {total} checklist items marked ready",
      reviewEmptyField: "Not entered (optional preview)",
      checklistHint: "Check off items as you prepare them (session preview only):",
      steps: [
        {
          id: "profile",
          label: "Profile Details",
          heading: "Basic Applicant Profile",
          description: "Enter sample details to see how plain-language guidance highlights matching rules.",
          tip: "Spell your full name exactly as printed on your official identity proof to avoid verification mismatches.",
          fields: [
            {
              key: "fullName",
              label: "Full Name (as per ID)",
              placeholder: "e.g., Ananya Rao",
              hint: "Avoid nicknames or unexpanded initials if your ID shows full names.",
            },
            {
              key: "preferredLanguage",
              label: "Preferred Guidance Language",
              placeholder: "English or Telugu",
              hint: "CivicAssist AI plans to deliver field instructions in your selected language.",
            },
            {
              key: "stateRegion",
              label: "State / Region (Sample)",
              placeholder: "e.g., Telangana / Andhra Pradesh",
              hint: "Scheme availability often depends on your state or central category.",
            },
          ],
        },
        {
          id: "education",
          label: "Education",
          heading: "Academic & Course Details",
          description: "Keep enrollment details ready so they align with your institution's official record.",
          tip: "Always confirm whether a form asks for your current enrolled year or your last completed exam year.",
          fields: [
            {
              key: "courseName",
              label: "Current Course / Stream",
              placeholder: "e.g., B.Tech Computer Science",
              hint: "Match the degree title written on your bonafide or enrollment certificate.",
            },
            {
              key: "academicYear",
              label: "Current Academic Year",
              placeholder: "e.g., 3rd Year",
              hint: "Use the academic year active on the application portal.",
            },
            {
              key: "institutionName",
              label: "College / School Name",
              placeholder: "e.g., Sample Engineering College",
              hint: "Select the exact registered name if the official portal uses a dropdown.",
            },
          ],
        },
        {
          id: "documents",
          label: "Documents",
          heading: "Document Readiness Checklist",
          description: "Verify common document categories ahead of time before starting an official upload.",
          tip: "Check file format (PDF/JPG) and maximum file size limits directly on the official portal before scanning.",
          checklist: [
            { id: "id-proof", label: "Identity proof reference (official requirement varies by scheme)" },
            { id: "enrollment", label: "Institution enrollment / bonafide certificate" },
            { id: "academic-marks", label: "Recent academic marksheet / grade summary" },
            { id: "supporting-cert", label: "Additional supporting certificates (if applicable to your scheme)" },
          ],
        },
        {
          id: "review",
          label: "Review",
          heading: "Review & Official Portal Checklist",
          description: "Final check before you visit the official authorized government website.",
          tip: "Save a copy of your official submission acknowledgement PDF once you apply on the real portal.",
        },
      ],
    },
    resourcesPage: {
      eyebrow: "Resources & Help",
      title: "Guidance Library & Frequently Asked Questions",
      subtitle:
        "Clear reference guides, honest project boundaries, and quick answers to common questions about CivicAssist AI.",
      disclaimerTitle: "Verified Links Coming Later:",
      disclaimerText:
        "Official government URLs and downloadable circulars are intentionally omitted until verified during database integration. No links are fabricated here.",
      resourcesHeading: "Planned Resource Categories",
      resources: [
        {
          id: "official-notices",
          icon: "book",
          accent: "page-card-blue",
          tag: "Planned Integration",
          title: "Official Scheme Circulars",
          desc: "Central and state scheme notices indexed with direct source citations inside the future RAG database.",
        },
        {
          id: "doc-guides",
          icon: "checklist",
          accent: "page-card-emerald",
          tag: "Preview Available",
          title: "Document Prep Templates",
          desc: "Structured readiness checklists explaining common document categories in plain English and Telugu.",
          to: "/form-guide",
          cta: "Open Form Guide",
        },
        {
          id: "portal-safety",
          icon: "shield",
          accent: "page-card-violet",
          tag: "Safety Guide",
          title: "Safe Application Habits",
          desc: "Always verify website authenticity, never share OTPs/passwords, and review details before final submission.",
        },
      ],
      faqHeading: "Frequently Asked Questions",
      faqs: [
        {
          id: "faq-official",
          q: "Is CivicAssist AI an official government portal?",
          a: "No. CivicAssist AI is an independent B.Tech academic project and digital assistance concept. It is not affiliated with or endorsed by any government department, and users should always apply on authorized government websites.",
        },
        {
          id: "faq-real-ai",
          q: "Are the AI chat and voice features live right now?",
          a: "Not yet. In the current frontend phase, both the AI Assistant page and the floating chatbot return clearly labelled predefined demonstration responses, and voice mode is a visual concept preview.",
        },
        {
          id: "faq-schemes",
          q: "Are the schemes listed under Explore Schemes real?",
          a: "No. The current entries are placeholder sample cards created to demonstrate search, filtering, and details layout without inventing real eligibility criteria or benefit amounts.",
        },
        {
          id: "faq-privacy",
          q: "Is anything I type into the Form Guide or Chatbot saved externally?",
          a: "No. Form Guide inputs live only in temporary component memory inside your browser, and chatbot messages stay locally in sessionStorage for the current browser session only.",
        },
        {
          id: "faq-next",
          q: "What comes next for CivicAssist AI?",
          a: "Upcoming phases will connect the Node.js + Express backend, Supabase PostgreSQL with pgvector for verified RAG scheme sources, and the Python FastAPI AI service.",
        },
      ],
      archTitle: "View Platform Architecture",
      archBody:
        "Inspect how the independent React frontend, Express backend, FastAPI AI service, and planned Supabase + pgvector database fit together.",
      archBtn: "Inspect Stack",
    },
    notFound: {
      eyebrow: "404 · Page Not Found",
      title: "We couldn't find that page",
      body: "The route you opened doesn't exist. Return to the Home page or jump straight to one of the main workspaces below.",
      homeBtn: "Back to Home",
      schemesBtn: "Explore Schemes",
    },
  },
  te: {
    homeOverview: {
      eyebrow: "ప్లాట్‌ఫారమ్ అవలోకనం",
      title: "మూడు ప్రత్యేక వర్క్‌స్పేస్‌లు. ఒకే సులభమైన ప్రయాణం.",
      subtitle:
        "పథకాల అన్వేషణ, బహుభాషా మార్గదర్శకత్వం మరియు ఫారమ్ సిద్ధతను CivicAssist AI ప్రత్యేక పేజీలుగా విభజించింది.",
      cards: [
        {
          id: "schemes",
          to: "/schemes",
          icon: "compass",
          accent: "page-card-blue",
          title: "పథకాలు చూడండి",
          description:
            "నమూనా పథకాలను శోధించండి, వర్గాల వారీగా ఫిల్టర్ చేయండి మరియు పత్రాల జాబితాను పరిశీలించండి.",
          cta: "పథకాలు తెరవండి",
        },
        {
          id: "assistant",
          to: "/assistant",
          icon: "sparkles",
          accent: "page-card-violet",
          title: "AI అసిస్టెంట్",
          description:
            "యానిమేటెడ్ వాయిస్ ప్రివ్యూతో పాటు ఇంగ్లీష్ & తెలుగు సంభాషణ వర్క్‌స్పేస్‌ను ప్రయత్నించండి.",
          cta: "AI అసిస్టెంట్ తెరవండి",
        },
        {
          id: "form-guide",
          to: "/form-guide",
          icon: "form",
          accent: "page-card-emerald",
          title: "ఫారమ్ గైడ్",
          description:
            "ఫీల్డ్ వివరణలు, ఇంటరాక్టివ్ చెక్‌లిస్ట్ మరియు రివ్యూ దశతో కూడిన 4-దశల ప్రాక్టీస్ ఫారమ్ గైడ్.",
          cta: "ఫారమ్ గైడ్ తెరవండి",
        },
      ],
      ctaBandTitle: "ప్లాట్‌ఫారమ్‌ను పరిశీలించడానికి సిద్ధమా?",
      ctaBandBody:
        "నమూనా విద్యార్థి పథకాలు, బహుభాషా AI ప్రివ్యూ లేదా దశలవారీ ఫారమ్ చెక్‌లిస్ట్‌తో ప్రారంభించండి.",
      ctaPrimary: "పథకాలు చూడండి",
      ctaSecondary: "AI అసిస్టెంట్",
      ctaTertiary: "ఫారమ్ గైడ్",
    },
    schemesPage: {
      eyebrow: "పథకాలు చూడండి",
      title: "ప్రభుత్వ పథకాలను అన్వేషించండి",
      subtitle:
        "ధృవీకరించిన పథకాల అన్వేషణ ఎలా పనిచేస్తుందో చూసేందుకు నమూనా విద్యార్థి సంక్షేమ కార్డులను శోధించి ఫిల్టర్ చేయండి.",
      searchLabel: "నమూనా పథకాలను శోధించండి",
      searchPlaceholder: "పేరు, లబ్ధిదారులు లేదా వర్గం ద్వారా శోధించండి...",
      clearSearch: "శోధన క్లియర్ చేయండి",
      resultCountSingle: "1 నమూనా ఎంట్రీ చూపబడుతోంది",
      resultCountPlural: "{count} నమూనా ఎంట్రీలు చూపబడుతున్నాయి",
      emptyTitle: "సరిపోయే నమూనా పథకాలు లేవు",
      emptyBody: "వేరే శోధన పదాన్ని ప్రయత్నించండి లేదా ఫిల్టర్‌లను రీసెట్ చేయండి.",
      resetFilters: "ఫిల్టర్‌లను రీసెట్ చేయండి",
      modalClose: "మూసివేయండి",
    },
    assistantPage: {
      eyebrow: "AI అసిస్టెంట్ వర్క్‌స్పేస్",
      title: "బహుభాషా పథకాల మార్గదర్శకత్వం & వాయిస్ కాన్సెప్ట్",
      subtitle:
        "ఇంగ్లీష్ లేదా తెలుగులో ప్రశ్నలు అడగండి. FastAPI RAG కనెక్ట్ చేసే వరకు సమాధానాలు UI డెమో ప్రివ్యూలు మాత్రమే.",
      workspaceTitle: "సంభాషణ వర్క్‌స్పేస్",
      voiceTitle: "వాయిస్ అసిస్టెన్స్ కాన్సెప్ట్",
      voiceSubtitle:
        "భవిష్యత్తులో ఇంగ్లీష్ & తెలుగు వాయిస్ ఇన్‌పుట్ మరియు సమాధానాల విధానం ఎలా ఉంటుందో చూడండి.",
      sharedNote:
        "మీ సెషన్ సందేశాలు అన్ని పేజీలలో ఉన్న ఫ్లోటింగ్ CivicAssist AI చాట్‌బాట్‌తో ఆటోమేటిక్‌గా సింక్ అవుతాయి.",
      emptyTitle: "మార్గదర్శక ప్రివ్యూను ప్రారంభించండి",
      emptyBody:
        "దిగువ ఉన్న సూచించిన ప్రశ్నలలో ఒకదాన్ని ఎంచుకోండి లేదా మీ స్వంత ప్రశ్నను టైప్ చేయండి.",
      backToSchemes: "పథకాలు చూడండి",
      openFormGuide: "ఫారమ్ గైడ్ తెరవండి",
    },
    formGuidePage: {
      eyebrow: "స్మార్ట్ ఫారమ్ గైడ్",
      title: "దశలవారీ దరఖాస్తు సిద్ధత",
      subtitle:
        "అధికారిక పోర్టల్‌కు వెళ్లే ముందు ఫీల్డ్‌లను అర్థం చేసుకుని పత్రాలను సిద్ధం చేసుకోవడానికి సురక్షితమైన ప్రాక్టీస్ గైడ్.",
      disclaimerTitle: "ప్రాక్టీస్ ప్రివ్యూ మాత్రమే:",
      disclaimerText:
        "ఇక్కడ నమోదు చేసిన సమాచారం ఏ ప్రభుత్వ పోర్టల్‌కు పంపబడదు లేదా సేవ్ చేయబడదు. తుది దరఖాస్తులను ఎప్పుడూ అధికారిక వెబ్‌సైట్లలో మాత్రమే చేయండి.",
      progressLabel: "గైడ్ పురోగతి",
      helperLabel: "ఫీల్డ్ మార్గదర్శక సూచన",
      prevBtn: "మునుపటి దశ",
      nextBtn: "తదుపరి దశ",
      restartBtn: "మళ్ళీ ప్రారంభించండి",
      reviewTitle: "సమర్పణకు ముందు రివ్యూ సారాంశం",
      reviewBody:
        "అధికారిక ప్రభుత్వ పోర్టల్‌కు వెళ్లే ముందు మీ ప్రాక్టీస్ వివరాలు మరియు చెక్‌లిస్ట్‌ను ఒకసారి పరిశీలించండి.",
      reviewChecklistDone: "{total} చెక్‌లిస్ట్ అంశాలలో {done} సిద్ధంగా గుర్తించబడ్డాయి",
      reviewEmptyField: "నమోదు చేయబడలేదు (ఐచ్ఛిక ప్రివ్యూ)",
      checklistHint: "మీరు సిద్ధం చేసుకున్న అంశాలను టిక్ చేయండి (సెషన్ ప్రివ్యూ మాత్రమే):",
      steps: [
        {
          id: "profile",
          label: "ప్రొఫైల్",
          heading: "ప్రాథమిక దరఖాస్తుదారు ప్రొఫైల్",
          description: "ఫీల్డ్ సూచనలు ఎలా కనిపిస్తాయో చూసేందుకు నమూనా వివరాలను నమోదు చేయండి.",
          tip: "ధృవీకరణ ఆలస్యాన్ని నివారించేందుకు మీ గుర్తింపు పత్రంలో ఉన్నట్లే పూర్తి పేరు రాయండి.",
          fields: [
            {
              key: "fullName",
              label: "పూర్తి పేరు (గుర్తింపు పత్రం ప్రకారం)",
              placeholder: "ఉదా., అనన్య రావు",
              hint: "అధికారిక గుర్తింపు పత్రంలో ఉన్న పూర్తి పేరును ఉపయోగించండి.",
            },
            {
              key: "preferredLanguage",
              label: "ఇష్టమైన భాష",
              placeholder: "ఇంగ్లీష్ లేదా తెలుగు",
              hint: "CivicAssist AI మీరు ఎంచుకున్న భాషలో ఫీల్డ్ సూచనలను అందిస్తుంది.",
            },
            {
              key: "stateRegion",
              label: "రాష్ట్రం / ప్రాంతం (నమూనా)",
              placeholder: "ఉదా., తెలంగాణ / ఆంధ్రప్రదేశ్",
              hint: "పథకాల లభ్యత మీ రాష్ట్రం లేదా కేంద్ర వర్గంపై ఆధారపడుతుంది.",
            },
          ],
        },
        {
          id: "education",
          label: "విద్య",
          heading: "విద్యా & కోర్సు వివరాలు",
          description: "కళాశాల రికార్డులతో సరిపోలేలా మీ నమోదు వివరాలను సిద్ధంగా ఉంచుకోండి.",
          tip: "ఫారమ్ ప్రస్తుత చదువు సంవత్సరం అడుగుతోందా లేదా గత ఉత్తీర్ణత సంవత్సరం అడుగుతోందా గమనించండి.",
          fields: [
            {
              key: "courseName",
              label: "ప్రస్తుత కోర్సు",
              placeholder: "ఉదా., B.Tech కంప్యూటర్ సైన్స్",
              hint: "బోనఫైడ్ లేదా నమోదు పత్రంలో ఉన్న డిగ్రీ పేరును రాయండి.",
            },
            {
              key: "academicYear",
              label: "ప్రస్తుత విద్యా సంవత్సరం",
              placeholder: "ఉదా., 3వ సంవత్సరం",
              hint: "అధికారిక పోర్టల్‌లో నడుస్తున్న విద్యా సంవత్సరాన్ని ఎంచుకోండి.",
            },
            {
              key: "institutionName",
              label: "కళాశాల / పాఠశాల పేరు",
              placeholder: "ఉదా., నమూనా ఇంజనీరింగ్ కళాశాల",
              hint: "డ్రాప్‌డౌన్ ఉంటే ఖచ్చితమైన నమోదు పేరును ఎంచుకోండి.",
            },
          ],
        },
        {
          id: "documents",
          label: "పత్రాలు",
          heading: "పత్రాల సిద్ధత చెక్‌లిస్ట్",
          description: "అధికారిక అప్‌లోడ్ ప్రారంభించే ముందు సాధారణ పత్రాలను పరిశీలించండి.",
          tip: "స్కాన్ చేసే ముందు ఫైల్ ఫార్మాట్ (PDF/JPG) మరియు గరిష్ట సైజు నియమాలను అధికారిక పోర్టల్‌లో చూడండి.",
          checklist: [
            { id: "id-proof", label: "గుర్తింపు పత్రం సూచన (పథకాన్ని బట్టి మారుతుంది)" },
            { id: "enrollment", label: "కళాశాల నమోదు / బోనఫైడ్ ధృవపత్రం" },
            { id: "academic-marks", label: "ఇటీవలి మార్కుల జాబితా / గ్రేడ్ సారాంశం" },
            { id: "supporting-cert", label: "అవసరమైన అదనపు సహాయక ధృవపత్రాలు" },
          ],
        },
        {
          id: "review",
          label: "రివ్యూ",
          heading: "రివ్యూ & అధికారిక పోర్టల్ చెక్‌లిస్ట్",
          description: "అధికారిక ప్రభుత్వ వెబ్‌సైట్‌కు వెళ్లే ముందు తుది పరిశీలన.",
          tip: "అసలైన పోర్టల్‌లో దరఖాస్తు చేసిన తర్వాత రసీదు PDF కాపీని భద్రపరుచుకోండి.",
        },
      ],
    },
    resourcesPage: {
      eyebrow: "వనరులు & సహాయం",
      title: "మార్గదర్శక లైబ్రరీ & తరచుగా అడిగే ప్రశ్నలు",
      subtitle:
        "స్పష్టమైన సూచనలు, పారదర్శక గమనికలు మరియు CivicAssist AI గురించి సాధారణ ప్రశ్నలకు సమాధానాలు.",
      disclaimerTitle: "ధృవీకరించిన లింకులు త్వరలో:",
      disclaimerText:
        "డేటాబేస్ ఇంటిగ్రేషన్‌లో ధృవీకరించబడే వరకు అధికారిక ప్రభుత్వ URLలు ఇక్కడ ఉంచబడలేదు. ఎలాంటి నకిలీ లింకులు ఇవ్వలేదు.",
      resourcesHeading: "ప్రణాళిక చేసిన వనరుల వర్గాలు",
      resources: [
        {
          id: "official-notices",
          icon: "book",
          accent: "page-card-blue",
          tag: "ప్రణాళికలో ఉంది",
          title: "అధికారిక పథకాల నోటీసులు",
          desc: "భవిష్యత్ RAG డేటాబేస్‌లో మూల లింకులతో కూడిన కేంద్ర మరియు రాష్ట్ర పథకాల ప్రకటనలు.",
        },
        {
          id: "doc-guides",
          icon: "checklist",
          accent: "page-card-emerald",
          tag: "ప్రివ్యూ అందుబాటులో ఉంది",
          title: "పత్రాల సిద్ధత టెంప్లేట్లు",
          desc: "సాధారణ పత్రాల వర్గాలను ఇంగ్లీష్ మరియు తెలుగులో సులభంగా వివరించే చెక్‌లిస్ట్‌లు.",
          to: "/form-guide",
          cta: "ఫారమ్ గైడ్ తెరవండి",
        },
        {
          id: "portal-safety",
          icon: "shield",
          accent: "page-card-violet",
          tag: "భద్రతా గైడ్",
          title: "సురక్షిత దరఖాస్తు అలవాట్లు",
          desc: "వెబ్‌సైట్ అధికారికతను నిర్ధారించుకోండి, OTP/పాస్‌వర్డ్‌లను పంచుకోవద్దు మరియు సమర్పించే ముందు తనిఖీ చేయండి.",
        },
      ],
      faqHeading: "తరచుగా అడిగే ప్రశ్నలు (FAQ)",
      faqs: [
        {
          id: "faq-official",
          q: "CivicAssist AI అధికారిక ప్రభుత్వ పోర్టల్ ఆ?",
          a: "కాదు. CivicAssist AI అనేది స్వతంత్ర B.Tech ప్రాజెక్ట్ మరియు డిజిటల్ అసిస్టెన్స్ కాన్సెప్ట్ మాత్రమే. ఇది ఏ ప్రభుత్వ విభాగానికి అనుబంధం కాదు.",
        },
        {
          id: "faq-real-ai",
          q: "ప్రస్తుతం AI చాట్ మరియు వాయిస్ ఫీచర్లు లైవ్‌లో ఉన్నాయా?",
          a: "ఇంకా లేవు. ప్రస్తుత ఫ్రంటెండ్ దశలో AI అసిస్టెంట్ మరియు ఫ్లోటింగ్ చాట్‌బాట్ రెండూ డెమో సమాధానాలను చూపిస్తాయి; వాయిస్ మోడ్ విజువల్ ప్రివ్యూ మాత్రమే.",
        },
        {
          id: "faq-schemes",
          q: "Explore Schemes పేజీలోని పథకాలు నిజమైనవేనా?",
          a: "కాదు. శోధన, ఫిల్టరింగ్ మరియు లేఅవుట్ చూపించడానికి ఇవి నమూనా కార్డులు మాత్రమే.",
        },
        {
          id: "faq-privacy",
          q: "Form Guide లేదా Chatbotలో టైప్ చేసిన వివరాలు బయట సేవ్ అవుతాయా?",
          a: "కాదు. Form Guide వివరాలు తాత్కాలికంగా మీ బ్రౌజర్ మెమరీలో మాత్రమే ఉంటాయి; చాట్ సందేశాలు sessionStorageలో మాత్రమే ఉంటాయి.",
        },
        {
          id: "faq-next",
          q: "CivicAssist AI తదుపరి దశలు ఏమిటి?",
          a: "రాబోయే దశలలో Express బ్యాకెండ్, Supabase PostgreSQL + pgvector మరియు Python FastAPI AI సర్వీస్ అనుసంధానించబడతాయి.",
        },
      ],
      archTitle: "ప్లాట్‌ఫారమ్ ఆర్కిటెక్చర్ చూడండి",
      archBody:
        "React ఫ్రంటెండ్, Express బ్యాకెండ్, FastAPI AI సర్వీస్ మరియు భవిష్యత్ Supabase + pgvector డేటాబేస్ ఎలా కలిసి పనిచేస్తాయో చూడండి.",
      archBtn: "స్టాక్ చూడండి",
    },
    notFound: {
      eyebrow: "404 · పేజీ కనుగొనబడలేదు",
      title: "ఆ పేజీ అందుబాటులో లేదు",
      body: "మీరు తెరిచిన లింక్ సరైనది కాదు. హోమ్ పేజీకి వెళ్ళండి లేదా దిగువ వర్క్‌స్పేస్‌లను ఎంచుకోండి.",
      homeBtn: "హోమ్‌కు వెళ్ళండి",
      schemesBtn: "పథకాలు చూడండి",
    },
  },
};
