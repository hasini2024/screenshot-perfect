import type { Language } from "@/lib/jansathi";
import type { StateInfo } from "./states";
import type { StructuredReply } from "./types";
import type { TopicId } from "./workflows";

const demoBadge: Record<Language, string> = {
  en: "DEMONSTRATION DATA — SIMULATED",
  hi: "प्रदर्शन डेटा — काल्पनिक उदाहरण",
  te: "ప్రదర్శన డేటా — కల్పిత ఉదాహరణ",
};

const demoNote: Record<Language, string> = {
  en: "Fictional demonstration progress only. Apply and track real certificates on your official state portal.",
  hi: "यह केवल काल्पनिक प्रदर्शन प्रगति है। असली प्रमाण पत्र के लिए अपने राज्य के आधिकारिक पोर्टल का उपयोग करें।",
  te: "ఇది కేవలం కల్పిత ప్రదర్శన పురోగతి మాత్రమే. నిజమైన ధృవీకరణ పత్రాల కోసం అధికారిక రాష్ట్ర పోర్టల్ చూడండి.",
};

type DocSpec = {
  title: Record<Language, string>;
  sampleId: string;
  eligibility: Record<Language, string>;
  docs: Record<Language, string>;
  whereExtra?: { label: string; url: string };
};

const specs: Record<
  "doc-income" | "doc-caste" | "doc-residence" | "doc-birth" | "doc-death" | "doc-other",
  DocSpec
> = {
  "doc-income": {
    title: { en: "Income Certificate", hi: "आय प्रमाण पत्र", te: "ఆదాయ ధృవీకరణ పత్రం" },
    sampleId: "DEMO-INC-2026-5120",
    eligibility: {
      en: "Any resident who needs official proof of annual family income for scholarships, pensions, ration cards, or welfare schemes.",
      hi: "कोई भी निवासी जिसे छात्रवृत्ति, पेंशन, राशन कार्ड या सरकारी योजना के लिए वार्षिक पारिवारिक आय का प्रमाण चाहिए।",
      te: "స్కాలర్‌షిప్‌లు, పెన్షన్లు, రేషన్ కార్డులు లేదా సంక్షేమ పథకాల కోసం వార్షిక కుటుంబ ఆదాయ రుజువు అవసరమైన నివాసులు.",
    },
    docs: {
      en: "Identity proof, address proof, ration card (if available), salary slip or self-declaration of annual income, and passport photo.",
      hi: "पहचान पत्र, पता प्रमाण, राशन कार्ड (यदि हो), वेतन पर्ची या वार्षिक आय स्व-घोषणा और पासपोर्ट फोटो।",
      te: "గుర్తింపు రుజువు, చిరునామా రుజువు, రేషన్ కార్డు (ఉంటే), జీతం స్లిప్ లేదా ఆదాయ స్వీయ-ధృవీకరణ, పాస్‌పోర్ట్ ఫోటో.",
    },
  },
  "doc-caste": {
    title: { en: "Caste / Community Certificate", hi: "जाति प्रमाण पत्र", te: "కుల ధృవీకరణ పత్రం" },
    sampleId: "DEMO-CST-2026-6318",
    eligibility: {
      en: "Citizens belonging to SC, ST, OBC / BC or notified state communities applying for education, jobs, or welfare benefits.",
      hi: "SC, ST, OBC / BC या अधिसूचित वर्ग के नागरिक जिन्हें शिक्षा, नौकरी या कल्याणकारी योजनाओं के लिए प्रमाण चाहिए।",
      te: "విద్య, ఉద్యోగాలు లేదా సంక్షేమ పథకాల కోసం SC, ST, OBC / BC వర్గాలకు చెందిన పౌరులు.",
    },
    docs: {
      en: "Identity proof, address proof, school transfer certificate or parent’s caste certificate, and self-declaration / community verification form.",
      hi: "पहचान पत्र, पता प्रमाण, स्कूल टीसी या माता-पिता का जाति प्रमाण पत्र, और स्व-घोषणा फॉर्म।",
      te: "గుర్తింపు రుజువు, చిరునామా రుజువు, స్కూల్ TC లేదా తల్లిదండ్రుల కుల ధృవీకరణ పత్రం, స్వీయ-ధృవీకరణ ఫారం.",
    },
  },
  "doc-residence": {
    title: { en: "Residence / Domicile Certificate", hi: "निवास प्रमाण पत्र", te: "నివాస ధృవీకరణ పత్రం" },
    sampleId: "DEMO-RES-2026-2845",
    eligibility: {
      en: "Residents who have lived in the state for the minimum period set by state rules and need domicile proof for admissions or schemes.",
      hi: "वे निवासी जो राज्य के नियमों के अनुसार निर्धारित अवधि से वहाँ रह रहे हैं और प्रवेश या योजनाओं के लिए निवास प्रमाण चाहते हैं।",
      te: "రాష్ట్ర నియమాల ప్రకారం నిర్ణీత కాలం నివసించి, ప్రవేశాలు లేదా పథకాల కోసం నివాస రుజువు కావాల్సిన పౌరులు.",
    },
    docs: {
      en: "Identity proof, utility bills or house tax / rental proof showing length of stay, school study certificate (if applicable), and passport photo.",
      hi: "पहचान पत्र, बिजली/पानी बिल या गृह कर/किरायानामा, स्कूल अध्ययन प्रमाण पत्र (यदि लागू हो) और पासपोर्ट फोटो।",
      te: "గుర్తింపు రుజువు, కరెంటు/ఇంటి పన్ను బిల్లులు లేదా అద్దె ఒప్పందం, స్టడీ సర్టిఫికెట్ (వర్తిస్తే), పాస్‌పోర్ట్ ఫోటో.",
    },
  },
  "doc-birth": {
    title: { en: "Birth Certificate", hi: "जन्म प्रमाण पत्र", te: "జనన ధృవీకరణ పత్రం" },
    sampleId: "DEMO-BTH-2026-1904",
    eligibility: {
      en: "Parents or guardians registering a child’s birth (within 21 days is free under CRS; delayed registrations follow local magistrate rules).",
      hi: "माता-पिता या अभिभावक बच्चे के जन्म का पंजीकरण कर सकते हैं (21 दिनों के भीतर निःशुल्क; देरी होने पर स्थानीय अधिकारी की अनुमति लगती है)।",
      te: "తల్లిదండ్రులు లేదా సంరక్షకులు శిశువు జననాన్ని నమోదు చేయవచ్చు (21 రోజులలోపు ఉచితం; ఆలస్యమైతే స్థానిక అధికారి అనుమతి అవసరం).",
    },
    docs: {
      en: "Hospital discharge / birth summary, parents’ identity proofs, marriage certificate (if available), and address proof.",
      hi: "अस्पताल की जन्म पर्ची / डिस्चार्ज स्लिप, माता-पिता के पहचान पत्र, विवाह प्रमाण (यदि हो) और पता प्रमाण।",
      te: "ఆసుపత్రి జనన నివేదిక / డిశ్చార్జ్ స్లిప్, తల్లిదండ్రుల గుర్తింపు పత్రాలు మరియు చిరునామా రుజువు.",
    },
    whereExtra: { label: "CRS Birth & Death Portal (dc.crsorgi.gov.in)", url: "https://dc.crsorgi.gov.in" },
  },
  "doc-death": {
    title: { en: "Death Certificate", hi: "मृत्यु प्रमाण पत्र", te: "మరణ ధృవీకరణ పత్రం" },
    sampleId: "DEMO-DTH-2026-4410",
    eligibility: {
      en: "Close family members or legal heirs registering a demise for pension transfer, insurance, or property succession.",
      hi: "परिवार के सदस्य या कानूनी उत्तराधिकारी पेंशन, बीमा या उत्तराधिकार के लिए मृत्यु प्रमाण पत्र प्राप्त कर सकते हैं।",
      te: "పెన్షన్ బదిలీ, బీమా లేదా వారసత్వ అవసరాల కోసం కుటుంబ సభ్యులు మరణ ధృవీకరణ పత్రాన్ని పొందవచ్చు.",
    },
    docs: {
      en: "Hospital medical certificate of cause of death (or local Gram Panchayat / cremation receipt), deceased person’s ID proof, and applicant’s ID proof.",
      hi: "अस्पताल का मृत्यु प्रमाण पत्र (या श्मशान/पंचायत रसीद), मृतक का पहचान पत्र और आवेदक का पहचान पत्र।",
      te: "ఆసుపత్రి మరణ నివేదిక (లేదా పంచాయతీ / శ్మశాన వాటిక రసీదు), మరణించిన వ్యక్తి మరియు దరఖాస్తుదారు గుర్తింపు పత్రాలు.",
    },
    whereExtra: { label: "CRS Birth & Death Portal (dc.crsorgi.gov.in)", url: "https://dc.crsorgi.gov.in" },
  },
  "doc-other": {
    title: { en: "Other Common Government Documents", hi: "अन्य सामान्य सरकारी दस्तावेज़", te: "ఇతర సాధారణ ప్రభుత్వ పత్రాలు" },
    sampleId: "DEMO-DOC-2026-8823",
    eligibility: {
      en: "Residents needing EWS certificate, Senior Citizen card, Voter ID, PAN card, or Marriage registration.",
      hi: "वे निवासी जिन्हें EWS प्रमाण पत्र, वरिष्ठ नागरिक कार्ड, मतदाता पहचान पत्र, पैन कार्ड या विवाह पंजीकरण चाहिए।",
      te: "EWS సర్టిఫికెట్, సీనియర్ సిటిజన్ కార్డు, ఓటర్ ID, పాన్ కార్డు లేదా వివాహ నమోదు అవసరమైన పౌరులు.",
    },
    docs: {
      en: "Standard proof of identity, proof of current address, date of birth proof, passport photos, and service-specific supporting papers.",
      hi: "पहचान पत्र, वर्तमान पता प्रमाण, जन्म तिथि प्रमाण, पासपोर्ट फोटो और संबंधित सेवा के सहायक दस्तावेज़।",
      te: "గుర్తింపు రుజువు, ప్రస్తుత చిరునామా రుజువు, పుట్టిన తేదీ రుజువు, పాస్‌పోర్ట్ ఫోటోలు మరియు సంబంధిత పత్రాలు.",
    },
    whereExtra: { label: "DigiLocker Official Portal (digilocker.gov.in)", url: "https://www.digilocker.gov.in" },
  },
};

export function buildDocumentReply(
  topic: TopicId,
  state: StateInfo,
  lang: Language,
): StructuredReply {
  const key = (topic in specs ? topic : "doc-other") as keyof typeof specs;
  const spec = specs[key];
  const st = state.name[lang];
  const center = state.serviceCenter[lang];
  const title = spec.title[lang];
  const links = [
    { label: state.portalName, url: state.portalUrl },
    ...(spec.whereExtra ? [spec.whereExtra] : []),
    { label: "DigiLocker (digilocker.gov.in)", url: "https://www.digilocker.gov.in" },
  ];

  if (lang === "hi") {
    return {
      text: `${st} में ${title} के लिए मार्गदर्शन:\n• पात्रता: ${spec.eligibility.hi}\n• ज़रूरी दस्तावेज़: ${spec.docs.hi}\n• आवेदन कहाँ और कैसे करें: ${center} पर जाएँ, आवेदन फॉर्म भरकर रसीद संख्या लें। राजस्व / स्थानीय अधिकारी सत्यापन के बाद प्रमाण पत्र ऑनलाइन डाउनलोड या केंद्र से प्राप्त किया जा सकता है।`,
      demo: {
        title: `नमूना ${title} प्रगति (${st})`,
        badge: demoBadge.hi,
        rows: [
          { label: "नमूना आवेदन संख्या", value: spec.sampleId },
          { label: "प्रमाण पत्र", value: title },
          { label: "वर्तमान स्थिति", value: "राजस्व अधिकारी सत्यापन में (नमूना)" },
          { label: "अनुमानित समय", value: "7–15 कार्य दिवस (सामान्य)" },
        ],
        note: demoNote.hi,
      },
      links,
    };
  }

  if (lang === "te") {
    return {
      text: `${st} లో ${title} కోసం మార్గదర్శకత్వం:\n• అర్హత: ${spec.eligibility.te}\n• అవసరమైన పత్రాలు: ${spec.docs.te}\n• ఎక్కడ మరియు ఎలా దరఖాస్తు చేయాలి: ${center} కు వెళ్లి ఫారం సమర్పించి రసీదు నంబర్ తీసుకోండి. అధికారుల పరిశీలన తర్వాత ధృవీకరణ పత్రాన్ని ఆన్‌లైన్‌లో లేదా కేంద్రంలో పొందవచ్చు.`,
      demo: {
        title: `నమూనా ${title} పురోగతి (${st})`,
        badge: demoBadge.te,
        rows: [
          { label: "నమూనా దరఖాస్తు నంబర్", value: spec.sampleId },
          { label: "ధృవీకరణ పత్రం", value: title },
          { label: "ప్రస్తుత స్థితి", value: "రెవెన్యూ అధికారి పరిశీలనలో (నమూనా)" },
          { label: "అంచనా సమయం", value: "7–15 పని రోజులు (సాధారణం)" },
        ],
        note: demoNote.te,
      },
      links,
    };
  }

  return {
    text: `Guidance for ${title} in ${st}:\n• Eligibility: ${spec.eligibility.en}\n• Required documents: ${spec.docs.en}\n• Where & how to apply: Visit ${center}, submit the form with supporting papers, and keep your receipt number. After local / revenue verification, download the signed certificate or collect it from the centre.`,
    demo: {
      title: `Sample ${title} Progress (${st})`,
      badge: demoBadge.en,
      rows: [
        { label: "Sample Application ID", value: spec.sampleId },
        { label: "Certificate", value: title },
        { label: "Current Status", value: "Revenue Officer Verification (Simulated)" },
        { label: "Typical Timeline", value: "7–15 working days (General)" },
      ],
      note: demoNote.en,
    },
    links,
  };
}