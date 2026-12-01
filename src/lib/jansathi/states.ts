import type { Language } from "@/lib/jansathi";

export type StateInfo = {
  id: string;
  name: Record<Language, string>;
  aliases: string[];
  serviceCenter: Record<Language, string>;
  portalName: string;
  portalUrl: string;
  rationPortalName: string;
  rationPortalUrl: string;
  pensionScheme: Record<Language, string>;
};

const defaultCenter: Record<Language, string> = {
  en: "your nearest Common Service Centre (CSC) or State e-District portal",
  hi: "अपने नज़दीकी कॉमन सर्विस सेंटर (CSC) या राज्य के e-District पोर्टल",
  te: "మీ సమీప కామన్ సర్వీస్ సెంటర్ (CSC) లేదా రాష్ట్ర e-District పోర్టల్",
};

const defaultPension: Record<Language, string> = {
  en: "NSAP / State Social Security Pension",
  hi: "NSAP / राज्य सामाजिक सुरक्षा पेंशन",
  te: "NSAP / రాష్ట్ర సామాజిక భద్రతా పెన్షన్",
};

function makeState(
  id: string,
  en: string,
  hi: string,
  te: string,
  aliases: string[] = [],
  overrides: Partial<Omit<StateInfo, "id" | "name" | "aliases">> = {},
): StateInfo {
  return {
    id,
    name: { en, hi, te },
    aliases: [en.toLowerCase(), hi.toLowerCase(), te.toLowerCase(), ...aliases],
    serviceCenter: overrides.serviceCenter ?? defaultCenter,
    portalName: overrides.portalName ?? "UMANG / State e-District Portal",
    portalUrl: overrides.portalUrl ?? "https://web.umang.gov.in",
    rationPortalName: overrides.rationPortalName ?? "NFSA National Ration Card Portal",
    rationPortalUrl: overrides.rationPortalUrl ?? "https://nfsa.gov.in",
    pensionScheme: overrides.pensionScheme ?? defaultPension,
  };
}

export const indianStates: StateInfo[] = [
  makeState("andhra-pradesh", "Andhra Pradesh", "आंध्र प्रदेश", "ఆంధ్రప్రదేశ్", ["ap", "andhra"], {
    serviceCenter: {
      en: "Grama / Ward Sachivalayam or MeeSeva AP portal",
      hi: "ग्राम / वार्ड सचिवालय या मी-सेवा आंध्र प्रदेश पोर्टल",
      te: "గ్రామ / వార్డు సచివాలయం లేదా మీ-సేవ ఆంధ్రప్రదేశ్ పోర్టల్",
    },
    portalName: "AP MeeSeva / Sachivalayam",
    portalUrl: "https://ap.meeseva.gov.in",
    rationPortalName: "AP Civil Supplies (EPDS)",
    rationPortalUrl: "https://epds1.ap.gov.in",
    pensionScheme: { en: "NTR Bharosa Pension", hi: "एनटीआर भरोसा पेंशन", te: "ఎన్టీఆర్ భరోసా పెన్షన్" },
  }),
  makeState("arunachal-pradesh", "Arunachal Pradesh", "अरुणाचल प्रदेश", "అరుణాచల్ ప్రదేశ్", ["arunachal"]),
  makeState("assam", "Assam", "असम", "అస్సాం", ["as"]),
  makeState("bihar", "Bihar", "बिहार", "బీహార్", ["br"], {
    portalName: "RTPS Bihar (ServicePlus)",
    portalUrl: "https://serviceonline.bihar.gov.in",
    rationPortalName: "EPDS Bihar",
    rationPortalUrl: "https://epds.bihar.gov.in",
  }),
  makeState("chhattisgarh", "Chhattisgarh", "छत्तीसगढ़", "ఛత్తీస్‌గఢ్", ["cg", "chattisgarh"]),
  makeState("goa", "Goa", "गोवा", "గోవా", ["ga"]),
  makeState("gujarat", "Gujarat", "गुजरात", "గుజరాత్", ["gj"], {
    portalName: "Digital Gujarat",
    portalUrl: "https://www.digitalgujarat.gov.in",
  }),
  makeState("haryana", "Haryana", "हरियाणा", "హర్యానా", ["hr"], {
    portalName: "Saral Haryana",
    portalUrl: "https://saralharyana.gov.in",
  }),
  makeState("himachal-pradesh", "Himachal Pradesh", "हिमाचल प्रदेश", "హిమాచల్ ప్రదేశ్", ["hp", "himachal"]),
  makeState("jharkhand", "Jharkhand", "झारखंड", "జార్ఖండ్", ["jh"]),
  makeState("karnataka", "Karnataka", "कर्नाटक", "కర్ణాటక", ["ka", "bengaluru", "bangalore"], {
    serviceCenter: {
      en: "Gram One, Bangalore One, Karnataka One or Seva Sindhu portal",
      hi: "ग्राम वन, कर्नाटक वन या सेवा सिंधु पोर्टल",
      te: "గ్రామ్ వన్, కర్ణాటక వన్ లేదా సేవా సింధు పోర్టల్",
    },
    portalName: "Seva Sindhu Karnataka",
    portalUrl: "https://sevasindhu.karnataka.gov.in",
    rationPortalName: "Ahara Karnataka",
    rationPortalUrl: "https://ahara.kar.nic.in",
  }),
  makeState("kerala", "Kerala", "केरल", "కేరళ", ["kl"], {
    serviceCenter: {
      en: "Akshaya Centre or e-District Kerala portal",
      hi: "अक्षय केंद्र या ई-डिस्ट्रिक्ट केरल पोर्टल",
      te: "అక్షయ కేంద్రం లేదా ఇ-డిస్ట్రిక్ట్ కేరళ పోర్టల్",
    },
    portalName: "e-District Kerala",
    portalUrl: "https://edistrict.kerala.gov.in",
  }),
  makeState("madhya-pradesh", "Madhya Pradesh", "मध्य प्रदेश", "మధ్యప్రదేశ్", ["mp", "madhya"]),
  makeState("maharashtra", "Maharashtra", "महाराष्ट्र", "మహారాష్ట్ర", ["mh", "mumbai", "pune"], {
    serviceCenter: {
      en: "Maha e-Seva Kendra, Setu Kendra or Aaple Sarkar portal",
      hi: "महा ई-सेवा केंद्र, सेतु केंद्र या आपले सरकार पोर्टल",
      te: "మహా ఇ-సేవ కేంద్రం లేదా ఆప్లే సర్కార్ పోర్టల్",
    },
    portalName: "Aaple Sarkar Maharashtra",
    portalUrl: "https://aaplesarkar.mahaonline.gov.in",
    rationPortalName: "MahaFood RCMS",
    rationPortalUrl: "https://rcms.mahafood.gov.in",
  }),
  makeState("manipur", "Manipur", "मणिपुर", "మణిపూర్", ["mn"]),
  makeState("meghalaya", "Meghalaya", "मेघालय", "మేఘాలయ", ["ml"]),
  makeState("mizoram", "Mizoram", "मिज़ोरम", "మిజోరం", ["mz"]),
  makeState("nagaland", "Nagaland", "नागालैंड", "నాగాలాండ్", ["nl"]),
  makeState("odisha", "Odisha", "ओडिशा", "ఒడిశా", ["or", "orissa"]),
  makeState("punjab", "Punjab", "पंजाब", "పంజాబ్", ["pb"]),
  makeState("rajasthan", "Rajasthan", "राजस्थान", "రాజస్థాన్", ["rj"], {
    serviceCenter: {
      en: "e-Mitra kiosk or Rajasthan SSO portal",
      hi: "ई-मित्र कियोस्क या राजस्थान SSO पोर्टल",
      te: "ఇ-మిత్ర కియోస్క్ లేదా రాజస్థాన్ SSO పోర్టల్",
    },
    portalName: "Rajasthan e-Mitra / SSO",
    portalUrl: "https://sso.rajasthan.gov.in",
  }),
  makeState("sikkim", "Sikkim", "सिक्किम", "సిక్కిం", ["sk"]),
  makeState("tamil-nadu", "Tamil Nadu", "तमिलनाडु", "తమిళనాడు", ["tn", "chennai"], {
    serviceCenter: {
      en: "TNeGA e-Sevai centre or TNPDS portal",
      hi: "TNeGA ई-सेवई केंद्र या TNPDS पोर्टल",
      te: "TNeGA ఇ-సేవై కేంద్రం లేదా TNPDS పోర్టల్",
    },
    portalName: "Tamil Nadu e-Sevai",
    portalUrl: "https://www.tnesevai.tn.gov.in",
    rationPortalName: "TNPDS Tamil Nadu",
    rationPortalUrl: "https://www.tnpds.gov.in",
  }),
  makeState("telangana", "Telangana", "तेलंगाना", "తెలంగాణ", ["ts", "tg", "hyderabad"], {
    serviceCenter: {
      en: "MeeSeva centre, Praja Palana counter or Telangana MeeSeva portal",
      hi: "मी-सेवा केंद्र, प्रजा पालन काउंटर या तेलंगाना मी-सेवा पोर्टल",
      te: "మీ-సేవ కేంద్రం, ప్రజా పాలన కౌంటర్ లేదా తెలంగాణ మీ-సేవ పోర్టల్",
    },
    portalName: "Telangana MeeSeva",
    portalUrl: "https://ts.meeseva.telangana.gov.in",
    rationPortalName: "Telangana EPDS (Food Security Card)",
    rationPortalUrl: "https://epds.telangana.gov.in",
    pensionScheme: {
      en: "Telangana Aasara / Cheyutha Pension",
      hi: "तेलंगाना आसरा / चेयुता पेंशन",
      te: "తెలంగాణ ఆసరా / చేయూత పెన్షన్",
    },
  }),
  makeState("tripura", "Tripura", "त्रिपुरा", "త్రిపుర", ["tr"]),
  makeState("uttar-pradesh", "Uttar Pradesh", "उत्तर प्रदेश", "ఉత్తరప్రదేశ్", ["up", "lucknow"], {
    serviceCenter: {
      en: "Jan Seva Kendra (CSC) or UP e-Sathi / e-District portal",
      hi: "जन सेवा केंद्र (CSC) या यूपी ई-साथी / ई-डिस्ट्रिक्ट पोर्टल",
      te: "జన్ సేవ కేంద్రం (CSC) లేదా యూపీ ఇ-సాథీ పోర్టల్",
    },
    portalName: "UP e-District / e-Sathi",
    portalUrl: "https://edistrict.up.gov.in",
    rationPortalName: "UP FCS Ration Portal",
    rationPortalUrl: "https://fcs.up.gov.in",
  }),
  makeState("uttarakhand", "Uttarakhand", "उत्तराखंड", "ఉత్తరాఖండ్", ["uk", "uttaranchal"]),
  makeState("west-bengal", "West Bengal", "पश्चिम बंगाल", "పశ్చిమ బెంగాల్", ["wb", "kolkata"]),
  // Union Territories (8)
  makeState(
    "andaman-nicobar",
    "Andaman and Nicobar Islands",
    "अंडमान और निकोबार द्वीप समूह",
    "అండమాన్ మరియు నికోబార్ దీవులు",
    ["andaman", "nicobar"],
  ),
  makeState("chandigarh", "Chandigarh", "चंडीगढ़", "చండీగఢ్", ["ch"]),
  makeState(
    "dadra-nagar-haveli-daman-diu",
    "Dadra and Nagar Haveli and Daman and Diu",
    "दादरा और नगर हवेली और दमन और दीव",
    "దాద్రా మరియు నగర్ హవేలీ మరియు డామన్ డయ్యూ",
    ["daman", "diu", "dadra", "nagar haveli"],
  ),
  makeState("delhi", "Delhi (NCT)", "दिल्ली", "ఢిల్లీ", ["delhi", "new delhi", "dl", "nct"], {
    portalName: "e-District Delhi",
    portalUrl: "https://edistrict.delhigovt.nic.in",
    rationPortalName: "Delhi Food & Civil Supplies",
    rationPortalUrl: "https://nfs.delhigovt.nic.in",
  }),
  makeState("jammu-kashmir", "Jammu and Kashmir", "जम्मू और कश्मीर", "జమ్మూ మరియు కాశ్మీర్", [
    "jk",
    "jammu",
    "kashmir",
  ]),
  makeState("ladakh", "Ladakh", "लद्दाख", "లడఖ్", ["la"]),
  makeState("lakshadweep", "Lakshadweep", "लक्षद्वीप", "లక్షద్వీప్", ["ld"]),
  makeState("puducherry", "Puducherry", "पुदुचेरी", "పుదుచ్చేరి", ["pondicherry", "py"]),
];

export const popularStateIds = [
  "telangana",
  "andhra-pradesh",
  "maharashtra",
  "uttar-pradesh",
  "karnataka",
  "tamil-nadu",
  "delhi",
  "bihar",
] as const;

export function getStateById(id: string | undefined): StateInfo | undefined {
  return indianStates.find((s) => s.id === id);
}

export function findState(text: string): StateInfo | undefined {
  const clean = text.trim().toLowerCase();
  if (!clean) return undefined;
  // Exact id or alias match first
  for (const state of indianStates) {
    if (state.id === clean || state.aliases.includes(clean)) return state;
  }
  // Substring match for longer names/aliases (>= 4 chars) or word-boundary match for short codes
  for (const state of indianStates) {
    for (const alias of state.aliases) {
      if (alias.length >= 4 && clean.includes(alias)) return state;
      if (alias.length < 4 && new RegExp(`\\b${alias}\\b`, "i").test(clean)) return state;
    }
  }
  return undefined;
}