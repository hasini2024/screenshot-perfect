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
  en: "Fictional demonstration data only. Check real ration card status on your official state PDS / NFSA portal.",
  hi: "यह केवल काल्पनिक प्रदर्शन डेटा है। वास्तविक राशन कार्ड स्थिति के लिए आधिकारिक राज्य PDS / NFSA पोर्टल देखें।",
  te: "ఇది కేవలం కల్పిత ప్రదర్శన డేటా మాత్రమే. నిజమైన రేషన్ కార్డు స్థితి కోసం అధికారిక రాష్ట్ర PDS / NFSA పోర్టల్ చూడండి.",
};

export function buildRationReply(
  topic: TopicId,
  state: StateInfo,
  lang: Language,
): StructuredReply {
  const st = state.name[lang];
  const center = state.serviceCenter[lang];
  const isTS = state.id === "telangana";
  const links = isTS
    ? [
        { label: "Telangana EPDS (epds.telangana.gov.in)", url: "https://epds.telangana.gov.in" },
        { label: "Telangana MeeSeva Portal", url: "https://ts.meeseva.telangana.gov.in" },
        { label: "NFSA National Portal (nfsa.gov.in)", url: "https://nfsa.gov.in" },
      ]
    : [
        { label: state.rationPortalName, url: state.rationPortalUrl },
        { label: "NFSA National Portal (nfsa.gov.in)", url: "https://nfsa.gov.in" },
      ];

  if (topic === "ration-apply") {
    if (isTS) {
      if (lang === "hi") {
        return {
          text: `तेलंगाना में नया राशन कार्ड (Food Security Card — FSC) आवेदन प्रक्रिया:\n1. नज़दीकी मी-सेवा (MeeSeva) केंद्र या प्रजा पालन काउंटर पर जाएँ।\n2. नया Food Security Card (FSC) फॉर्म भरें और परिवार के मुखिया व सभी सदस्यों के विवरण दें।\n3. निवास प्रमाण, परिवार आय विवरण और सदस्यों के पहचान पत्र संलग्न करें।\n4. आवेदन के बाद मी-सेवा रसीद संख्या संभाल कर रखें; तहसीलदार / नागरिक आपूर्ति विभाग के सत्यापन के बाद EPDS तेलंगाना पर कार्ड जारी होता है।`,
          links,
        };
      }
      if (lang === "te") {
        return {
          text: `తెలంగాణలో కొత్త రేషన్ కార్డు (Food Security Card — FSC) దరఖాస్తు విధానం:\n1. మీ సమీప మీ-సేవ (MeeSeva) కేంద్రం లేదా ప్రజా పాలన కౌంటర్‌కు వెళ్లండి.\n2. కొత్త ఫుడ్ సెక్యూరిటీ కార్డు (FSC) దరఖాస్తు ఫారంలో కుటుంబ పెద్ద మరియు సభ్యుల వివరాలు ఇవ్వండి.\n3. నివాస రుజువు, కుటుంబ ఆదాయ వివరాలు మరియు సభ్యుల గుర్తింపు పత్రాలు జత చేయండి.\n4. మీ-సేవ రసీదు నంబర్ భద్రపరుచుకోండి; తహసీల్దార్ / పౌర సరఫరాల శాఖ పరిశీలన తర్వాత EPDS తెలంగాణలో కార్డు ఆమోదం పొందుతుంది.`,
          links,
        };
      }
      return {
        text: `How to apply for a new Ration Card (Food Security Card — FSC) in Telangana:\n1. Visit your nearest MeeSeva centre or Praja Palana counter.\n2. Fill out the New Food Security Card application with head of family and member details.\n3. Attach residence proof, family income declaration, and member identity documents.\n4. Keep the MeeSeva application number; after Tahsildar / Civil Supplies verification, status appears on EPDS Telangana.`,
        links,
      };
    }
    if (lang === "hi") {
      return {
        text: `${st} में नए राशन कार्ड के लिए आवेदन प्रक्रिया:\n1. ${center} या ${state.rationPortalName} पर जाएँ।\n2. राज्य के अनुसार पात्रता श्रेणी (PHH / AAY) चुनें और परिवार के सभी सदस्यों की जानकारी भरें।\n3. पते, आय और पहचान के दस्तावेज़ के साथ आवेदन जमा करें।\n4. फील्ड सत्यापन के बाद राशन कार्ड जारी होता है और आप आवेदन संख्या से स्थिति ट्रैक कर सकते हैं।`,
        links,
      };
    }
    if (lang === "te") {
      return {
        text: `${st} లో కొత్త రేషన్ కార్డు దరఖాస్తు విధానం:\n1. ${center} లేదా ${state.rationPortalName} ను సందర్శించండి.\n2. అర్హత వర్గం (PHH / AAY) ఎంచుకుని కుటుంబ సభ్యుల వివరాలు నమోదు చేయండి.\n3. నివాస, ఆదాయ మరియు గుర్తింపు పత్రాలతో దరఖాస్తు సమర్పించండి.\n4. అధికారుల పరిశీలన తర్వాత కార్డు మంజూరు అవుతుంది; రసీదు సంఖ్యతో స్థితి చూడవచ్చు.`,
        links,
      };
    }
    return {
      text: `How to apply for a new Ration Card in ${st}:\n1. Visit ${center} or open ${state.rationPortalName}.\n2. Select the eligible card category (Priority Household / Antyodaya) and enter family details.\n3. Submit with proof of residence, income, and identity.\n4. Keep the acknowledgement number to track verification and approval on the official portal.`,
      links,
    };
  }

  if (topic === "ration-status") {
    const cardType = isTS ? "Food Security Card (FSC)" : "Priority Household (PHH)";
    if (lang === "hi") {
      return {
        text: `${st} में राशन कार्ड आवेदन स्थिति का नमूना नीचे दिया गया है।\n\n${isTS ? "तेलंगाना में वास्तविक स्थिति देखने के लिए EPDS तेलंगाना (epds.telangana.gov.in) पर “FSC Search” में मी-सेवा आवेदन संख्या डालें।" : `वास्तविक स्थिति देखने के लिए ${state.rationPortalName} या NFSA पोर्टल पर अपनी आवेदन संख्या दर्ज करें।`}`,
        demo: {
          title: `नमूना राशन कार्ड आवेदन स्थिति (${st})`,
          badge: demoBadge.hi,
          rows: [
            { label: "नमूना आवेदन संख्या", value: isTS ? "DEMO-TS-FSC-3094" : "DEMO-RC-2026-3094" },
            { label: "कार्ड प्रकार", value: cardType },
            { label: "वर्तमान चरण", value: "क्षेत्रीय अधिकारी सत्यापन में (नमूना)" },
            { label: "अंतिम अपडेट", value: "22 नवंबर 2026" },
          ],
          note: demoNote.hi,
        },
        links,
      };
    }
    if (lang === "te") {
      return {
        text: `${st} లో రేషన్ కార్డు దరఖాస్తు స్థితి నమూనా క్రింద ఉంది.\n\n${isTS ? "తెలంగాణలో నిజమైన స్థితిని చూడటానికి EPDS తెలంగాణ (epds.telangana.gov.in) లో “FSC Search” ద్వారా మీ-సేవ దరఖాస్తు నంబర్‌ను తనిఖీ చేయండి." : `నిజమైన స్థితిని చూడటానికి ${state.rationPortalName} లేదా NFSA పోర్టల్‌లో మీ దరఖాస్తు నంబర్ నమోదు చేయండి.`}`,
        demo: {
          title: `నమూనా రేషన్ కార్డు దరఖాస్తు స్థితి (${st})`,
          badge: demoBadge.te,
          rows: [
            { label: "నమూనా దరఖాస్తు నంబర్", value: isTS ? "DEMO-TS-FSC-3094" : "DEMO-RC-2026-3094" },
            { label: "కార్డు రకం", value: cardType },
            { label: "ప్రస్తుత దశ", value: "అధికారుల పరిశీలనలో ఉంది (నమూనా)" },
            { label: "చివరి నవీకరణ", value: "22 నవంబర్ 2026" },
          ],
          note: demoNote.te,
        },
        links,
      };
    }
    return {
      text: `Here is a sample ration card application status for ${st}.\n\n${isTS ? "In Telangana, check your real FSC application via “FSC Search” on epds.telangana.gov.in using your MeeSeva application number." : `To check a real application in ${st}, use your acknowledgement number on ${state.rationPortalName} or nfsa.gov.in.`}`,
      demo: {
        title: `Sample Ration Card Application (${st})`,
        badge: demoBadge.en,
        rows: [
          { label: "Sample Application ID", value: isTS ? "DEMO-TS-FSC-3094" : "DEMO-RC-2026-3094" },
          { label: "Card Type", value: cardType },
          { label: "Current Stage", value: "Under Field Verification (Simulated)" },
          { label: "Last Updated", value: "22 Nov 2026" },
        ],
        note: demoNote.en,
      },
      links,
    };
  }

  if (topic === "ration-add-member") {
    if (lang === "hi") {
      return {
        text: `${st} में राशन कार्ड में नया परिवार सदस्य जोड़ने के कदम:\n1. ${isTS ? "मी-सेवा केंद्र पर “Additions / Corrections in Food Security Card” सेवा चुनें।" : `${center} या ${state.rationPortalName} पर “Add Family Member” विकल्प चुनें।`}\n2. नवजात बच्चे के लिए जन्म प्रमाण पत्र, या विवाह के बाद सदस्य के लिए विवाह प्रमाण पत्र व पुराने कार्ड से नाम हटाने का प्रमाण (Surrender Certificate) साथ रखें।\n3. सिविल सप्लाई / तहसीलदार सत्यापन के बाद नया सदस्य कार्ड में जुड़ जाता है।`,
        links,
      };
    }
    if (lang === "te") {
      return {
        text: `${st} లో రేషన్ కార్డులో కొత్త కుటుంబ సభ్యుడిని చేర్చే విధానం:\n1. ${isTS ? "మీ-సేవ కేంద్రంలో “Additions / Corrections in Food Security Card” సేవను ఎంచుకోండి." : `${center} లేదా ${state.rationPortalName} లో “Add Family Member” ఎంపికను ఎంచుకోండి.`}\n2. పిల్లల కోసం జనన ధృవీకరణ పత్రం, లేదా వివాహం ద్వారా చేరేవారికి వివాహ పత్రం మరియు పాత కార్డు నుండి పేరు తొలగింపు పత్రం జత చేయండి.\n3. పౌర సరఫరాల అధికారి ఆమోదం తర్వాత పేరు కార్డులో చేరుతుంది.`,
        links,
      };
    }
    return {
      text: `How to add a family member to your Ration Card in ${st}:\n1. ${isTS ? "Visit a MeeSeva centre and request “Additions / Modifications in Food Security Card”." : `Visit ${center} or open “Add Family Member” on ${state.rationPortalName}.`}\n2. Provide a birth certificate (for children) or marriage certificate + deletion certificate from the previous card (for a new spouse).\n3. After Civil Supplies verification, the member is added to the digital card.`,
      links,
    };
  }

  if (topic === "ration-remove-member") {
    if (lang === "hi") {
      return {
        text: `${st} में राशन कार्ड से सदस्य का नाम हटाने के कदम:\n1. ${isTS ? "मी-सेवा केंद्र या मंडल राजस्व / सिविल सप्लाई कार्यालय में “Member Deletion in FSC” आवेदन दें।" : `${center} या ${state.rationPortalName} पर “Delete / Surrender Member” आवेदन जमा करें।`}\n2. कारण के अनुसार मृत्यु प्रमाण पत्र या विवाह / स्थानांतरण प्रमाण संलग्न करें।\n3. स्वीकृति के बाद डिलीशन सर्टिफिकेट प्राप्त करें — दूसरे कार्ड में नाम जुड़वाने के लिए यह उपयोगी होता है।`,
        links,
      };
    }
    if (lang === "te") {
      return {
        text: `${st} లో రేషన్ కార్డు నుండి సభ్యుడి పేరు తొలగించే విధానం:\n1. ${isTS ? "మీ-సేవ కేంద్రం లేదా మండల పౌర సరఫరాల కార్యాలయంలో “Member Deletion in FSC” కోసం దరఖాస్తు చేయండి." : `${center} లేదా ${state.rationPortalName} లో “Delete Member” కోసం దరఖాస్తు చేయండి.`}\n2. కారణాన్ని బట్టి మరణ ధృవీకరణ పత్రం లేదా వివాహ / చిరునామా మార్పు రుజువు జత చేయండి.\n3. ఆమోదం తర్వాత తొలగింపు రసీదు (Deletion Certificate) తీసుకోండి.`,
        links,
      };
    }
    return {
      text: `How to remove a family member from your Ration Card in ${st}:\n1. ${isTS ? "Apply for “Member Deletion in Food Security Card” at a MeeSeva centre or Mandal Civil Supplies office." : `Submit a “Delete / Remove Member” request via ${center} or ${state.rationPortalName}.`}\n2. Attach supporting proof such as a death certificate or marriage / relocation document.\n3. Collect the deletion acknowledgement, which is helpful if the member is joining another ration card.`,
      links,
    };
  }

  if (topic === "ration-correction") {
    if (lang === "hi") {
      return {
        text: `${st} में राशन कार्ड विवरण (नाम, पता, आयु या मुखिया) सुधारने के कदम:\n1. ${isTS ? "मी-सेवा केंद्र पर “Corrections in Food Security Card” फॉर्म जमा करें।" : `${center} या ${state.rationPortalName} पर “Ration Card Correction / Modification” चुनें।`}\n2. जो जानकारी सुधारनी है उसका वैध प्रमाण (जैसे सही वर्तनी वाला पहचान पत्र या नया पता प्रमाण) दें।\n3. सत्यापन के बाद अद्यतन कार्ड ऑनलाइन डाउनलोड या प्रिंट किया जा सकता है।`,
        links,
      };
    }
    if (lang === "te") {
      return {
        text: `${st} లో రేషన్ కార్డు వివరాలు (పేరు, చిరునామా, వయసు) సవరించే విధానం:\n1. ${isTS ? "మీ-సేవ కేంద్రంలో “Corrections in Food Security Card” దరఖాస్తు సమర్పించండి." : `${center} లేదా ${state.rationPortalName} లో “Ration Card Correction” సేవను ఎంచుకోండి.`}\n2. సవరించాల్సిన వివరాలకు సరైన గుర్తింపు లేదా చిరునామా రుజువు జత చేయండి.\n3. అధికారుల ఆమోదం తర్వాత సవరించిన కార్డును పోర్టల్‌లో చూడవచ్చు.`,
        links,
      };
    }
    return {
      text: `How to correct name, address, or member details on a Ration Card in ${st}:\n1. ${isTS ? "Submit a “Corrections in Food Security Card” request at any Telangana MeeSeva centre." : `Request “Ration Card Modification / Correction” at ${center} or on ${state.rationPortalName}.`}\n2. Attach official proof matching the corrected spelling, age, or address.\n3. Once approved by Civil Supplies, the updated card reflects on the official portal.`,
      links,
    };
  }

  if (topic === "ration-documents") {
    if (lang === "hi") {
      return {
        text: `${st} में राशन कार्ड सेवाओं के लिए सामान्य दस्तावेज़:\n• परिवार के सभी सदस्यों का पहचान प्रमाण\n• वर्तमान पते का प्रमाण (बिजली/पानी बिल, किरायानामा या निवास प्रमाण पत्र)\n• परिवार की वार्षिक आय का प्रमाण या स्व-घोषणा\n• परिवार के मुखिया का पासपोर्ट फोटो\n• सदस्य जोड़ने/हटाने के लिए जन्म, विवाह या मृत्यु प्रमाण पत्र\nयहाँ कोई व्यक्तिगत संख्या साझा न करें।`,
        links,
      };
    }
    if (lang === "te") {
      return {
        text: `${st} లో రేషన్ కార్డు సేవలకు అవసరమైన సాధారణ పత్రాలు:\n• కుటుంబ సభ్యులందరి గుర్తింపు రుజువు\n• ప్రస్తుత చిరునామా రుజువు (కరెంటు బిల్లు / నివాస పత్రం)\n• కుటుంబ ఆదాయ ధృవీకరణ పత్రం\n• కుటుంబ పెద్ద పాస్‌పోర్ట్ సైజ్ ఫోటో\n• సభ్యుల చేర్పు / తొలగింపుకు జనన, వివాహ లేదా మరణ ధృవీకరణ పత్రం\nఇక్కడ వ్యక్తిగత నంబర్లు ఇవ్వవద్దు.`,
        links,
      };
    }
    return {
      text: `Documents commonly required for Ration Card services in ${st}:\n• Identity proof of all listed family members\n• Current address proof (utility bill, residence certificate, or rental agreement)\n• Family income certificate or declaration\n• Passport-size photograph of the head of household\n• Birth, marriage, or death certificate when adding or removing a member\nNever share personal ID numbers in this chat.`,
      links,
    };
  }

  // ration-rejection
  if (lang === "hi") {
    return {
      text: `${st} में राशन कार्ड आवेदन अस्वीकृत (Rejected) होने के सामान्य कारण और अगला कदम:\n1. किसी सदस्य का नाम पहले से किसी अन्य राशन कार्ड में दर्ज होना — पहले पुराने कार्ड से नाम हटवाएँ।\n2. अपूर्ण या अस्पष्ट पता / आय प्रमाण — स्पष्ट दस्तावेज़ के साथ पुनः आवेदन करें।\n3. आय या संपत्ति सीमा राज्य के मानदंड से अधिक होना।\n4. ${isTS ? "अधिक जानकारी के लिए अपने मंडल राजस्व अधिकारी (MRO / Tahsildar) या तेलंगाना सिविल सप्लाई हेल्पलाइन 1967 पर संपर्क करें।" : `सटीक कारण जानने के लिए ${state.rationPortalName} या टोल-फ्री हेल्पलाइन 1967 पर संपर्क करें।`}`,
      links,
    };
  }
  if (lang === "te") {
    return {
      text: `${st} లో రేషన్ కార్డు దరఖాస్తు తిరస్కరణ (Rejection) కారణాలు & తదుపరి అడుగు:\n1. ఏదైనా సభ్యుడి పేరు ఇప్పటికే మరొక రేషన్ కార్డులో ఉండటం — ముందు పాత కార్డు నుండి పేరు తొలగించాలి.\n2. చిరునామా లేదా ఆదాయ పత్రాలు స్పష్టంగా లేకపోవడం — సరైన పత్రాలతో మళ్లీ దరఖాస్తు చేయండి.\n3. కుటుంబ ఆదాయం రాష్ట్ర అర్హత పరిమితి కంటే ఎక్కువగా ఉండటం.\n4. ${isTS ? "పూర్తి వివరాలకు మీ తహసీల్దార్ (MRO) కార్యాలయం లేదా పౌర సరఫరాల హెల్ప్‌లైన్ 1967 ను సంప్రదించండి." : `ఖచ్చితమైన కారణం కోసం ${state.rationPortalName} లేదా టోల్-ఫ్రీ హెల్ప్‌లైన్ 1967 కు కాల్ చేయండి.`}`,
      links,
    };
  }
  return {
    text: `Common reasons a Ration Card application is rejected in ${st} and what to do next:\n1. Duplicate member entry — a member is still listed on another family’s ration card; request deletion first.\n2. Unclear or missing address / income proof — re-apply with clear supporting documents.\n3. Household income exceeds the state’s food security threshold.\n4. ${isTS ? "For exact remarks in Telangana, check EPDS Telangana, visit your Mandal Tahsildar office, or call helpline 1967." : `Check exact remarks on ${state.rationPortalName}, visit your local Civil Supplies office, or call helpline 1967.`}`,
    links,
  };
}