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
  en: "This is fictional demonstration data only. JanSathi does not access live government pension databases.",
  hi: "यह केवल काल्पनिक प्रदर्शन डेटा है। जनसाथी किसी भी सरकारी पेंशन डेटाबेस से नहीं जुड़ा है।",
  te: "ఇది కేవలం కల్పిత ప్రదర్శన డేటా మాత్రమే. జనసాథి ప్రభుత్వ పెన్షన్ డేటాబేస్‌ను యాక్సెస్ చేయదు.",
};

export function buildPensionReply(
  topic: TopicId,
  state: StateInfo,
  lang: Language,
): StructuredReply {
  const st = state.name[lang];
  const scheme = state.pensionScheme[lang];
  const center = state.serviceCenter[lang];
  const links = [
    { label: "NSAP Official Portal (nsap.nic.in)", url: "https://nsap.nic.in" },
    { label: `${state.portalName}`, url: state.portalUrl },
  ];

  if (topic === "pension-status") {
    if (lang === "hi") {
      return {
        text: `${st} में ${scheme} के लिए आवेदन की स्थिति देखने का नमूना नीचे दिया गया है।\n\nवास्तविक स्थिति जाँचने के लिए NSAP पोर्टल या ${center} पर अपना आवेदन संदर्भ नंबर दिखाएँ। यहाँ आधार या बैंक विवरण न लिखें।`,
        demo: {
          title: `नमूना पेंशन आवेदन स्थिति (${st})`,
          badge: demoBadge.hi,
          rows: [
            { label: "नमूना संदर्भ संख्या", value: "DEMO-PEN-2026-4812" },
            { label: "योजना", value: scheme },
            { label: "स्थिति", value: "सत्यापित एवं स्वीकृत (नमूना)" },
            { label: "अंतिम अपडेट", value: "18 नवंबर 2026" },
          ],
          note: demoNote.hi,
        },
        links,
      };
    }
    if (lang === "te") {
      return {
        text: `${st} లోని ${scheme} దరఖాస్తు స్థితి కోసం నమూనా ఉదాహరణ క్రింద ఉంది.\n\nనిజమైన స్థితిని తనిఖీ చేయడానికి NSAP పోర్టల్ లేదా ${center} వద్ద మీ దరఖాస్తు సంఖ్యతో చూడండి. ఇక్కడ ఆధార్ లేదా బ్యాంక్ వివరాలు ఇవ్వవద్దు.`,
        demo: {
          title: `నమూనా పెన్షన్ దరఖాస్తు స్థితి (${st})`,
          badge: demoBadge.te,
          rows: [
            { label: "నమూనా రెఫరెన్స్ నంబర్", value: "DEMO-PEN-2026-4812" },
            { label: "పథకం", value: scheme },
            { label: "స్థితి", value: "ధృవీకరించబడింది మరియు ఆమోదించబడింది (నమూనా)" },
            { label: "చివరి నవీకరణ", value: "18 నవంబర్ 2026" },
          ],
          note: demoNote.te,
        },
        links,
      };
    }
    return {
      text: `Here is a sample application status for ${scheme} in ${st}.\n\nTo check your real application, visit the official NSAP portal or ${center} with your acknowledgement slip. Never enter Aadhaar or bank details here.`,
      demo: {
        title: `Sample Pension Application (${st})`,
        badge: demoBadge.en,
        rows: [
          { label: "Sample Reference ID", value: "DEMO-PEN-2026-4812" },
          { label: "Scheme", value: scheme },
          { label: "Status", value: "Verified & Approved (Simulated)" },
          { label: "Last Updated", value: "18 Nov 2026" },
        ],
        note: demoNote.en,
      },
      links,
    };
  }

  if (topic === "pension-payment") {
    if (lang === "hi") {
      return {
        text: `${st} में ${scheme} के तहत पेंशन भुगतान सीधे बैंक या डाकघर खाते (DBT) में आता है। नीचे भुगतान रिकॉर्ड का काल्पनिक उदाहरण है।\n\nअपने वास्तविक भुगतान के लिए बैंक पासबुक अपडेट कराएँ या आधिकारिक पोर्टल पर स्थिति देखें।`,
        demo: {
          title: `नमूना पेंशन भुगतान विवरण (${st})`,
          badge: demoBadge.hi,
          rows: [
            { label: "लाभार्थी आईडी (नमूना)", value: "DEMO-BEN-9021" },
            { label: "नमूना मासिक राशि", value: "₹2,000 (उदाहरण)" },
            { label: "अंतिम भुगतान तिथि", value: "05 नवंबर 2026" },
            { label: "भुगतान माध्यम", value: "बैंक खाता DBT (नमूना)" },
          ],
          note: demoNote.hi,
        },
        links,
      };
    }
    if (lang === "te") {
      return {
        text: `${st} లో ${scheme} పెన్షన్ చెల్లింపులు నేరుగా బ్యాంకు లేదా పోస్టాఫీసు ఖాతాలో (DBT) జమ అవుతాయి. క్రింద కల్పిత చెల్లింపు ఉదాహరణ ఉంది.\n\nనిజమైన చెల్లింపు కోసం మీ బ్యాంకు పాస్‌బుక్ తనిఖీ చేయండి లేదా అధికారిక పోర్టల్ చూడండి.`,
        demo: {
          title: `నమూనా పెన్షన్ చెల్లింపు వివరాలు (${st})`,
          badge: demoBadge.te,
          rows: [
            { label: "లబ్ధిదారు ID (నమూనా)", value: "DEMO-BEN-9021" },
            { label: "నమూనా నెలవారీ మొత్తం", value: "₹2,000 (ఉదాహరణ)" },
            { label: "చివరి చెల్లింపు తేదీ", value: "05 నవంబర్ 2026" },
            { label: "చెల్లింపు విధానం", value: "బ్యాంక్ ఖాతా DBT (నమూనా)" },
          ],
          note: demoNote.te,
        },
        links,
      };
    }
    return {
      text: `Pension payments under ${scheme} in ${st} are sent directly to the beneficiary’s bank or post office account (DBT). Below is a simulated payment summary.\n\nFor real payment history, update your bank passbook or check the official state/NSAP portal.`,
      demo: {
        title: `Sample Pension Payment Record (${st})`,
        badge: demoBadge.en,
        rows: [
          { label: "Sample Beneficiary ID", value: "DEMO-BEN-9021" },
          { label: "Sample Monthly Amount", value: "₹2,000 (Example)" },
          { label: "Last Credit Date", value: "05 Nov 2026" },
          { label: "Payment Mode", value: "Direct Bank Transfer (Simulated)" },
        ],
        note: demoNote.en,
      },
      links,
    };
  }

  if (topic === "pension-apply") {
    if (lang === "hi") {
      return {
        text: `${st} में ${scheme} के लिए आवेदन करने के कदम:\n1. ${center} या ग्राम पंचायत / नगर पालिका कार्यालय जाएँ।\n2. अपनी श्रेणी चुनें — वृद्धावस्था, विधवा या दिव्यांग पेंशन।\n3. पहचान, आयु, निवास और आय प्रमाण के साथ फॉर्म जमा करें।\n4. आवेदन के बाद रसीद (संदर्भ संख्या) सुरक्षित रखें ताकि आप स्थिति ट्रैक कर सकें।`,
        links,
      };
    }
    if (lang === "te") {
      return {
        text: `${st} లో ${scheme} కోసం దరఖాస్తు చేసే విధానం:\n1. ${center} లేదా గ్రామ పంచాయతీ / మున్సిపల్ కార్యాలయాన్ని సందర్శించండి.\n2. వృద్ధాప్య, వితంతు లేదా దివ్యాంగ పెన్షన్ వర్గాన్ని ఎంచుకోండి.\n3. గుర్తింపు, వయసు, నివాస మరియు ఆదాయ పత్రాలతో ఫారం సమర్పించండి.\n4. భవిష్యత్తులో స్థితి చూడటానికి రసీదు నంబర్‌ను భద్రపరచుకోండి.`,
        links,
      };
    }
    return {
      text: `How to apply for ${scheme} in ${st}:\n1. Visit ${center}, or your local Gram Panchayat / Municipal office.\n2. Choose the pension category (Old Age, Widow, or Disability).\n3. Submit the application form with age, residence, and income proof.\n4. Keep your acknowledgement receipt to track real application status later.`,
      links,
    };
  }

  if (topic === "pension-eligibility") {
    if (lang === "hi") {
      return {
        text: `${st} में ${scheme} के लिए सामान्य पात्रता:\n• वृद्धावस्था पेंशन: आमतौर पर 60 वर्ष या उससे अधिक आयु (कुछ राज्य श्रेणियों में कम आयु भी मान्य)।\n• विधवा या दिव्यांग पेंशन: संबंधित प्रमाण पत्र आवश्यक।\n• परिवार की वार्षिक आय राज्य की निर्धारित सीमा के भीतर होनी चाहिए और सरकारी नियमित पेंशन न मिलती हो।\nसटीक नियम ${st} के आधिकारिक पोर्टल या पंचायत कार्यालय से पुष्टि करें।`,
        links,
      };
    }
    if (lang === "te") {
      return {
        text: `${st} లో ${scheme} కోసం సాధారణ అర్హత:\n• వృద్ధాప్య పెన్షన్: సాధారణంగా 60 ఏళ్లు లేదా ఆపైబడిన వారు (కొన్ని రాష్ట్ర పథకాలలో తక్కువ వయసు కూడా వర్తిస్తుంది).\n• వితంతు లేదా దివ్యాంగ పెన్షన్: సంబంధిత అధికారిక ధృవీకరణ పత్రం అవసరం.\n• కుటుంబ ఆదాయం రాష్ట్ర పరిమితిలో ఉండాలి మరియు ఇతర ప్రభుత్వ పెన్షన్ పొందకూడదు.\nఖచ్చితమైన నియమాలను ${st} అధికారిక పోర్టల్‌లో నిర్ధారించుకోండి.`,
        links,
      };
    }
    return {
      text: `General eligibility for ${scheme} in ${st}:\n• Old Age Pension: Typically 60+ years (some state categories allow lower age limits).\n• Widow or Disability Pension: Valid death certificate of spouse or official disability certificate.\n• Household income must be within ${st}’s BPL / scheme limit, and applicant should not receive another government pension.\nConfirm exact thresholds on the official portal.`,
      links,
    };
  }

  if (topic === "pension-documents") {
    if (lang === "hi") {
      return {
        text: `${st} में पेंशन आवेदन के लिए आमतौर पर ज़रूरी दस्तावेज़:\n• आयु प्रमाण पत्र या पहचान पत्र\n• ${st} का निवास प्रमाण पत्र\n• आय प्रमाण पत्र या बीपीएल / राशन कार्ड\n• बैंक या डाकघर पासबुक की प्रति (जिसमें DBT चालू हो)\n• पासपोर्ट आकार के फोटो और श्रेणी अनुसार मृत्यु/दिव्यांग प्रमाण पत्र\nकृपया यहाँ कोई व्यक्तिगत दस्तावेज़ या नंबर साझा न करें।`,
        links,
      };
    }
    if (lang === "te") {
      return {
        text: `${st} లో పెన్షన్ దరఖాస్తుకు సాధారణంగా అవసరమైన పత్రాలు:\n• వయసు మరియు గుర్తింపు రుజువు\n• ${st} నివాస ధృవీకరణ పత్రం\n• ఆదాయ ధృవీకరణ పత్రం లేదా రేషన్ కార్డు\n• DBT ఆన్ ఉన్న బ్యాంకు లేదా పోస్టాఫీసు పాస్‌బుక్ కాపీ\n• పాస్‌పోర్ట్ సైజ్ ఫోటోలు మరియు అవసరమైతే మరణ / దివ్యాంగ ధృవీకరణ పత్రం\nదయచేసి ఇక్కడ వ్యక్తిగత పత్రాలు లేదా నంబర్లు ఇవ్వవద్దు.`,
        links,
      };
    }
    return {
      text: `Documents commonly needed for ${scheme} in ${st}:\n• Proof of identity and age\n• Proof of residence in ${st}\n• Income certificate or BPL / ration card copy\n• Bank or post office passbook copy with DBT enabled\n• Passport-size photos, plus spouse death certificate or disability certificate where applicable\nDo not share or upload personal document numbers here.`,
      links,
    };
  }

  // pension-delay
  if (lang === "hi") {
    return {
      text: `${st} में पेंशन भुगतान में देरी के सामान्य कारण और समाधान:\n1. वार्षिक जीवन प्रमाण (Life Certificate / e-KYC) लंबित होना — नज़दीकी बैंक या ${center} पर अपडेट कराएँ।\n2. बैंक खाते में DBT / NPCI मैपिंग बंद होना — अपनी बैंक शाखा से DBT सक्रिय कराएँ।\n3. नाम या जन्मतिथि में अंतर — पंचायत या ब्लॉक कल्याण अधिकारी से रिकॉर्ड सुधरवाएँ।\n4. राज्य के बजट या मासिक वितरण चक्र में देरी — आधिकारिक पोर्टल पर नोटिस देखें।`,
      links,
    };
  }
  if (lang === "te") {
    return {
      text: `${st} లో పెన్షన్ చెల్లింపు ఆలస్యం కావడానికి సాధారణ కారణాలు & పరిష్కారాలు:\n1. వార్షిక జీవిత ధృవీకరణ (Life Certificate / e-KYC) పెండింగ్ — మీ బ్యాంకు లేదా ${center} లో పూర్తి చేయండి.\n2. బ్యాంకు ఖాతాకు DBT / NPCI లింక్ లేకపోవడం — మీ బ్యాంకు శాఖలో DBT ఆన్ చేయించుకోండి.\n3. పేరు లేదా వయసు వివరాలలో తేడాలు — పంచాయతీ లేదా మండల కార్యాలయంలో సవరించండి.\n4. నెలవారీ విడుదల చక్రంలో ఆలస్యం — అధికారిక పోర్టల్‌లో అప్‌డేట్ చూడండి.`,
      links,
    };
  }
  return {
    text: `Common reasons for delayed pension payments in ${st} and how to fix them:\n1. Pending annual Life Certificate / e-KYC — complete verification at your bank or ${center}.\n2. Bank account DBT / NPCI seeding inactive — ask your bank branch to enable DBT.\n3. Mismatch in name or age records — request correction at your Panchayat / Block welfare office.\n4. Monthly release cycle delay — verify status on the official state or NSAP portal.`,
    links,
  };
}