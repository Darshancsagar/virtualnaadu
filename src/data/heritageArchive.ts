export type HeritageCategory =
  | "History"
  | "Engineering and development"
  | "Culture and economy"
  | "Geography and nature";

export interface HeritageArchiveItem {
  slug: string;
  title: string;
  kannadaTitle: string;
  category: HeritageCategory;
  summary: string;
  /** Search-result copy: each entry targets one clear visitor question. */
  seoTitle: string;
  seoDescription: string;
  introduction: string;
  kannadaSummary: string;
  topics: string[];
  relatedDocumentary: {
    title: string;
    url: string;
  };
  features: {
    kannada: boolean;
    english: boolean;
    photosOrMaps: boolean;
    references: boolean;
    timeline: boolean;
    interactiveMap: boolean;
  };
  sourceNote: string;
}

export const heritageArchiveItems: HeritageArchiveItem[] = [
  {
    slug: "keladi-nayakas",
    title: "Keladi Nayakas",
    kannadaTitle: "ಕೆಳದಿ ನಾಯಕರು",
    category: "History",
    summary:
      "A documentary-backed archive entry for the Keladi rulers, important locations, rulers, forts, temples, and further reading.",
    seoTitle: "Keladi Nayakas History: Temples, Forts & Legacy | Malenaadu",
    seoDescription:
      "Discover the Keladi Nayakas of Karnataka: their links to Ikkeri, temples, forts and Malenadu history. Explore a bilingual guide and documentary resources.",
    introduction:
      "Start here to understand the Keladi Nayakas through the places and heritage traces visitors can still explore in Malenadu, including Ikkeri, temples and forts.",
    kannadaSummary:
      "ಕೆಳದಿ ಅರಸರು, ಪ್ರಮುಖ ಸ್ಥಳಗಳು, ಕೋಟೆಗಳು, ದೇವಾಲಯಗಳು ಮತ್ತು ಹೆಚ್ಚಿನ ಓದಿಗಾಗಿ ರೂಪಿಸಿದ ಜ್ಞಾನ ಸಂಗ್ರಹ.",
    topics: ["Keladi", "Ikkeri", "Nayakas", "temples", "forts"],
    relatedDocumentary: {
      title: "Keladi Empire documentary",
      url: "/latest-videos",
    },
    features: {
      kannada: true,
      english: true,
      photosOrMaps: true,
      references: true,
      timeline: true,
      interactiveMap: true,
    },
    sourceNote:
      "Add citations from gazetteers, ASI material, academic books, inscriptions, museum records, and verified documentary research notes.",
  },
  {
    slug: "ikkeri-and-keladi",
    title: "Ikkeri and Keladi",
    kannadaTitle: "ಇಕ್ಕೇರಿ ಮತ್ತು ಕೆಳದಿ",
    category: "History",
    summary:
      "A place-based archive for connecting Ikkeri, Keladi, nearby temples, rulers, and regional political history.",
    seoTitle: "Ikkeri and Keladi: History, Temples & Heritage Guide",
    seoDescription:
      "Plan a deeper visit to Ikkeri and Keladi in Karnataka with context on temples, rulers and the heritage sites that shape Malenadu's history.",
    introduction:
      "This guide connects Ikkeri and Keladi for travellers and history readers who want to see the temples and regional stories as part of one heritage route.",
    kannadaSummary:
      "ಇಕ್ಕೇರಿ, ಕೆಳದಿ, ಸಮೀಪದ ದೇವಾಲಯಗಳು ಮತ್ತು ಪ್ರಾದೇಶಿಕ ಇತಿಹಾಸವನ್ನು ಸಂಪರ್ಕಿಸುವ ಸ್ಥಳಾಧಾರಿತ ಸಂಗ್ರಹ.",
    topics: ["Ikkeri", "Keladi", "temples", "heritage route"],
    relatedDocumentary: {
      title: "Ikkeri and Keladi documentary",
      url: "/latest-videos",
    },
    features: {
      kannada: true,
      english: true,
      photosOrMaps: true,
      references: true,
      timeline: true,
      interactiveMap: true,
    },
    sourceNote:
      "Attach historical references, temple records, location notes, photographs with permission, and map coordinates.",
  },
  {
    slug: "kavaledurga-fort",
    title: "Kavaledurga Fort",
    kannadaTitle: "ಕವಲೇದುರ್ಗ ಕೋಟೆ",
    category: "History",
    summary:
      "A fort archive entry for documenting the route, architecture, rulers, historical layers, and present-day visitor context.",
    seoTitle: "Kavaledurga Fort Guide: Trek, History & Heritage | Malenaadu",
    seoDescription:
      "Explore Kavaledurga Fort in Karnataka with context on its trek, architecture, rulers and heritage. Find a clear starting point for your visit.",
    introduction:
      "Kavaledurga Fort brings together a heritage walk, a trek and a layered regional history. Use this entry as a starting point before planning a visit.",
    kannadaSummary:
      "ಕೋಟೆಯ ದಾರಿ, ವಾಸ್ತುಶಿಲ್ಪ, ಆಡಳಿತಗಾರರು, ಇತಿಹಾಸದ ಹಂತಗಳು ಮತ್ತು ಇಂದಿನ ಭೇಟಿದಾರರ ಮಾಹಿತಿಗಾಗಿ ಸಂಗ್ರಹ.",
    topics: ["Kavaledurga", "fort", "trek", "heritage"],
    relatedDocumentary: {
      title: "Kavaledurga Fort documentary",
      url: "/latest-videos",
    },
    features: {
      kannada: true,
      english: true,
      photosOrMaps: true,
      references: true,
      timeline: true,
      interactiveMap: true,
    },
    sourceNote:
      "Use verified fort history, field photographs, maps, and local heritage documentation before publishing detailed claims.",
  },
  {
    slug: "linganamakki-dam",
    title: "Linganamakki Dam",
    kannadaTitle: "ಲಿಂಗನಮಕ್ಕಿ ಅಣೆಕಟ್ಟು",
    category: "Engineering and development",
    summary:
      "A development archive for explaining the dam, Sharavathi basin context, power generation, displacement history, and regional impact.",
    seoTitle: "Linganamakki Dam: Sharavathi History & Hydropower Guide",
    seoDescription:
      "Learn about Linganamakki Dam, the Sharavathi basin and Karnataka hydropower history. Explore the project's regional context and documentary resources.",
    introduction:
      "Linganamakki Dam is central to the Sharavathi basin story. This entry brings together its engineering purpose, regional impact and historical context.",
    kannadaSummary:
      "ಅಣೆಕಟ್ಟು, ಶರಾವತಿ ನದಿ ಪ್ರದೇಶ, ವಿದ್ಯುತ್ ಉತ್ಪಾದನೆ, ಸ್ಥಳಾಂತರ ಇತಿಹಾಸ ಮತ್ತು ಪ್ರಾದೇಶಿಕ ಪರಿಣಾಮಗಳ ವಿವರಣೆ.",
    topics: ["Linganamakki", "Sharavathi", "dam", "hydroelectricity"],
    relatedDocumentary: {
      title: "Linganamakki Dam documentary",
      url: "/latest-videos",
    },
    features: {
      kannada: true,
      english: true,
      photosOrMaps: true,
      references: true,
      timeline: true,
      interactiveMap: true,
    },
    sourceNote:
      "Add official project records, government sources, hydrology references, historical photographs, and documentary notes.",
  },
  {
    slug: "sharavathi-hydroelectric-project",
    title: "Sharavathi Hydroelectric Project",
    kannadaTitle: "ಶರಾವತಿ ಜಲವಿದ್ಯುತ್ ಯೋಜನೆ",
    category: "Engineering and development",
    summary:
      "An archive for regional electricity generation, water systems, engineering milestones, and Karnataka's development story.",
    seoTitle: "Sharavathi Hydroelectric Project: Karnataka History Guide",
    seoDescription:
      "Understand the Sharavathi Hydroelectric Project: water systems, power generation and its place in Karnataka's development story.",
    introduction:
      "Explore the Sharavathi Hydroelectric Project through the water systems, engineering milestones and development questions that make it important to Karnataka.",
    kannadaSummary:
      "ವಿದ್ಯುತ್ ಉತ್ಪಾದನೆ, ನೀರಿನ ವ್ಯವಸ್ಥೆಗಳು, ಎಂಜಿನಿಯರಿಂಗ್ ಮೈಲುಗಲ್ಲುಗಳು ಮತ್ತು ಕರ್ನಾಟಕದ ಅಭಿವೃದ್ಧಿ ಕಥೆಗಾಗಿ ಸಂಗ್ರಹ.",
    topics: ["Sharavathi", "hydroelectric project", "power generation"],
    relatedDocumentary: {
      title: "Sharavathi development documentary",
      url: "/latest-videos",
    },
    features: {
      kannada: true,
      english: true,
      photosOrMaps: true,
      references: true,
      timeline: true,
      interactiveMap: false,
    },
    sourceNote:
      "Use official electricity board/public-sector records, technical references, maps, and credible local history sources.",
  },
  {
    slug: "jog-falls-and-sharavathi",
    title: "Jog Falls and the Sharavathi River",
    kannadaTitle: "ಜೋಗ ಜಲಪಾತ ಮತ್ತು ಶರಾವತಿ ನದಿ",
    category: "Geography and nature",
    summary:
      "A nature and geography archive entry connecting the falls, river system, rainfall, tourism, and regional identity.",
    seoTitle: "Jog Falls and Sharavathi River: History & Travel Context",
    seoDescription:
      "Discover how Jog Falls and the Sharavathi River shape Malenadu through rainfall, geography, tourism and local identity. Read the bilingual guide.",
    introduction:
      "Jog Falls is best understood alongside the Sharavathi River, seasonal rainfall and the wider Malenadu landscape. This guide provides that context.",
    kannadaSummary:
      "ಜಲಪಾತ, ನದಿ ವ್ಯವಸ್ಥೆ, ಮಳೆ, ಪ್ರವಾಸೋದ್ಯಮ ಮತ್ತು ಪ್ರಾದೇಶಿಕ ಗುರುತನ್ನು ಸಂಪರ್ಕಿಸುವ ಭೂಗೋಳ ಸಂಗ್ರಹ.",
    topics: ["Jog Falls", "Sharavathi", "waterfalls", "rainfall"],
    relatedDocumentary: {
      title: "Jog Falls documentary",
      url: "/latest-videos",
    },
    features: {
      kannada: true,
      english: true,
      photosOrMaps: true,
      references: true,
      timeline: false,
      interactiveMap: true,
    },
    sourceNote:
      "Add rainfall data, geography references, tourism records, old photographs with permission, and map layers.",
  },
  {
    slug: "areca-coffee-and-malenadu-economy",
    title: "Areca, Coffee, and the Malenadu Economy",
    kannadaTitle: "ಅಡಿಕೆ, ಕಾಫಿ ಮತ್ತು ಮಲೆನಾಡಿನ ಆರ್ಥಿಕತೆ",
    category: "Culture and economy",
    summary:
      "An economy and culture archive for areca nut cultivation, coffee plantations, trade networks, festivals, and changing livelihoods.",
    seoTitle: "Malenadu Areca and Coffee: Culture, Farming & Economy",
    seoDescription:
      "Explore how areca nut cultivation and coffee plantations influence Malenadu culture, trade, traditions and livelihoods in Karnataka.",
    introduction:
      "Areca and coffee are more than crops in Malenadu. This entry explores their connection to plantations, trade, traditions and changing livelihoods.",
    kannadaSummary:
      "ಅಡಿಕೆ ಕೃಷಿ, ಕಾಫಿ ತೋಟಗಳು, ವ್ಯಾಪಾರ, ಹಬ್ಬಗಳು ಮತ್ತು ಬದಲಾಗುತ್ತಿರುವ ಜೀವನೋಪಾಯಗಳ ಸಂಗ್ರಹ.",
    topics: ["areca nut", "coffee", "trade", "plantations", "traditions"],
    relatedDocumentary: {
      title: "Malenadu economy documentary",
      url: "/latest-videos",
    },
    features: {
      kannada: true,
      english: true,
      photosOrMaps: true,
      references: true,
      timeline: false,
      interactiveMap: false,
    },
    sourceNote:
      "Use agriculture department records, market references, interviews, photographs with permission, and local oral history.",
  },
  {
    slug: "western-ghats-rainfall-and-biodiversity",
    title: "Western Ghats, Rainfall, and Biodiversity",
    kannadaTitle: "ಪಶ್ಚಿಮ ಘಟ್ಟ, ಮಳೆ ಮತ್ತು ಜೀವವೈವಿಧ್ಯ",
    category: "Geography and nature",
    summary:
      "A geography archive for explaining rainfall patterns, forests, rivers, waterfalls, and biodiversity in the Malenadu landscape.",
    seoTitle: "Malenadu Western Ghats: Rainfall, Forests & Biodiversity",
    seoDescription:
      "Learn why the Western Ghats make Malenadu unique: rainfall, forests, rivers, waterfalls and biodiversity in Karnataka's green heartland.",
    introduction:
      "The Western Ghats explain much of what visitors experience in Malenadu: heavy rainfall, forested hills, rivers, waterfalls and rich biodiversity.",
    kannadaSummary:
      "ಮಲೆನಾಡಿನ ಮಳೆ ಮಾದರಿ, ಕಾಡು, ನದಿಗಳು, ಜಲಪಾತಗಳು ಮತ್ತು ಜೀವವೈವಿಧ್ಯವನ್ನು ವಿವರಿಸುವ ಭೂಗೋಳ ಸಂಗ್ರಹ.",
    topics: ["Western Ghats", "rainfall", "forests", "biodiversity"],
    relatedDocumentary: {
      title: "Western Ghats documentary",
      url: "/latest-videos",
    },
    features: {
      kannada: true,
      english: true,
      photosOrMaps: true,
      references: true,
      timeline: false,
      interactiveMap: true,
    },
    sourceNote:
      "Add ecological studies, rainfall records, forest department sources, biodiversity references, and map data.",
  },
];
