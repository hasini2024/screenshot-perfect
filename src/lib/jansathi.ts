export type Language = "en" | "hi" | "te";
export type ServiceId = "pension" | "kisan" | "ration" | "documents";
export const languages = [
  { id: "en", name: "English", locale: "en-IN" },
  { id: "hi", name: "हिन्दी", locale: "hi-IN" },
  { id: "te", name: "తెలుగు", locale: "te-IN" },
] as const;
export const copy = {
  en: {
    tagline: "Your voice. Your government services.",
    home: "Home",
    services: "Services",
    chat: "Chat with JanSathi",
    how: "How it works",
    about: "About us",
    large: "Large text",
    contrast: "High contrast",
    welcome: "A helping hand, in your language",
    title: "How can we help you today?",
    intro: "Pensions, farmer benefits, ration cards and more. Just ask JanSathi.",
    tap: "Tap the mic. Speak your mind.",
    micHint: "Ask a question in English, हिन्दी or తెలుగు",
    listening: "Listening… tap to stop",
    type: "Or type your question here…",
    ask: "Ask JanSathi",
    choose: "Speak in the language you’re comfortable with",
    popular: "Popular services",
    popularSub: "A simpler way to find the help you need.",
    all: "View all services",
    start: "Get assistance",
    demo: "Demonstration only",
    demoNote: "Sample guidance, not a government portal. No access to live government records.",
    private: "No personal details needed",
    voice: "Voice-first & easy to use",
    inclusive: "Made for every generation",
    human: "Technology that feels human.",
    humanSub: "A familiar voice. A simple conversation. A helping hand for every Indian.",
    stepsTitle: "A little conversation. A clearer next step.",
    steps: ["Choose your language", "Tell us what you need", "Get step-by-step guidance"],
    stepDetails: [
      "English, Hindi or Telugu. Feel right at home.",
      "Speak naturally or type a question.",
      "Simple answers, one step at a time.",
    ],
    footer: "Built with care. For every Indian.",
    back: "Back",
    newChat: "New conversation",
    chatTitle: "Let’s take it one step at a time.",
    online: "Ready to help",
    greeting:
      "Namaste! I’m JanSathi, your government services companion. What would you like help with today?",
    send: "Send message",
    message: "Type your message…",
    speak: "Read responses aloud",
    stop: "Stop reading",
    unsupported: "Voice input is not available in this browser. Please type your question below.",
    denied: "Microphone access was not available. You can still type your question.",
    noSpeech: "I didn’t catch that. Please try again or type your question.",
    state:
      "Which state do you live in? Please type the state name. Do not share Aadhaar numbers, bank details or other personal information.",
    need: "Thank you. What do you need help with?",
    status: "Check status",
    apply: "How to apply",
    documents: "Documents needed",
    clarify:
      "I can guide you with pensions, PM-Kisan, ration cards and government documents. Please choose a service below.",
    sample:
      "Simulated example — not your actual status. A sample application is shown as “Under review”. To check a real application, use the official government portal or visit your nearest service centre. I cannot look up government records.",
    applyAnswer:
      "For a real application, visit your nearest government service centre or the official portal for your state. Ask staff to confirm eligibility and the application process. Requirements vary by state and scheme.",
    docAnswer:
      "Commonly requested documents include proof of identity, address and scheme eligibility. The exact list varies by state and scheme. Confirm with your local service centre before applying; do not upload personal documents here.",
    more: "Would you like to explore another service?",
    aboutTitle: "Government guidance for everyone.",
    aboutText:
      "JanSathi is a demonstration of a more accessible way to navigate government services. Designed with elderly people, rural communities and first-time internet users in mind, it brings simple, conversational guidance to English, Hindi and Telugu.",
    independence: "Independent by design",
    independenceText:
      "JanSathi is not affiliated with any government department. All status examples are simulated. For official decisions, eligibility and current information, contact the relevant government department.",
    privacyTitle: "Your privacy comes first",
    privacyText:
      "No sign-in is required. Do not enter Aadhaar numbers, bank details or sensitive information. Conversations remain in this browser session. Browser speech services may process audio when you use the microphone.",
  },
  hi: {
    tagline: "आपकी आवाज़। आपकी सरकारी सेवाएँ।",
    home: "होम",
    services: "सेवाएँ",
    chat: "जनसाथी से बात करें",
    how: "यह कैसे काम करता है",
    about: "हमारे बारे में",
    large: "बड़ा टेक्स्ट",
    contrast: "उच्च कंट्रास्ट",
    welcome: "आपकी भाषा में, आपका साथी",
    title: "आज हम आपकी क्या मदद कर सकते हैं?",
    intro: "पेंशन, किसान लाभ, राशन कार्ड और अधिक। बस जनसाथी से पूछें।",
    tap: "माइक दबाएँ। अपनी बात कहें।",
    micHint: "अंग्रेज़ी, हिन्दी या తెలుగు में सवाल पूछें",
    listening: "सुन रहे हैं… रोकने के लिए दबाएँ",
    type: "या अपना सवाल यहाँ लिखें…",
    ask: "जनसाथी से पूछें",
    choose: "वह भाषा चुनें जिसमें आप सहज हों",
    popular: "लोकप्रिय सेवाएँ",
    popularSub: "ज़रूरी सहायता पाने का सरल तरीका।",
    all: "सभी सेवाएँ देखें",
    start: "सहायता लें",
    demo: "केवल प्रदर्शन",
    demoNote: "नमूना मार्गदर्शन। सरकारी पोर्टल नहीं। वास्तविक रिकॉर्ड तक पहुँच नहीं है।",
    private: "व्यक्तिगत जानकारी की ज़रूरत नहीं",
    voice: "आवाज़ से आसान बातचीत",
    inclusive: "हर पीढ़ी के लिए",
    human: "तकनीक जो अपनों जैसी लगे।",
    humanSub: "एक परिचित आवाज़। एक सरल बातचीत। हर भारतीय का साथी।",
    stepsTitle: "छोटी बातचीत। स्पष्ट अगला कदम।",
    steps: ["अपनी भाषा चुनें", "अपनी ज़रूरत बताएँ", "आसान मार्गदर्शन पाएँ"],
    stepDetails: [
      "अंग्रेज़ी, हिन्दी या तेलुगु।",
      "बोलकर या लिखकर सवाल पूछें।",
      "सरल जवाब, एक-एक कदम।",
    ],
    footer: "हर भारतीय के लिए, अपनापन लेकर।",
    back: "वापस",
    newChat: "नई बातचीत",
    chatTitle: "चलिए, एक-एक कदम आगे बढ़ें।",
    online: "मदद के लिए तैयार",
    greeting: "नमस्ते! मैं जनसाथी हूँ, सरकारी सेवाओं में आपका साथी। आपको किस सेवा में मदद चाहिए?",
    send: "संदेश भेजें",
    message: "अपना संदेश लिखें…",
    speak: "जवाब आवाज़ में सुनें",
    stop: "पढ़ना रोकें",
    unsupported: "इस ब्राउज़र में आवाज़ से सवाल उपलब्ध नहीं है। कृपया नीचे लिखें।",
    denied: "माइक्रोफ़ोन उपलब्ध नहीं है। आप सवाल लिख सकते हैं।",
    noSpeech: "आपकी बात सुनाई नहीं दी। फिर कोशिश करें या सवाल लिखें।",
    state:
      "आप किस राज्य में रहते हैं? राज्य का नाम लिखें। आधार, बैंक या व्यक्तिगत जानकारी साझा न करें।",
    need: "धन्यवाद। आपको किस तरह की मदद चाहिए?",
    status: "स्थिति देखें",
    apply: "आवेदन कैसे करें",
    documents: "ज़रूरी दस्तावेज़",
    clarify:
      "मैं पेंशन, पीएम-किसान, राशन कार्ड और सरकारी दस्तावेज़ में मार्गदर्शन दे सकता हूँ। नीचे एक सेवा चुनें।",
    sample:
      "काल्पनिक उदाहरण — आपकी वास्तविक स्थिति नहीं। नमूना आवेदन “समीक्षाधीन” है। असली स्थिति के लिए आधिकारिक सरकारी पोर्टल या नज़दीकी सेवा केंद्र जाएँ। मैं सरकारी रिकॉर्ड नहीं देख सकता।",
    applyAnswer:
      "आवेदन के लिए नज़दीकी सरकारी सेवा केंद्र या अपने राज्य का आधिकारिक पोर्टल देखें। पात्रता और प्रक्रिया की पुष्टि करें। नियम राज्य और योजना के अनुसार बदलते हैं।",
    docAnswer:
      "आम तौर पर पहचान, पते और पात्रता के प्रमाण माँगे जाते हैं। सही सूची राज्य और योजना पर निर्भर करती है। सेवा केंद्र से पुष्टि करें; यहाँ व्यक्तिगत दस्तावेज़ न भेजें।",
    more: "क्या आप किसी दूसरी सेवा के बारे में जानना चाहते हैं?",
    aboutTitle: "सरकारी मार्गदर्शन, सभी के लिए।",
    aboutText:
      "जनसाथी सरकारी सेवाओं तक आसान पहुँच का एक प्रदर्शन है। बुज़ुर्गों, ग्रामीण समुदायों और नए इंटरनेट उपयोगकर्ताओं के लिए अंग्रेज़ी, हिन्दी और तेलुगु में सरल बातचीत।",
    independence: "स्वतंत्र पहल",
    independenceText:
      "जनसाथी किसी सरकारी विभाग से संबद्ध नहीं है। सभी स्थिति उदाहरण काल्पनिक हैं। आधिकारिक जानकारी के लिए संबंधित विभाग से संपर्क करें।",
    privacyTitle: "आपकी गोपनीयता सबसे पहले",
    privacyText:
      "साइन-इन की आवश्यकता नहीं। आधार, बैंक या संवेदनशील जानकारी न दें। बातचीत इस ब्राउज़र सत्र में रहती है। माइक उपयोग करते समय ब्राउज़र की आवाज़ सेवा ऑडियो संसाधित कर सकती है।",
  },
  te: {
    tagline: "మీ స్వరం. మీ ప్రభుత్వ సేవలు.",
    home: "హోమ్",
    services: "సేవలు",
    chat: "జనసాథితో మాట్లాడండి",
    how: "ఎలా పనిచేస్తుంది",
    about: "మా గురించి",
    large: "పెద్ద అక్షరాలు",
    contrast: "అధిక కాంట్రాస్ట్",
    welcome: "మీ భాషలో, మీకు తోడు",
    title: "ఈ రోజు మీకు ఎలా సహాయం చేయగలం?",
    intro: "పెన్షన్లు, రైతు ప్రయోజనాలు, రేషన్ కార్డులు ఇంకా మరెన్నో. జనసాథిని అడగండి.",
    tap: "మైక్ నొక్కండి. మీ మాట చెప్పండి.",
    micHint: "English, हिन्दी లేదా తెలుగులో అడగండి",
    listening: "వింటున్నాం… ఆపడానికి నొక్కండి",
    type: "లేదా మీ ప్రశ్న ఇక్కడ రాయండి…",
    ask: "జనసాథిని అడగండి",
    choose: "మీకు సౌకర్యంగా ఉన్న భాషను ఎంచుకోండి",
    popular: "ప్రముఖ సేవలు",
    popularSub: "మీకు కావాల్సిన సహాయం పొందడానికి సులభమైన మార్గం.",
    all: "అన్ని సేవలు చూడండి",
    start: "సహాయం పొందండి",
    demo: "ప్రదర్శన మాత్రమే",
    demoNote: "నమూనా మార్గదర్శకత్వం. ప్రభుత్వ పోర్టల్ కాదు. నిజమైన రికార్డులకు ప్రవేశం లేదు.",
    private: "వ్యక్తిగత వివరాలు అవసరం లేదు",
    voice: "మాట్లాడటం సులభం",
    inclusive: "ప్రతి తరానికి తోడు",
    human: "మనిషిలా పలకరించే సాంకేతికత.",
    humanSub: "పరిచయమైన స్వరం. సరళమైన సంభాషణ. ప్రతి భారతీయుడికి తోడు.",
    stepsTitle: "చిన్న సంభాషణ. స్పష్టమైన తదుపరి అడుగు.",
    steps: ["మీ భాష ఎంచుకోండి", "మీకు కావాల్సింది చెప్పండి", "దశలవారీ మార్గదర్శకత్వం పొందండి"],
    stepDetails: [
      "ఇంగ్లీష్, హిందీ లేదా తెలుగు.",
      "మాట్లాడండి లేదా ప్రశ్న రాయండి.",
      "సులభమైన సమాధానాలు, ఒక్కో అడుగు.",
    ],
    footer: "ప్రతి భారతీయుడి కోసం, ఆప్యాయతతో.",
    back: "వెనక్కి",
    newChat: "కొత్త సంభాషణ",
    chatTitle: "ఒక్కో అడుగు ముందుకు వెళ్దాం.",
    online: "సహాయానికి సిద్ధం",
    greeting: "నమస్తే! నేను జనసాథిని, ప్రభుత్వ సేవలలో మీకు తోడు. ఈ రోజు మీకు ఏ సహాయం కావాలి?",
    send: "సందేశం పంపండి",
    message: "మీ సందేశం రాయండి…",
    speak: "సమాధానాలు వినండి",
    stop: "చదవడం ఆపండి",
    unsupported: "ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ అందుబాటులో లేదు. దయచేసి ప్రశ్న రాయండి.",
    denied: "మైక్రోఫోన్ అందుబాటులో లేదు. మీ ప్రశ్న రాయవచ్చు.",
    noSpeech: "మీ మాట వినబడలేదు. మళ్లీ ప్రయత్నించండి లేదా రాయండి.",
    state:
      "మీరు ఏ రాష్ట్రంలో నివసిస్తున్నారు? రాష్ట్రం పేరు రాయండి. ఆధార్, బ్యాంకు లేదా వ్యక్తిగత వివరాలు పంచుకోవద్దు.",
    need: "ధన్యవాదాలు. మీకు ఏ సహాయం కావాలి?",
    status: "స్థితి చూడండి",
    apply: "ఎలా దరఖాస్తు చేయాలి",
    documents: "అవసరమైన పత్రాలు",
    clarify:
      "పెన్షన్, పీఎం-కిసాన్, రేషన్ కార్డు మరియు ప్రభుత్వ పత్రాలపై సహాయం చేయగలను. క్రింద సేవను ఎంచుకోండి.",
    sample:
      "కల్పిత ఉదాహరణ — ఇది మీ నిజమైన స్థితి కాదు. నమూనా దరఖాస్తు “సమీక్షలో ఉంది”. నిజమైన స్థితి కోసం అధికారిక పోర్టల్ లేదా సమీప సేవా కేంద్రాన్ని సందర్శించండి. నేను ప్రభుత్వ రికార్డులు చూడలేను.",
    applyAnswer:
      "దరఖాస్తు కోసం సమీప ప్రభుత్వ సేవా కేంద్రం లేదా మీ రాష్ట్ర అధికారిక పోర్టల్‌ను సందర్శించండి. అర్హత మరియు విధానాన్ని నిర్ధారించుకోండి. రాష్ట్రం, పథకాన్ని బట్టి నియమాలు మారుతాయి.",
    docAnswer:
      "సాధారణంగా గుర్తింపు, చిరునామా మరియు అర్హత రుజువులు అవసరం. ఖచ్చితమైన జాబితా రాష్ట్రం మరియు పథకంపై ఆధారపడి ఉంటుంది. సేవా కేంద్రంలో నిర్ధారించుకోండి; వ్యక్తిగత పత్రాలు ఇక్కడ పంపవద్దు.",
    more: "మరో సేవ గురించి తెలుసుకోవాలనుకుంటున్నారా?",
    aboutTitle: "ప్రభుత్వ మార్గదర్శకత్వం అందరికీ.",
    aboutText:
      "ప్రభుత్వ సేవలను సులభంగా తెలుసుకోవడానికి జనసాథి ఒక ప్రదర్శన. వృద్ధులు, గ్రామీణ ప్రజలు మరియు కొత్త ఇంటర్నెట్ వినియోగదారుల కోసం ఇంగ్లీష్, హిందీ మరియు తెలుగులో సరళమైన సంభాషణ.",
    independence: "స్వతంత్ర ప్రయత్నం",
    independenceText:
      "జనసాథి ఏ ప్రభుత్వ శాఖకు అనుబంధం కాదు. అన్ని స్థితి ఉదాహరణలు కల్పితాలు. అధికారిక సమాచారం కోసం సంబంధిత శాఖను సంప్రదించండి.",
    privacyTitle: "మీ గోప్యతకు ప్రాధాన్యం",
    privacyText:
      "సైన్-ఇన్ అవసరం లేదు. ఆధార్, బ్యాంకు లేదా సున్నితమైన వివరాలు ఇవ్వవద్దు. సంభాషణలు ఈ బ్రౌజర్ సత్రంలోనే ఉంటాయి. మైక్ వాడినప్పుడు బ్రౌజర్ వాయిస్ సేవ ఆడియోను ప్రాసెస్ చేయవచ్చు.",
  },
};
export const services: {
  id: ServiceId;
  title: Record<Language, string>;
  description: Record<Language, string>;
  tone: string;
}[] = [
  {
    id: "pension",
    title: { en: "Pension assistance", hi: "पेंशन सहायता", te: "పెన్షన్ సహాయం" },
    description: {
      en: "Understand your pension status, eligibility and next steps.",
      hi: "पेंशन की स्थिति, पात्रता और अगले कदम जानें।",
      te: "పెన్షన్ స్థితి, అర్హత మరియు తదుపరి అడుగులు తెలుసుకోండి.",
    },
    tone: "pension",
  },
  {
    id: "kisan",
    title: { en: "PM-Kisan scheme", hi: "पीएम-किसान योजना", te: "పీఎం-కిసాన్ పథకం" },
    description: {
      en: "Find guidance on farmer benefits and the application process.",
      hi: "किसान लाभ और आवेदन प्रक्रिया का मार्गदर्शन।",
      te: "రైతు ప్రయోజనాలు మరియు దరఖాస్తు విధానంపై సహాయం.",
    },
    tone: "kisan",
  },
  {
    id: "ration",
    title: { en: "Ration card services", hi: "राशन कार्ड सेवाएँ", te: "రేషన్ కార్డు సేవలు" },
    description: {
      en: "Get help with applications, updates and ration card queries.",
      hi: "आवेदन, बदलाव और राशन कार्ड सवालों में मदद।",
      te: "దరఖాస్తు, మార్పులు మరియు రేషన్ కార్డు ప్రశ్నలలో సహాయం.",
    },
    tone: "ration",
  },
  {
    id: "documents",
    title: { en: "Government documents", hi: "सरकारी दस्तावेज़", te: "ప్రభుత్వ పత్రాలు" },
    description: {
      en: "Know which documents you need and how to get started.",
      hi: "ज़रूरी दस्तावेज़ और शुरुआत कैसे करें, जानें।",
      te: "అవసరమైన పత్రాలు మరియు ఎలా ప్రారంభించాలో తెలుసుకోండి.",
    },
    tone: "documents",
  },
];
export function findService(text: string): ServiceId | undefined {
  const s = text.toLowerCase();
  if (/pension|पेंशन|పెన్షన్/.test(s)) return "pension";
  if (/kisan|farmer|किसान|రైతు|కిసాన్/.test(s)) return "kisan";
  if (/ration|राशन|రేషన్/.test(s)) return "ration";
  if (
    /document|aadhaar|certificate|income|caste|residence|domicile|birth|death|दस्तावेज़|प्रमाण पत्र|आय|जाति|निवास|जन्म|मृत्यु|పత్ర|ధృవీకరణ|ఆదాయ|కుల|నివాస|జనన|మరణ|ఆధార్/.test(
      s,
    )
  )
    return "documents";
  return undefined;
}
export type Stage = "service" | "state" | "need" | "complete";
export function nextReply(
  stage: Stage,
  text: string,
  lang: Language,
): { stage: Stage; text: string; service?: ServiceId; simulated?: boolean } {
  const t = copy[lang];
  if (stage === "service" || stage === "complete") {
    const service = findService(text);
    return service
      ? { stage: "state", text: t.state, service }
      : { stage: "service", text: t.clarify };
  }
  if (stage === "state") return { stage: "need", text: t.need };
  const s = text.toLowerCase();
  if (/status|स्थिति|స్థితి/.test(s))
    return { stage: "complete", text: t.sample + "\n\n" + t.more, simulated: true };
  if (/apply|application|आवेदन|దరఖాస్తు/.test(s))
    return { stage: "complete", text: t.applyAnswer + "\n\n" + t.more };
  if (/document|दस्तावेज़|పత్ర/.test(s))
    return { stage: "complete", text: t.docAnswer + "\n\n" + t.more };
  return { stage: "need", text: t.need };
}
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | JanSathi` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | JanSathi` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
