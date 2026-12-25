const NATION_CODES = {
  // Основные
  "Argentina": "ar", "Brazil": "br", "England": "gb-eng", "Spain": "es",
  "France": "fr", "Germany": "de", "Italy": "it", "Portugal": "pt",
  "Belgium": "be", "Croatia": "hr", "Uruguay": "uy", "Morocco": "ma",
  "Egypt": "eg", "Nigeria": "ng", "Colombia": "co", "Norway": "no",
  "Sweden": "se", "Poland": "pl", "Serbia": "rs", "Denmark": "dk",
  "Switzerland": "ch", "Canada": "ca", "Japan": "jp", "Austria": "at",
  "Turkey": "tr", "Ukraine": "ua", "Mexico": "mx", "Ecuador": "ec",
  "Slovakia": "sk", "Slovenia": "si", "Hungary": "hu", "Romania": "ro",
  "Russia": "ru", "Greece": "gr", "Algeria": "dz", "Cameroon": "cm",
  "Georgia": "ge", "Ghana": "gh", "Senegal": "sn", "Mali": "ml",
  "Guinea": "gn", "Gabon": "ga", "Australia": "au", "Venezuela": "ve",
  "Chile": "cl", "Albania": "al", "Iceland": "is", "Israel": "il",
  "Panama": "pa", "Angola": "ao", "Kenya": "ke", "Finland": "fi",
  "Paraguay": "py", "Mozambique": "mz", "Jamaica": "jm", "Haiti": "ht",
  "Bulgaria": "bg", "Iraq": "iq", "Indonesia": "id", "Tunisia": "tn",
  "Suriname": "sr", "Estonia": "ee", "Philippines": "ph", "Comoros": "km",
  "Libya": "ly", "Benin": "bj", "Peru": "pe", "Zambia": "zm",
  "Thailand": "th", "Luxembourg": "lu", "Saudi Arabia": "sa",
  "Jordan": "jo", "Montenegro": "me", "Costa Rica": "cr",
  "Armenia": "am", "Lithuania": "lt", "Uzbekistan": "uz",
  "New Zealand": "nz",

  // EA-названия
  "Holland": "nl", "United States": "us", "Korea Republic": "kr",
  "Côte d'Ivoire": "ci", "Congo DR": "cd", "Czech Republic": "cz",
  "Republic of Ireland": "ie", "Northern Ireland": "gb", // отдельного эмодзи-флага нет — показываем UK
  "Bosnia and Herzegovina": "ba", "North Macedonia": "mk", "Equatorial Guinea": "gq",
  "Cape Verde Islands": "cv", "Dominican Republic": "do", "Guinea-Bissau": "gw",
  "Sierra Leone": "sl", "Burkina Faso": "bf", "Central African Republic": "cf",
  "Mauritania": "mr", "Burundi": "bi", "Tanzania": "tz",
  "China PR": "cn", "Congo": "cg", "Niger": "ne",

  // Старые/альтернативные названия
  "Netherlands": "nl", "USA": "us", "South Korea": "kr",
  "Ivory Coast": "ci", "DR Congo": "cd", "Czech": "cz",
  "Ireland": "ie", "Scotland": "gb-sct", "Wales": "gb-wls",
  "Kosovo": "xk", "Gambia": "gm"
};

const POS_MATCH = {
  GK:  ["GK"],
  LB:  ["LB"],
  CB:  ["CB"],
  RB:  ["RB"],
  CDM: ["CDM", "CM"],
  CM:  ["CM", "CDM", "CAM"],
  CAM: ["CAM", "CM", "CF"],
  LM:  ["LM", "LW"],
  RM:  ["RM", "RW"],
  LW:  ["LW", "LM"],
  RW:  ["RW", "RM"],
  ST:  ["ST", "CF"],
  CF:  ["CF", "ST"]
};

const CHEM_DISTANCE = 40;

const STORAGE_KEY = "fifa-draft-best";