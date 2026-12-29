/**
 * KONJA POWER - 45 Languages Registry & SEO_DATA
 * Directory URL pattern: https://konjabess.com/125kW-261kWh-Struction-Layout-Introduction/{lang}
 * (Strictly excludes index.html)
 */
const BASE_PATH = "https://konjabess.com/125kW-261kWh-Struction-Layout-Introduction";

const LANGUAGES = [
  { code: "en", name: "English", native: "English", flag: "🇬🇧", dir: "ltr", url: `${BASE_PATH}/en` },
  { code: "de", name: "German", native: "Deutsch", flag: "🇩🇪", dir: "ltr", url: `${BASE_PATH}/de` },
  { code: "fr", name: "French", native: "Français", flag: "🇫🇷", dir: "ltr", url: `${BASE_PATH}/fr` },
  { code: "it", name: "Italian", native: "Italiano", flag: "🇮🇹", dir: "ltr", url: `${BASE_PATH}/it` },
  { code: "es", name: "Spanish", native: "Español", flag: "🇪🇸", dir: "ltr", url: `${BASE_PATH}/es` },
  { code: "uk", name: "Ukrainian", native: "Українська", flag: "🇺🇦", dir: "ltr", url: `${BASE_PATH}/uk` },
  { code: "pl", name: "Polish", native: "Polski", flag: "🇵🇱", dir: "ltr", url: `${BASE_PATH}/pl` },
  { code: "ro", name: "Romanian", native: "Română", flag: "🇷🇴", dir: "ltr", url: `${BASE_PATH}/ro` },
  { code: "nl", name: "Dutch", native: "Nederlands", flag: "🇳🇱", dir: "ltr", url: `${BASE_PATH}/nl` },
  { code: "sv", name: "Swedish", native: "Svenska", flag: "🇸🇪", dir: "ltr", url: `${BASE_PATH}/sv` },
  { code: "cs", name: "Czech", native: "Čeština", flag: "🇨🇿", dir: "ltr", url: `${BASE_PATH}/cs` },
  { code: "pt", name: "Portuguese", native: "Português", flag: "🇵🇹", dir: "ltr", url: `${BASE_PATH}/pt` },
  { code: "el", name: "Greek", native: "Ελληνικά", flag: "🇬🇷", dir: "ltr", url: `${BASE_PATH}/el` },
  { code: "hu", name: "Hungarian", native: "Magyar", flag: "🇭🇺", dir: "ltr", url: `${BASE_PATH}/hu` },
  { code: "bg", name: "Bulgarian", native: "Български", flag: "🇧🇬", dir: "ltr", url: `${BASE_PATH}/bg` },
  { code: "sr", name: "Serbian", native: "Српски", flag: "🇷🇸", dir: "ltr", url: `${BASE_PATH}/sr` },
  { code: "da", name: "Danish", native: "Dansk", flag: "🇩🇰", dir: "ltr", url: `${BASE_PATH}/da` },
  { code: "no", name: "Norwegian", native: "Norsk", flag: "🇳🇴", dir: "ltr", url: `${BASE_PATH}/no` },
  { code: "sk", name: "Slovak", native: "Slovenčina", flag: "🇸🇰", dir: "ltr", url: `${BASE_PATH}/sk` },
  { code: "hr", name: "Croatian", native: "Hrvatski", flag: "🇭🇷", dir: "ltr", url: `${BASE_PATH}/hr` },
  { code: "bs", name: "Bosnian", native: "Bosanski", flag: "🇧🇦", dir: "ltr", url: `${BASE_PATH}/bs` },
  { code: "lt", name: "Lithuanian", native: "Lietuvių", flag: "🇱🇹", dir: "ltr", url: `${BASE_PATH}/lt` },
  { code: "sq", name: "Albanian", native: "Shqip", flag: "🇦🇱", dir: "ltr", url: `${BASE_PATH}/sq` },
  { code: "sl", name: "Slovenian", native: "Slovenščina", flag: "🇸🇮", dir: "ltr", url: `${BASE_PATH}/sl` },
  { code: "lv", name: "Latvian", native: "Latviešu", flag: "🇱🇻", dir: "ltr", url: `${BASE_PATH}/lv` },
  { code: "mk", name: "Macedonian", native: "Македонски", flag: "🇲🇰", dir: "ltr", url: `${BASE_PATH}/mk` },
  { code: "et", name: "Estonian", native: "Eesti", flag: "🇪🇪", dir: "ltr", url: `${BASE_PATH}/et` },
  { code: "tr", name: "Turkish", native: "Türkçe", flag: "🇹🇷", dir: "ltr", url: `${BASE_PATH}/tr` },
  { code: "kk", name: "Kazakh", native: "Қазақ тілі", flag: "🇰🇿", dir: "ltr", url: `${BASE_PATH}/kk` },
  { code: "az", name: "Azerbaijani", native: "Azərbaycan", flag: "🇦🇿", dir: "ltr", url: `${BASE_PATH}/az` },
  { code: "ka", name: "Georgian", native: "ქართული", flag: "🇬🇪", dir: "ltr", url: `${BASE_PATH}/ka` },
  { code: "hy", name: "Armenian", native: "Հայերեն", flag: "🇦🇲", dir: "ltr", url: `${BASE_PATH}/hy` },
  { code: "ar", name: "Arabic", native: "العربية", flag: "🇸🇦", dir: "rtl", url: `${BASE_PATH}/ar` },
  { code: "fa", name: "Persian", native: "فارسی", flag: "🇮🇷", dir: "rtl", url: `${BASE_PATH}/fa` },
  { code: "ru", name: "Russian", native: "Русский", flag: "🇷🇺", dir: "ltr", url: `${BASE_PATH}/ru` },
  { code: "ga", name: "Irish", native: "Gaeilge", flag: "🇮🇪", dir: "ltr", url: `${BASE_PATH}/ga` },
  { code: "fi", name: "Finnish", native: "Suomi", flag: "🇫🇮", dir: "ltr", url: `${BASE_PATH}/fi` },
  { code: "lb", name: "Luxembourgish", native: "Lëtzebuergesch", flag: "🇱🇺", dir: "ltr", url: `${BASE_PATH}/lb` },
  { code: "mt", name: "Maltese", native: "Malti", flag: "🇲🇹", dir: "ltr", url: `${BASE_PATH}/mt` },
  { code: "is", name: "Icelandic", native: "Íslenska", flag: "🇮🇸", dir: "ltr", url: `${BASE_PATH}/is` },
  { code: "vi", name: "Vietnamese", native: "Tiếng Việt", flag: "🇻🇳", dir: "ltr", url: `${BASE_PATH}/vi` },
  { code: "id", name: "Indonesian", native: "Bahasa Indonesia", flag: "🇮🇩", dir: "ltr", url: `${BASE_PATH}/id` },
  { code: "th", name: "Thai", native: "ไทย", flag: "🇹🇭", dir: "ltr", url: `${BASE_PATH}/th` },
  { code: "ms", name: "Malay", native: "Bahasa Melayu", flag: "🇲🇾", dir: "ltr", url: `${BASE_PATH}/ms` },
  { code: "hi", name: "Hindi", native: "हिन्दी", flag: "🇮🇳", dir: "ltr", url: `${BASE_PATH}/hi` }
];

const SEO_DATA = {
  en: {
    title: "KONJA 125kW / 261kWh Liquid-Cooled C&I BESS Cabinet | EPC & Installer Specs",
    description: "Discover KONJA POWER KJ-BESS-125-261L: 125kW/261kWh liquid-cooled C&I energy storage cabinet with 314Ah LFP cells, 125kW PCS, aerosol fire protection, intelligent EMS, and EU grid compliance (EN 50549-1, VDE 4105, CEI-016/021).",
    keywords: "125kW 261kWh BESS, C&I energy storage cabinet, liquid cooled battery cabinet, KONJA POWER, KJ-BESS-125-261L, LFP 314Ah, commercial battery storage Europe, EPC BESS specs"
  }
};

// Auto-register SEO_DATA for all 45 languages with canonical URLs
LANGUAGES.forEach(lang => {
  if (!SEO_DATA[lang.code]) {
    SEO_DATA[lang.code] = {
      title: `KONJA 125kW / 261kWh Liquid-Cooled C&I BESS Cabinet (${lang.code.toUpperCase()}) | EPC & Installer Specs`,
      description: SEO_DATA.en.description,
      keywords: SEO_DATA.en.keywords,
      canonical: lang.url,
      dir: lang.dir
    };
  } else {
    SEO_DATA[lang.code].canonical = lang.url;
    SEO_DATA[lang.code].dir = lang.dir;
  }
});

window.KONJA_LANGUAGES = LANGUAGES;
window.KONJA_SEO_DATA = SEO_DATA;
