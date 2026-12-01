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
  en: "Fictional demonstration data only. For real beneficiary verification, use pmkisan.gov.in.",
  hi: "यह केवल काल्पनिक प्रदर्शन डेटा है। वास्तविक लाभार्थी सत्यापन के लिए pmkisan.gov.in का उपयोग करें।",
  te: "ఇది కేవలం కల్పిత ప్రదర్శన డేటా మాత్రమే. నిజమైన లబ్ధిదారుని నిర్ధారణ కోసం pmkisan.gov.in చూడండి.",
};

export function buildKisanReply(
  topic: TopicId,
  state: StateInfo,
  lang: Language,
): StructuredReply {
  const st = state.name[lang];
  const center = state.serviceCenter[lang];
  const links = [
    { label: "PM-Kisan Official Portal (pmkisan.gov.in)", url: "https://pmkisan.gov.in" },
    { label: "PM-Kisan Know Your Status", url: "https://pmkisan.gov.in/BeneficiaryStatus_New.aspx" },
  ];

  if (topic === "kisan-status") {
    if (lang === "hi") {
      return {
        text: `${st} के किसान के लिए पीएम-किसान लाभार्थी स्थिति का नमूना नीचे दिया गया है।\n\nअपनी वास्तविक स्थिति देखने के लिए pmkisan.gov.in पर “Know Your Status” चुनें और पंजीकरण संख्या तथा OTP से सत्यापन करें। यहाँ कोई व्यक्तिगत नंबर न लिखें।`,
        demo: {
          title: `नमूना पीएम-किसान लाभार्थी रिकॉर्ड (${st})`,
          badge: demoBadge.hi,
          rows: [
            { label: "नमूना पंजीकरण संख्या", value: "DEMO-PMK-2026-7741" },
            { label: "ई-केवाईसी (e-KYC)", value: "पूर्ण (नमूना)" },
            { label: "भूमि सत्यापन (Land Seeding)", value: "हाँ — सत्यापित (नमूना)" },
            { label: "अंतिम नमूना किश्त", value: "₹2,000 — अक्टूबर 2026" },
          ],
          note: demoNote.hi,
        },
        links,
      };
    }
    if (lang === "te") {
      return {
        text: `${st} రైతు కోసం పీఎం-కిసాన్ లబ్ధిదారుని స్థితి నమూనా క్రింద ఉంది.\n\nనిజమైన స్థితిని తెలుసుకోవడానికి pmkisan.gov.in లో “Know Your Status” ఎంచుకుని రిజిస్ట్రేషన్ నంబర్ మరియు OTP తో ధృవీకరించండి. ఇక్కడ వ్యక్తిగత నంబర్లు ఇవ్వవద్దు.`,
        demo: {
          title: `నమూనా పీఎం-కిసాన్ లబ్ధిదారుని వివరాలు (${st})`,
          badge: demoBadge.te,
          rows: [
            { label: "నమూనా రిజిస్ట్రేషన్ నంబర్", value: "DEMO-PMK-2026-7741" },
            { label: "e-KYC స్థితి", value: "పూర్తయింది (నమూనా)" },
            { label: "భూమి నిర్ధారణ (Land Seeding)", value: "అవును — ధృవీకరించబడింది (నమూనా)" },
            { label: "చివరి నమూనా వాయిదా", value: "₹2,000 — అక్టోబర్ 2026" },
          ],
          note: demoNote.te,
        },
        links,
      };
    }
    return {
      text: `Below is a sample PM-Kisan beneficiary status for ${st}.\n\nFor official verification, open “Know Your Status” on pmkisan.gov.in using your registration number and OTP. Never share Aadhaar or bank numbers here.`,
      demo: {
        title: `Sample PM-Kisan Beneficiary Record (${st})`,
        badge: demoBadge.en,
        rows: [
          { label: "Sample Registration ID", value: "DEMO-PMK-2026-7741" },
          { label: "e-KYC Status", value: "Completed (Simulated)" },
          { label: "Land Seeding", value: "Yes — Verified (Simulated)" },
          { label: "Latest Sample Instalment", value: "₹2,000 — Oct 2026" },
        ],
        note: demoNote.en,
      },
      links,
    };
  }

  if (topic === "kisan-instalments") {
    if (lang === "hi") {
      return {
        text: `पीएम-किसान योजना के तहत पात्र किसान परिवारों को हर वर्ष ₹6,000 की सहायता तीन समान किश्तों (₹2,000 प्रति 4 माह) में सीधे बैंक खाते (DBT) में मिलती है:\n• किश्त 1: अप्रैल – जुलाई\n• किश्त 2: अगस्त – नवंबर\n• किश्त 3: दिसंबर – मार्च\n${st} में किश्त पाने के लिए e-KYC, भूमि सत्यापन और बैंक DBT तीनों का सक्रिय होना ज़रूरी है।`,
        demo: {
          title: `नमूना किश्त सारांश (${st})`,
          badge: demoBadge.hi,
          rows: [
            { label: "वार्षिक सहायता", value: "₹6,000 (3 × ₹2,000)" },
            { label: "नमूना पिछली किश्त", value: "₹2,000 — जमा (नमूना)" },
            { label: "अगली संभावित अवधि", value: "दिसंबर – मार्च चक्र" },
          ],
          note: demoNote.hi,
        },
        links,
      };
    }
    if (lang === "te") {
      return {
        text: `పీఎం-కిసాన్ పథకం కింద అర్హులైన రైతు కుటుంబాలకు ఏడాదికి ₹6,000 మూడు సమాన వాయిదాలలో (ప్రతి 4 నెలలకు ₹2,000) నేరుగా బ్యాంకు ఖాతాలో జమ అవుతుంది:\n• 1వ వాయిదా: ఏప్రిల్ – జూలై\n• 2వ వాయిదా: ఆగస్టు – నవంబర్\n• 3వ వాయిదా: డిసెంబర్ – మార్చి\n${st} లో వాయిదా రావడానికి e-KYC, భూమి నిర్ధారణ మరియు బ్యాంకు DBT తప్పనిసరి.`,
        demo: {
          title: `నమూనా వాయిదా వివరాలు (${st})`,
          badge: demoBadge.te,
          rows: [
            { label: "వార్షిక మొత్తం", value: "₹6,000 (3 × ₹2,000)" },
            { label: "నమూనా గత వాయిదా", value: "₹2,000 — జమ అయింది (నమూనా)" },
            { label: "తదుపరి అంచనా చక్రం", value: "డిసెంబర్ – మార్చి" },
          ],
          note: demoNote.te,
        },
        links,
      };
    }
    return {
      text: `Under PM-Kisan, eligible farmer families receive ₹6,000 per year in three equal instalments of ₹2,000 via Direct Benefit Transfer (DBT):\n• Instalment 1: April – July\n• Instalment 2: August – November\n• Instalment 3: December – March\nIn ${st}, e-KYC, land seeding, and an active DBT-linked bank account are all required for credit.`,
      demo: {
        title: `Sample Instalment Summary (${st})`,
        badge: demoBadge.en,
        rows: [
          { label: "Annual Benefit", value: "₹6,000 (3 × ₹2,000)" },
          { label: "Sample Previous Credit", value: "₹2,000 — Credited (Simulated)" },
          { label: "Next Scheduled Window", value: "December – March cycle" },
        ],
        note: demoNote.en,
      },
      links,
    };
  }

  if (topic === "kisan-register") {
    if (lang === "hi") {
      return {
        text: `${st} में नया पीएम-किसान पंजीकरण कैसे करें:\n1. pmkisan.gov.in पर “New Farmer Registration” चुनें या ${center} जाएँ।\n2. ग्रामीण या शहरी किसान विकल्प चुनें और मोबाइल OTP सत्यापित करें।\n3. अपनी खेती योग्य भूमि के रिकॉर्ड (खसरा/खतौनी या पट्टादार पासबुक) का विवरण दर्ज करें।\n4. राज्य कृषि / राजस्व विभाग द्वारा सत्यापन के बाद नाम लाभार्थी सूची में जुड़ता है।`,
        links,
      };
    }
    if (lang === "te") {
      return {
        text: `${st} లో కొత్త పీఎం-కిసాన్ నమోదు విధానం:\n1. pmkisan.gov.in లో “New Farmer Registration” ఎంచుకోండి లేదా ${center} కు వెళ్లండి.\n2. గ్రామీణ లేదా పట్టణ రైతు విభాగాన్ని ఎంచుకుని మొబైల్ OTP ధృవీకరించండి.\n3. మీ వ్యవసాయ భూమి రికార్డుల (పట్టాదార్ పాస్‌బుక్ / ఖస్రా) వివరాలు నమోదు చేయండి.\n4. ${st} వ్యవసాయ / రెవెన్యూ అధికారుల ధృవీకరణ తర్వాత లబ్ధిదారుల జాబితాలో చేరుతుంది.`,
        links,
      };
    }
    return {
      text: `How to complete new farmer registration for PM-Kisan in ${st}:\n1. Open “New Farmer Registration” on pmkisan.gov.in or visit ${center}.\n2. Select Rural or Urban farmer and verify via mobile OTP.\n3. Submit cultivable land ownership records for ${st} revenue verification.\n4. Once verified by the state nodal officer, complete e-KYC to start receiving instalments.`,
      links,
    };
  }

  if (topic === "kisan-eligibility") {
    if (lang === "hi") {
      return {
        text: `पीएम-किसान पात्रता शर्तें (${st}):\n• पात्र: जिन किसान परिवारों (पति, पत्नी और नाबालिग बच्चे) के नाम पर खेती योग्य भूमि दर्ज है।\n• अपात्र: आयकर दाता, वर्तमान/पूर्व संवैधानिक पद धारक, नियमित सरकारी कर्मचारी (ग्रुप D को छोड़कर), और ₹10,000+ मासिक पेंशन पाने वाले सेवानिवृत्त कर्मी।`,
        links,
      };
    }
    if (lang === "te") {
      return {
        text: `పీఎం-కిసాన్ అర్హత నియమాలు (${st}):\n• అర్హులు: సాగు భూమి యాజమాన్యం కలిగి ఉన్న రైతు కుటుంబాలు (భర్త, భార్య, మైనర్ పిల్లలు).\n• అనర్హులు: ఆదాయపు పన్ను చెల్లించేవారు, ప్రభుత్వ ఉద్యోగులు (గ్రూప్ D మినహా), రాజ్యాంగ పదవులలో ఉన్నవారు, మరియు నెలకు ₹10,000 పైగా పెన్షన్ పొందే రిటైర్డ్ ఉద్యోగులు.`,
        links,
      };
    }
    return {
      text: `PM-Kisan eligibility rules (${st}):\n• Eligible: Landholding farmer families (husband, wife, and minor children) with cultivable land recorded in state land records.\n• Not eligible: Income-tax payers, institutional landholders, serving/retired government officers (excluding Group D), and pensioners drawing ₹10,000+ per month.`,
      links,
    };
  }

  if (topic === "kisan-documents") {
    if (lang === "hi") {
      return {
        text: `${st} में पीएम-किसान पंजीकरण व सत्यापन के लिए ज़रूरी दस्तावेज़:\n• खेती योग्य भूमि का प्रमाण (पट्टादार पासबुक / खतौनी / 7/12 या राज्य भूमि रिकॉर्ड)\n• पहचान और मोबाइल नंबर (e-KYC के लिए)\n• DBT-लिंक्ड बैंक खाता पासबुक\n• निवास / नागरिकता प्रमाण\nकृपया यहाँ अपने दस्तावेज़ या खाता संख्या साझा न करें।`,
        links,
      };
    }
    if (lang === "te") {
      return {
        text: `${st} లో పీఎం-కిసాన్ నమోదు & ధృవీకరణకు అవసరమైన పత్రాలు:\n• సాగు భూమి యాజమాన్య పత్రం (పట్టాదార్ పాస్‌బుక్ / భూమి రికార్డు)\n• గుర్తింపు రుజువు మరియు e-KYC కోసం మొబైల్ నంబర్\n• DBT లింక్ ఉన్న బ్యాంకు ఖాతా పాస్‌బుక్\nదయచేసి ఇక్కడ వ్యక్తిగత నంబర్లు లేదా పత్రాలు పంచుకోవద్దు.`,
        links,
      };
    }
    return {
      text: `Documents needed for PM-Kisan registration & verification in ${st}:\n• Proof of cultivable land ownership (Pattadar Passbook / Khatauni / state land record)\n• Identity proof and active mobile number for e-KYC\n• Bank account passbook with DBT / NPCI seeding enabled\nNever enter Aadhaar or bank details into this chat.`,
      links,
    };
  }

  // kisan-problems
  if (lang === "hi") {
    return {
      text: `${st} में पीएम-किसान भुगतान न आने के प्रमुख कारण और उपाय:\n1. e-KYC अधूरा होना — pmkisan.gov.in पर OTP से या ${center} पर बायोमेट्रिक e-KYC पूरा करें।\n2. “Land Seeding: No” दिखना — अपने ब्लॉक कृषि अधिकारी या तहसील / राजस्व कार्यालय में भूमि रिकॉर्ड अपडेट कराएँ।\n3. बैंक खाता DBT से लिंक न होना — बैंक शाखा में NPCI / DBT मैपिंग सक्रिय कराएँ।\n4. सहायता के लिए PM-Kisan हेल्पलाइन 155261 या 011-24300606 पर कॉल करें।`,
      links,
    };
  }
  if (lang === "te") {
    return {
      text: `${st} లో పీఎం-కిసాన్ చెల్లింపు సమస్యలకు ప్రధాన కారణాలు & పరిష్కారాలు:\n1. e-KYC పూర్తి కాకపోవడం — pmkisan.gov.in లో OTP ద్వారా లేదా ${center} వద్ద బయోమెట్రిక్ e-KYC పూర్తి చేయండి.\n2. “Land Seeding: No” అని చూపడం — మీ మండల వ్యవసాయ అధికారి (MAO) లేదా రెవెన్యూ కార్యాలయంలో భూమి వివరాలు అప్‌డేట్ చేయించండి.\n3. బ్యాంకు ఖాతా DBT లింక్ కాకపోవడం — మీ బ్యాంకులో NPCI / DBT మ్యాపింగ్ యాక్టివేట్ చేయించుకోండి.\n4. సహాయం కోసం PM-Kisan హెల్ప్‌లైన్ 155261 లేదా 011-24300606 కు కాల్ చేయండి.`,
      links,
    };
  }
  return {
    text: `How to resolve PM-Kisan payment issues in ${st}:\n1. e-KYC pending — complete OTP e-KYC on pmkisan.gov.in or biometric e-KYC at ${center}.\n2. “Land Seeding: No” — submit your land record copy to your local Agriculture / Revenue officer.\n3. Bank DBT inactive — ask your bank branch to enable NPCI / DBT seeding.\n4. Official helpline: call 155261 or 011-24300606 for official grievance support.`,
    links,
  };
}