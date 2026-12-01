import { findService, services, type Language, type ServiceId } from "@/lib/jansathi";
import { findState, getStateById, type StateInfo } from "./states";
import { findTopic, serviceOptions, type TopicId } from "./workflows";
import { buildPensionReply } from "./responses-pension";
import { buildKisanReply } from "./responses-kisan";
import { buildRationReply } from "./responses-ration";
import { buildDocumentReply } from "./responses-documents";
import type { ConversationState, StructuredReply } from "./types";

export type AssistantPayload =
  | { kind: "clarify-service" }
  | { kind: "ask-state"; service: ServiceId }
  | { kind: "ask-state-retry"; service: ServiceId }
  | { kind: "ask-need"; service: ServiceId; stateId: string }
  | { kind: "ask-need-retry"; service: ServiceId; stateId: string }
  | { kind: "topic-answer"; service: ServiceId; stateId: string; topicId: TopicId }
  | { kind: "followup-time-fee"; service: ServiceId; stateId: string }
  | { kind: "followup-where"; service: ServiceId; stateId: string }
  | { kind: "privacy-warning"; next?: AssistantPayload };

export type EngineResult = {
  state: ConversationState;
  payload: AssistantPayload;
  simulated?: boolean;
};

const serviceIntros: Record<ServiceId, Record<Language, string>> = {
  pension: {
    en: "I can help you with Pension Assistance — including application status, payment details, eligibility, required documents, applying, and delayed payments.",
    hi: "मैं पेंशन सहायता में आपकी मदद कर सकता हूँ — आवेदन स्थिति, भुगतान जानकारी, पात्रता, ज़रूरी दस्तावेज़, नया आवेदन और देरी के कारण।",
    te: "పెన్షన్ సహాయంలో నేను మీకు తోడుగా ఉంటాను — దరఖాస్తు స్థితి, చెల్లింపు వివరాలు, అర్హత, అవసరమైన పత్రాలు, దరఖాస్తు మరియు ఆలస్య కారణాలు.",
  },
  kisan: {
    en: "I can guide you with PM-Kisan Services — beneficiary status, ₹6,000 yearly instalments, new farmer registration, eligibility, documents, and payment issues.",
    hi: "मैं पीएम-किसान सेवाओं में मार्गदर्शन दे सकता हूँ — लाभार्थी स्थिति, ₹6,000 वार्षिक किश्तें, नया किसान पंजीकरण, पात्रता, दस्तावेज़ और भुगतान समस्याएँ।",
    te: "పీఎం-కిసాన్ సేవలలో నేను సహాయం చేయగలను — లబ్ధిదారుని స్థితి, ₹6,000 వార్షిక వాయిదాలు, కొత్త రైతు నమోదు, అర్హత, పత్రాలు మరియు చెల్లింపు సమస్యలు.",
  },
  ration: {
    en: "I can help with Ration Card Services — new applications, status checks, adding or removing family members, corrections, required documents, and rejection reasons.",
    hi: "मैं राशन कार्ड सेवाओं में मदद कर सकता हूँ — नया आवेदन, स्थिति जाँच, सदस्य जोड़ना या हटाना, विवरण सुधार, ज़रूरी दस्तावेज़ और अस्वीकृति के कारण।",
    te: "రేషన్ కార్డు సేవలలో సహాయం చేయగలను — కొత్త దరఖాస్తు, స్థితి తనిఖీ, కుటుంబ సభ్యులను చేర్చడం లేదా తొలగించడం, సవరణలు, పత్రాలు మరియు తిరస్కరణ కారణాలు.",
  },
  documents: {
    en: "I can guide you with Government Documents — Income, Caste, Residence, Birth, Death, and other common certificates.",
    hi: "मैं सरकारी दस्तावेज़ों में आपकी मदद कर सकता हूँ — आय, जाति, निवास, जन्म, मृत्यु और अन्य सामान्य प्रमाण पत्र।",
    te: "ప్రభుత్వ పత్రాలలో నేను మార్గదర్శకత్వం ఇవ్వగలను — ఆదాయం, కులం, నివాసం, జననం, మరణం మరియు ఇతర సాధారణ ధృవీకరణ పత్రాలు.",
  },
};

function hasSensitiveNumbers(text: string): boolean {
  const digits = text.replace(/[\s-]/g, "");
  return /\d{11,16}/.test(digits);
}

function buildTopicReply(
  service: ServiceId,
  topicId: TopicId,
  stateInfo: StateInfo,
  lang: Language,
): StructuredReply {
  if (service === "pension") return buildPensionReply(topicId, stateInfo, lang);
  if (service === "kisan") return buildKisanReply(topicId, stateInfo, lang);
  if (service === "ration") return buildRationReply(topicId, stateInfo, lang);
  return buildDocumentReply(topicId, stateInfo, lang);
}

export function renderPayload(payload: AssistantPayload, lang: Language): StructuredReply {
  if (payload.kind === "privacy-warning") {
    const warn =
      lang === "hi"
        ? "गोपनीयता चेतावनी: कृपया आधार नंबर, बैंक खाता या कोई निजी संख्या यहाँ न लिखें। जनसाथी व्यक्तिगत डेटा संग्रहीत नहीं करता।"
        : lang === "te"
          ? "గోప్యతా హెచ్చరిక: దయచేసి ఆధార్ నంబర్, బ్యాంకు ఖాతా లేదా ఇతర వ్యక్తిగత నంబర్లు ఇక్కడ రాయవద్దు. జనసాథి వ్యక్తిగత వివరాలను సేకరించదు."
          : "Privacy reminder: Please never enter Aadhaar numbers, bank account numbers, or sensitive personal details here. JanSathi does not store or verify personal IDs.";
    if (!payload.next) return { text: warn };
    const inner = renderPayload(payload.next, lang);
    return { ...inner, text: `${warn}\n\n${inner.text}` };
  }

  if (payload.kind === "clarify-service") {
    return {
      text:
        lang === "hi"
          ? "मैं चार सरकारी सेवा श्रेणियों में पूरी सहायता दे सकता हूँ: पेंशन सहायता, पीएम-किसान, राशन कार्ड और सरकारी दस्तावेज़। कृपया नीचे एक सेवा चुनें या अपना सवाल पूछें।"
          : lang === "te"
            ? "నేను నాలుగు ప్రభుత్వ సేవలలో పూర్తి సహాయం చేయగలను: పెన్షన్ సహాయం, పీఎం-కిసాన్, రేషన్ కార్డు మరియు ప్రభుత్వ పత్రాలు. దయచేసి క్రింద సేవను ఎంచుకోండి లేదా మీ ప్రశ్న అడగండి."
            : "I can help across four government service categories: Pension Assistance, PM-Kisan, Ration Card Services, and Government Documents. Choose a service below or ask your question.",
    };
  }

  if (payload.kind === "ask-state") {
    const intro = serviceIntros[payload.service][lang];
    const ask =
      lang === "hi"
        ? "आप भारत के किस राज्य या केंद्र शासित प्रदेश में रहते हैं? नीचे चुनें या नाम लिखें। (आधार या बैंक विवरण साझा न करें।)"
        : lang === "te"
          ? "మీరు భారతదేశంలోని ఏ రాష్ట్రం లేదా కేంద్రపాలిత ప్రాంతంలో నివసిస్తున్నారు? క్రింద ఎంచుకోండి లేదా పేరు రాయండి. (ఆధార్ లేదా బ్యాంకు వివరాలు ఇవ్వవద్దు.)"
          : "Which Indian state or union territory do you live in? Pick from the list below or type the name. (Never share Aadhaar or bank details.)";
    return { text: `${intro}\n\n${ask}` };
  }

  if (payload.kind === "ask-state-retry") {
    return {
      text:
        lang === "hi"
          ? "मुझे राज्य का नाम समझ नहीं आया। कृपया किसी भी भारतीय राज्य या केंद्र शासित प्रदेश का नाम लिखें (जैसे तेलंगाना, महाराष्ट्र, उत्तर प्रदेश, दिल्ली) या नीचे की सूची से चुनें।"
          : lang === "te"
            ? "రాష్ట్రం పేరు స్పష్టంగా అర్థం కాలేదు. దయచేసి ఏదైనా భారతీయ రాష్ట్రం లేదా కేంద్రపాలిత ప్రాంతం పేరు రాయండి (ఉదా: తెలంగాణ, ఆంధ్రప్రదేశ్, కర్ణాటక) లేదా క్రింది జాబితా నుండి ఎంచుకోండి."
            : "I didn’t recognise that state name. Please type any Indian state or union territory (such as Telangana, Maharashtra, Bihar, or Delhi) or choose one from the selector below.",
    };
  }

  const stateInfo = getStateById(payload.stateId);
  const stateName = stateInfo ? stateInfo.name[lang] : "";
  const serviceTitle = services.find((s) => s.id === payload.service)?.title[lang] ?? "";

  if (payload.kind === "ask-need") {
    return {
      text:
        lang === "hi"
          ? `बढ़िया — मैंने ${stateName} में ${serviceTitle} के लिए संदर्भ सेट कर दिया है। आपको किस विषय में मदद चाहिए? नीचे दिए विकल्प चुनें या अपना सवाल लिखें।`
          : lang === "te"
            ? `ధన్యవాదాలు — ${stateName} లోని ${serviceTitle} కోసం వివరాలు సిద్ధంగా ఉన్నాయి. మీకు ఏ ప్రత్యేక సహాయం కావాలి? క్రింది ఎంపికలలో ఒకదాన్ని ఎంచుకోండి లేదా మీ ప్రశ్న రాయండి.`
            : `Got it — showing ${serviceTitle} guidance for ${stateName}. What specific help do you need? Choose an option below or ask in your own words.`,
    };
  }

  if (payload.kind === "ask-need-retry") {
    return {
      text:
        lang === "hi"
          ? `${stateName} में ${serviceTitle} के लिए कृपया नीचे दिए गए विकल्पों में से चुनें, या स्पष्ट रूप से पूछें (जैसे स्थिति, दस्तावेज़, पात्रता या आवेदन)।`
          : lang === "te"
            ? `${stateName} లోని ${serviceTitle} కోసం దయచేసి క్రింది ఎంపికలలో ఒకదాన్ని ఎంచుకోండి, లేదా మీ ప్రశ్నను స్పష్టంగా అడగండి.`
            : `For ${serviceTitle} in ${stateName}, please pick one of the options below or ask a specific question (such as status, documents, eligibility, or how to apply).`,
    };
  }

  if (payload.kind === "followup-time-fee" && stateInfo) {
    const center = stateInfo.serviceCenter[lang];
    return {
      text:
        lang === "hi"
          ? `${stateName} में ${serviceTitle} के लिए सामान्य समय और शुल्क:\n• समय: अधिकांश सत्यापन व प्रमाण पत्र में 7 से 30 कार्य दिवस लगते हैं (योजना और क्षेत्रीय जांच के अनुसार)।\n• शुल्क: सरकारी कल्याण योजनाओं के लिए आवेदन निःशुल्क या नाममात्र सेवा केंद्र शुल्क पर होता है। सटीक शुल्क ${center} से पुष्टि करें।`
          : lang === "te"
            ? `${stateName} లో ${serviceTitle} కోసం సాధారణ సమయం మరియు రుసుము:\n• సమయం: చాలా దరఖాస్తులు మరియు ధృవీకరణ పత్రాలకు 7 నుండి 30 పని రోజులు పడుతుంది.\n• రుసుము: సంక్షేమ పథకాల దరఖాస్తులు ఉచితం లేదా స్వల్ప సేవా కేంద్రం రుసుము ఉంటుంది. ఖచ్చితమైన వివరాలు ${center} లో తెలుసుకోండి.`
            : `Typical timeline and fees for ${serviceTitle} in ${stateName}:\n• Timeline: Most verifications and certificates take 7 to 30 working days depending on field checks.\n• Fees: Welfare scheme applications are generally free or carry a small nominal centre service fee. Confirm exact fees at ${center}.`,
      links: [{ label: stateInfo.portalName, url: stateInfo.portalUrl }],
    };
  }

  if (payload.kind === "followup-where" && stateInfo) {
    const center = stateInfo.serviceCenter[lang];
    return {
      text:
        lang === "hi"
          ? `${stateName} में ${serviceTitle} के लिए आप ${center} पर ऑफलाइन मदद ले सकते हैं, या नीचे दिए आधिकारिक सरकारी पोर्टल पर ऑनलाइन आवेदन व सत्यापन कर सकते हैं।`
          : lang === "te"
            ? `${stateName} లో ${serviceTitle} కోసం మీరు ${center} వద్ద నేరుగా సహాయం పొందవచ్చు, లేదా క్రింది అధికారిక ప్రభుత్వ పోర్టల్ ద్వారా ఆన్‌లైన్‌లో దరఖాస్తు మరియు తనిఖీ చేయవచ్చు.`
            : `For ${serviceTitle} in ${stateName}, you can get in-person assistance at ${center}, or apply and verify online using the official government portal below.`,
      links: [{ label: stateInfo.portalName, url: stateInfo.portalUrl }],
    };
  }

  if (payload.kind === "topic-answer" && stateInfo) {
    return buildTopicReply(payload.service, payload.topicId, stateInfo, lang);
  }

  return { text: "" };
}

export function processMessage(current: ConversationState, rawText: string): EngineResult {
  const text = rawText.trim();
  const privacyHit = hasSensitiveNumbers(text);

  const detectedState = findState(text);
  const detectedService = findService(text);
  // Try matching a topic in the detected or current service first, then across all services
  const detectedTopic =
    findTopic(text, detectedService ?? current.service) ??
    (current.stage === "service" || !current.service ? findTopic(text) : undefined);

  const activeService = detectedService ?? detectedTopic?.service ?? current.service;
  const activeStateId = detectedState?.id ?? current.stateId;

  const wrap = (result: EngineResult): EngineResult =>
    privacyHit
      ? { ...result, payload: { kind: "privacy-warning", next: result.payload } }
      : result;

  // 1. No service known yet
  if (!activeService) {
    return wrap({
      state: { stage: "service", ...(activeStateId ? { stateId: activeStateId } : {}) },
      payload: { kind: "clarify-service" },
    });
  }

  // 2. Service known, but state not yet provided
  if (!activeStateId) {
    const retry = current.stage === "state" && current.service === activeService && !detectedService;
    return wrap({
      state: {
        stage: "state",
        service: activeService,
        ...(detectedTopic ? { topicId: detectedTopic.id } : {}),
      },
      payload: retry
        ? { kind: "ask-state-retry", service: activeService }
        : { kind: "ask-state", service: activeService },
    });
  }

  // 3. User just provided state (and had a pending topic from earlier, or asked a topic in the same turn)
  const pendingTopic = detectedTopic?.id ?? (current.stage === "state" ? current.topicId : undefined);
  if (pendingTopic && serviceOptions[activeService].some((o) => o.id === pendingTopic)) {
    const isDemoTopic =
      pendingTopic === "pension-status" ||
      pendingTopic === "pension-payment" ||
      pendingTopic === "kisan-status" ||
      pendingTopic === "kisan-instalments" ||
      pendingTopic === "ration-status" ||
      activeService === "documents";
    return wrap({
      state: { stage: "answered", service: activeService, stateId: activeStateId, topicId: pendingTopic },
      payload: {
        kind: "topic-answer",
        service: activeService,
        stateId: activeStateId,
        topicId: pendingTopic,
      },
      ...(isDemoTopic ? { simulated: true } : {}),
    });
  }

  // 4. User switched state while already on an answered topic -> re-answer for new state
  if (
    detectedState &&
    current.stateId &&
    detectedState.id !== current.stateId &&
    current.topicId &&
    current.service === activeService
  ) {
    return wrap({
      state: {
        stage: "answered",
        service: activeService,
        stateId: detectedState.id,
        topicId: current.topicId,
      },
      payload: {
        kind: "topic-answer",
        service: activeService,
        stateId: detectedState.id,
        topicId: current.topicId,
      },
    });
  }

  // 5. Contextual follow-up questions when service + state are active
  if (/fee|cost|charge|free|time|days|how long|शुल्क|फीस|कितने दिन|समय|రుసుము|ఎన్ని రోజులు|సమయం/i.test(text)) {
    return wrap({
      state: {
        stage: "answered",
        service: activeService,
        stateId: activeStateId,
        ...(current.topicId ? { topicId: current.topicId } : {}),
      },
      payload: { kind: "followup-time-fee", service: activeService, stateId: activeStateId },
    });
  }
  if (/where|office|center|centre|online|portal|helpline|कहाँ|केंद्र|ऑनलाइन|पोर्टल|ఎక్కడ|కేంద్రం|ఆన్‌లైన్|పోర్టల్/i.test(text)) {
    return wrap({
      state: {
        stage: "answered",
        service: activeService,
        stateId: activeStateId,
        ...(current.topicId ? { topicId: current.topicId } : {}),
      },
      payload: { kind: "followup-where", service: activeService, stateId: activeStateId },
    });
  }

  // 6. Service + state are known, ask what specific help they need
  const needRetry = current.stage === "need" && current.service === activeService && !detectedState;
  return wrap({
    state: { stage: "need", service: activeService, stateId: activeStateId },
    payload: needRetry
      ? { kind: "ask-need-retry", service: activeService, stateId: activeStateId }
      : { kind: "ask-need", service: activeService, stateId: activeStateId },
  });
}