import type { Language, ServiceId } from "@/lib/jansathi";

export type TopicId =
  // Pension (6)
  | "pension-status"
  | "pension-payment"
  | "pension-apply"
  | "pension-eligibility"
  | "pension-documents"
  | "pension-delay"
  // PM-Kisan (6)
  | "kisan-status"
  | "kisan-instalments"
  | "kisan-register"
  | "kisan-eligibility"
  | "kisan-documents"
  | "kisan-problems"
  // Ration Card (7)
  | "ration-apply"
  | "ration-status"
  | "ration-add-member"
  | "ration-remove-member"
  | "ration-correction"
  | "ration-documents"
  | "ration-rejection"
  // Government Documents (6)
  | "doc-income"
  | "doc-caste"
  | "doc-residence"
  | "doc-birth"
  | "doc-death"
  | "doc-other";

export type ServiceOption = {
  id: TopicId;
  service: ServiceId;
  label: Record<Language, string>;
  pattern: RegExp;
};

export const serviceOptions: Record<ServiceId, ServiceOption[]> = {
  pension: [
    {
      id: "pension-status",
      service: "pension",
      label: { en: "Check application status", hi: "आवेदन स्थिति देखें", te: "దరఖాస్తు స్థితి చూడండి" },
      pattern: /status|track|progress|स्थिति|स्टेटस|స్థితి|దరఖాస్తు స్థితి/i,
    },
    {
      id: "pension-payment",
      service: "pension",
      label: { en: "Check pension payment info", hi: "पेंशन भुगतान जानकारी", te: "పెన్షన్ చెల్లింపు వివరాలు" },
      pattern: /payment|amount|paid|money|credit|भुगतान|पैसा|राशि|చెల్లింపు|డబ్బు|మొత్తం/i,
    },
    {
      id: "pension-apply",
      service: "pension",
      label: { en: "Apply for a pension", hi: "पेंशन के लिए आवेदन", te: "పెన్షన్ కోసం దరఖాస్తు" },
      pattern: /apply|new pension|register|आवेदन|नया|నమోదు|కొత్త|దరఖాస్తు/i,
    },
    {
      id: "pension-eligibility",
      service: "pension",
      label: { en: "Check eligibility", hi: "पात्रता जाँचें", te: "అర్హత తెలుసుకోండి" },
      pattern: /eligib|qualify|age|who can|पात्र|योग्य|उम्र|అర్హత|వయసు/i,
    },
    {
      id: "pension-documents",
      service: "pension",
      label: { en: "Required documents", hi: "ज़रूरी दस्तावेज़", te: "అవసరమైన పత్రాలు" },
      pattern: /document|paper|proof|दस्तावेज़|कागज़|పత్రాలు|రుజువు/i,
    },
    {
      id: "pension-delay",
      service: "pension",
      label: { en: "Understand delayed payments", hi: "भुगतान में देरी समझें", te: "ఆలస్యమైన చెల్లింపులు" },
      pattern: /delay|late|not received|stopped|pending|देरी|रुका|नहीं आया|ఆలస్యం|రాలేదు|ఆగిపోయింది/i,
    },
  ],
  kisan: [
    {
      id: "kisan-status",
      service: "kisan",
      label: { en: "Check beneficiary status", hi: "लाभार्थी स्थिति देखें", te: "లబ్ధిదారుని స్థితి చూడండి" },
      pattern: /beneficiary|status|check|लाभार्थी|स्थिति|లబ్ధిదారు|స్థితి/i,
    },
    {
      id: "kisan-instalments",
      service: "kisan",
      label: { en: "Understand payment instalments", hi: "भुगतान किश्तें समझें", te: "చెల్లింపు వాయిదాలు తెలుసుకోండి" },
      pattern: /instalment|installment|payment|2000|6000|किश्त|किस्त|भुगतान|వాయిదా|చెల్లింపు/i,
    },
    {
      id: "kisan-register",
      service: "kisan",
      label: { en: "New farmer registration", hi: "नया किसान पंजीकरण", te: "కొత్త రైతు నమోదు" },
      pattern: /register|new farmer|apply|enroll|पंजीकरण|नया किसान|आवेदन|నమోదు|కొత్త రైతు|దరఖాస్తు/i,
    },
    {
      id: "kisan-eligibility",
      service: "kisan",
      label: { en: "Eligibility requirements", hi: "पात्रता शर्तें", te: "అర్హత నియమాలు" },
      pattern: /eligib|who can|qualify|land|पात्र|शर्त|योग्य|అర్హత|నియమాలు/i,
    },
    {
      id: "kisan-documents",
      service: "kisan",
      label: { en: "Required documents", hi: "ज़रूरी दस्तावेज़", te: "అవసరమైన పత్రాలు" },
      pattern: /document|paper|ekyc|e-kyc|दस्तावेज़|कागज़|పత్రాలు/i,
    },
    {
      id: "kisan-problems",
      service: "kisan",
      label: { en: "Payment-related problems", hi: "भुगतान से जुड़ी समस्याएँ", te: "చెల్లింపు సమస్యలు" },
      pattern: /problem|issue|fail|delay|stuck|not received|kyc|समस्या|रुका|नहीं मिला|సమస్య|రాలేదు|ఆలస్యం/i,
    },
  ],
  ration: [
    {
      id: "ration-apply",
      service: "ration",
      label: { en: "Apply for a new ration card", hi: "नए राशन कार्ड के लिए आवेदन", te: "కొత్త రేషన్ కార్డు దరఖాస్తు" },
      pattern: /new ration|apply|new card|नया राशन|आवेदन|కొత్త రేషన్|దరఖాస్తు/i,
    },
    {
      id: "ration-status",
      service: "ration",
      label: { en: "Check application status", hi: "आवेदन स्थिति देखें", te: "దరఖాస్తు స్థితి చూడండి" },
      pattern: /status|track|check|स्थिति|स्टेटस|స్థితి/i,
    },
    {
      id: "ration-add-member",
      service: "ration",
      label: { en: "Add a family member", hi: "परिवार का सदस्य जोड़ें", te: "కుటుంబ సభ్యుడిని చేర్చండి" },
      pattern: /add|member|child|wife|baby|जोड़|सदस्य जोड़|చేర్చ|సభ్యుడిని చేర్చ/i,
    },
    {
      id: "ration-remove-member",
      service: "ration",
      label: { en: "Remove a family member", hi: "परिवार का सदस्य हटाएँ", te: "కుటుంబ సభ్యుడిని తొలగించండి" },
      pattern: /remove|delete|surrender|हटा|नाम हटा|తొలగించ|పేరు తొలగించ/i,
    },
    {
      id: "ration-correction",
      service: "ration",
      label: { en: "Correct ration card details", hi: "राशन कार्ड विवरण सुधारें", te: "రేషన్ కార్డు వివరాలు సవరించండి" },
      pattern: /correct|update|edit|change|spelling|address|सुधार|बदल|సవరించ|మార్పు|చిరునామా/i,
    },
    {
      id: "ration-documents",
      service: "ration",
      label: { en: "Check required documents", hi: "ज़रूरी दस्तावेज़ देखें", te: "అవసరమైన పత్రాలు చూడండి" },
      pattern: /document|paper|proof|दस्तावेज़|कागज़|పత్రాలు/i,
    },
    {
      id: "ration-rejection",
      service: "ration",
      label: { en: "Understand application rejection", hi: "आवेदन अस्वीकृति समझें", te: "దరఖాస్తు తిరస్కరణ కారణాలు" },
      pattern: /reject|denied|cancel|why|अस्वीकृत|रद्द|खारिज|తిరస్క|రద్దు/i,
    },
  ],
  documents: [
    {
      id: "doc-income",
      service: "documents",
      label: { en: "Income certificate", hi: "आय प्रमाण पत्र", te: "ఆదాయ ధృవీకరణ పత్రం" },
      pattern: /income|salary|earning|आय|ఆదాయ/i,
    },
    {
      id: "doc-caste",
      service: "documents",
      label: { en: "Caste certificate", hi: "जाति प्रमाण पत्र", te: "కుల ధృవీకరణ పత్రం" },
      pattern: /caste|community|sc|st|obc|bc|जाति|కుల/i,
    },
    {
      id: "doc-residence",
      service: "documents",
      label: { en: "Residence certificate", hi: "निवास प्रमाण पत्र", te: "నివాస ధృవీకరణ పత్రం" },
      pattern: /residence|domicile|nativity|address|निवास|मूल निवासी|నివాస/i,
    },
    {
      id: "doc-birth",
      service: "documents",
      label: { en: "Birth certificate", hi: "जन्म प्रमाण पत्र", te: "జనన ధృవీకరణ పత్రం" },
      pattern: /birth|born|baby|जन्म|జనన/i,
    },
    {
      id: "doc-death",
      service: "documents",
      label: { en: "Death certificate", hi: "मृत्यु प्रमाण पत्र", te: "మరణ ధృవీకరణ పత్రం" },
      pattern: /death|demise|passed away|मृत्यु|మరణ/i,
    },
    {
      id: "doc-other",
      service: "documents",
      label: { en: "Other government documents", hi: "अन्य सरकारी दस्तावेज़", te: "ఇతర ప్రభుత్వ పత్రాలు" },
      pattern: /other|ews|pan|voter|driving|passport|अन्य|दूसरे|ఇతర/i,
    },
  ],
};

export function findTopic(text: string, service?: ServiceId): ServiceOption | undefined {
  const pool = service ? serviceOptions[service] : Object.values(serviceOptions).flat();
  // Exact label match first
  const lower = text.trim().toLowerCase();
  for (const opt of pool) {
    if (
      opt.label.en.toLowerCase() === lower ||
      opt.label.hi.toLowerCase() === lower ||
      opt.label.te.toLowerCase() === lower
    ) {
      return opt;
    }
  }
  for (const opt of pool) {
    if (opt.pattern.test(text)) return opt;
  }
  return undefined;
}