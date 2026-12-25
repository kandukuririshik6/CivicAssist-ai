export const CHATBOT_COPY = {
  en: {
    brandName: "CivicAssist AI",
    statusLabel: "UI Demo Mode",
    launcherAria: "Open CivicAssist AI Assistant",
    greetingTooltip: "Hi! Need help finding government schemes?",
    dismissGreeting: "Dismiss greeting",
    closeAria: "Close chat panel",
    minimizeAria: "Minimize chat panel",
    clearAria: "Clear conversation",
    clearLabel: "Clear",
    micAria: "Voice input preview (demo only)",
    sendAria: "Send message",
    langGroupAria: "Chatbot language selector",
    inputPlaceholder: "Ask about schemes or forms...",
    demoBanner:
      "UI Demonstration only — responses are predefined previews. No live AI or speech API is connected.",
    micNotice:
      "Voice recognition is not connected yet. In a future phase, you will be able to speak in English or Telugu.",
    welcomeTitle: "Hello! I'm CivicAssist AI",
    welcomeText:
      "I'm your friendly scheme & form guidance preview. Pick a suggested question below or type your own message to test the interface.",
    suggestedLabel: "Suggested questions",
    typingLabel: "CivicAssist AI is typing",
    demoTag: "Demo Response",
    errorTag: "Error",
    errorMessage:
      "Sorry, I couldn't prepare a response right now. Please try again.",
    retryLabel: "Retry",
    userTag: "You",
    assistantTag: "CivicAssist AI",
    suggestions: [
      {
        id: "college-scholarships",
        text: "Find scholarships for college students.",
      },
      {
        id: "eligibility-check",
        text: "Which government schemes am I eligible for?",
      },
      {
        id: "required-documents",
        text: "What documents are required for applications?",
      },
      {
        id: "form-guide",
        text: "Explain how to fill out a government application form.",
      },
      {
        id: "understand-scheme",
        text: "Help me understand a government scheme.",
      },
    ],
    responses: {
      collegeScholarships:
        "This is a demonstration response. Once connected to verified government portals and our FastAPI RAG service, I will help you browse college scholarship options filtered by your course, state, and study level—with official source links. For now, check the Scheme Discovery Bento Grid on this page for sample UI cards.",
      eligibility:
        "This is a demonstration response. Real eligibility matching is not active yet, and I will never guess official rules. In a future phase, you will be able to share basic profile details so CivicAssist AI can compare them against verified official scheme criteria.",
      documents:
        "This is a demonstration response. Common application checklists typically include categories like identity proof, educational enrollment records, and supporting certificates—but exact requirements vary by scheme. Always verify the final list on the official government portal.",
      formGuide:
        "This is a demonstration response. Our planned Smart Form Assistant will explain each form field in plain English or Telugu, flag common formatting errors (like dates and name spelling), and help you review your checklist before submitting directly on the official portal.",
      understandScheme:
        "This is a demonstration response. In upcoming phases, you can paste or select an official scheme notice and I will break it down into simple bullet points: purpose, target audience, steps to apply, and source references you can verify yourself.",
      fallback:
        "Thanks for trying the CivicAssist AI chat preview! This is a predefined demonstration response—live AI, official scheme databases, and FastAPI integration will be connected in upcoming phases. Try one of the suggested questions to explore the planned workflows.",
    },
  },
  te: {
    brandName: "CivicAssist AI",
    statusLabel: "UI డెమో మోడ్",
    launcherAria: "CivicAssist AI అసిస్టెంట్‌ను తెరవండి",
    greetingTooltip: "నమస్కారం! ప్రభుత్వ పథకాలను కనుగొనడంలో సహాయం కావాలా?",
    dismissGreeting: "సందేశాన్ని మూసివేయండి",
    closeAria: "చాట్ ప్యానెల్‌ను మూసివేయండి",
    minimizeAria: "చాట్ ప్యానెల్‌ను తగ్గించండి",
    clearAria: "సంభాషణను క్లియర్ చేయండి",
    clearLabel: "క్లియర్",
    micAria: "వాయిస్ ఇన్‌పుట్ ప్రివ్యూ (డెమో మాత్రమే)",
    sendAria: "సందేశాన్ని పంపండి",
    langGroupAria: "చాట్‌బాట్ భాష ఎంపిక",
    inputPlaceholder: "పథకాలు లేదా ఫారమ్‌ల గురించి...",
    demoBanner:
      "UI డెమో మాత్రమే — సమాధానాలు ముందే నిర్వచించిన ప్రివ్యూలు. లైవ్ AI లేదా స్పీచ్ API కనెక్ట్ చేయబడలేదు.",
    micNotice:
      "వాయిస్ గుర్తింపు ఇంకా అనుసంధానించబడలేదు. భవిష్యత్ దశలో మీరు ఇంగ్లీష్ లేదా తెలుగులో మాట్లాడగలరు.",
    welcomeTitle: "నమస్కారం! నేను CivicAssist AI",
    welcomeText:
      "ప్రభుత్వ పథకాలు మరియు ఫారమ్‌ల మార్గదర్శకత్వ UI ప్రివ్యూ ఇది. దిగువ ఉన్న సూచించిన ప్రశ్నలలో ఒకదాన్ని ఎంచుకోండి లేదా మీ సందేశాన్ని టైప్ చేయండి.",
    suggestedLabel: "సూచించిన ప్రశ్నలు",
    typingLabel: "CivicAssist AI టైప్ చేస్తోంది",
    demoTag: "డెమో సమాధానం",
    errorTag: "లోపం",
    errorMessage:
      "క్షమించండి, ప్రస్తుతం సమాధానాన్ని సిద్ధం చేయలేకపోయాను. దయచేసి మళ్ళీ ప్రయత్నించండి.",
    retryLabel: "మళ్ళీ ప్రయత్నించండి",
    userTag: "మీరు",
    assistantTag: "CivicAssist AI",
    suggestions: [
      {
        id: "college-scholarships",
        text: "కళాశాల విద్యార్థుల కోసం స్కాలర్‌షిప్‌లను కనుగొనండి.",
      },
      {
        id: "eligibility-check",
        text: "నేను ఏ ప్రభుత్వ పథకాలకు అర్హుడిని?",
      },
      {
        id: "required-documents",
        text: "దరఖాస్తులకు ఏ పత్రాలు అవసరం?",
      },
      {
        id: "form-guide",
        text: "ప్రభుత్వ దరఖాస్తు ఫారమ్‌ను ఎలా నింపాలో వివరించండి.",
      },
      {
        id: "understand-scheme",
        text: "ఒక ప్రభుత్వ పథకాన్ని అర్థం చేసుకోవడానికి నాకు సహాయం చేయండి.",
      },
    ],
    responses: {
      collegeScholarships:
        "ఇది ఒక డెమో సమాధానం. ధృవీకరించిన ప్రభుత్వ పోర్టల్‌లు మరియు మా FastAPI RAG సర్వీస్‌తో అనుసంధానించిన తర్వాత, మీ కోర్సు మరియు చదువు స్థాయి ఆధారంగా స్కాలర్‌షిప్ వివరాలను అధికారిక లింకులతో చూపిస్తాను. ప్రస్తుతం ఈ పేజీలోని బెంటో గ్రిడ్‌లో నమూనా కార్డులను చూడవచ్చు.",
      eligibility:
        "ఇది ఒక డెమో సమాధానం. అసలైన అర్హత తనిఖీ ఇంకా యాక్టివ్ కాదు మరియు నేను అధికారిక నియమాలను అంచనా వేయను. భవిష్యత్ దశలో, ధృవీకరించిన ప్రభుత్వ నిబంధనలతో పోల్చి మార్గదర్శకత్వం అందిస్తాను.",
      documents:
        "ఇది ఒక డెమో సమాధానం. సాధారణంగా గుర్తింపు పత్రాలు, విద్యా నమోదు రికార్డులు మరియు సహాయక ధృవపత్రాల వంటి వర్గాలు అవసరం అవుతాయి — కానీ ఖచ్చితమైన పత్రాలు పథకాన్ని బట్టి మారతాయి. ఎప్పుడూ అధికారిక పోర్టల్‌లో తుది జాబితాను తనిఖీ చేయండి.",
      formGuide:
        "ఇది ఒక డెమో సమాధానం. మా స్మార్ట్ ఫారమ్ అసిస్టెంట్ ప్రతి ఫీల్డ్‌ను సులభమైన తెలుగు లేదా ఇంగ్లీష్‌లో వివరిస్తుంది, సాధారణ ఫార్మాటింగ్ తప్పులను గుర్తించడానికి సహాయపడుతుంది మరియు సమర్పించే ముందు చెక్‌లిస్ట్‌ను సిద్ధం చేస్తుంది.",
      understandScheme:
        "ఇది ఒక డెమో సమాధానం. రాబోయే దశలలో, మీరు అధికారిక పథకం నోటీసును ఎంచుకుని లేదా పేస్ట్ చేసి, దాని లక్ష్యం, దరఖాస్తు దశలు మరియు మూల లింకులను సులభమైన పాయింట్లలో తెలుసుకోవచ్చు.",
      fallback:
        "CivicAssist AI చాట్ ప్రివ్యూను ప్రయత్నించినందుకు ధన్యవాదాలు! ఇది ముందే నిర్వచించిన డెమో సమాధానం — లైవ్ AI మరియు FastAPI కనెక్షన్ రాబోయే దశలలో జోడించబడతాయి. ఇతర వర్క్‌ఫ్లోలను చూడటానికి సూచించిన ప్రశ్నలలో ఒకదాన్ని ప్రయత్నించండి.",
    },
  },
};
