import dictionaries from './translations.json' with {type:'json'};
export const languages = [
  {
    "code": "en",
    "name": "English",
    "label": "Change language",
    "social": "en_GB"
  },
  {
    "code": "it",
    "name": "Italiano",
    "label": "Cambia lingua",
    "social": "it_IT"
  },
  {
    "code": "fr",
    "name": "Français",
    "label": "Changer de langue",
    "social": "fr_FR"
  },
  {
    "code": "pt",
    "name": "Português",
    "label": "Mudar idioma",
    "social": "pt_PT"
  },
  {
    "code": "es",
    "name": "Español",
    "label": "Cambiar idioma",
    "social": "es_ES"
  },
  {
    "code": "de",
    "name": "Deutsch",
    "label": "Sprache ändern",
    "social": "de_DE"
  },
  {
    "code": "nl",
    "name": "Nederlands",
    "label": "Taal wijzigen",
    "social": "nl_NL"
  },
  {
    "code": "zh",
    "name": "简体中文",
    "label": "切换语言",
    "social": "zh_CN"
  },
  {
    "code": "ja",
    "name": "日本語",
    "label": "言語を変更",
    "social": "ja_JP"
  },
  {
    "code": "ru",
    "name": "Русский",
    "label": "Изменить язык",
    "social": "ru_RU"
  },
  {
    "code": "fil",
    "name": "Filipino",
    "label": "Palitan ang wika",
    "social": "fil_PH"
  },
  {
    "code": "sv",
    "name": "Svenska",
    "label": "Byt språk",
    "social": "sv_SE"
  }
] as const;
export type Language = (typeof languages)[number]['code'];
export function isLanguage(value: unknown): value is Language {
  return languages.some(l => l.code === value);
}
export function safeLanguage(value: unknown): Language {
  return isLanguage(value) ? value : value === 'Italiano' ? 'it' : 'en';
}

export type Locale = Language;
export const isLocale = isLanguage;
export const asLocale = safeLanguage;
const messages:Partial<Record<Locale,Record<string,string>>> = dictionaries;
export function text(locale: Locale, english: string, italian: string) {
  if(locale==='it')return italian;
  const value = messages[locale]?.[english.trim()];
  return typeof value==='string'?english.replace(english.trim(),()=>value):english;
}
export function localePath(href: string, locale: Locale): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const segment = href.slice(1).split(/[/?#]/)[0];
  const stripped = isLocale(segment) ? href.slice(1+segment.length) || "/" : href;
  const bare = /^[?#]/.test(stripped) ? '/'+stripped : stripped;
  if (locale === "en") return bare;
  return '/'+locale+(bare==="/" ? "" : /^\/[?#]/.test(bare)?bare.slice(1):bare);
}
export function pageAlternates(path: string, locale: Locale = "en") {
  return { canonical: localePath(path, locale), languages: { ...Object.fromEntries(languages.map(({code})=>[code,localePath(path,code)])), "x-default": localePath(path, "en") } };
}

const italianTags: Record<string, string> = {
  "Paintbox Purrs": "Fusa a colori", "Purr in One Hue": "Fusa in un solo colore",
  "Nap committee": "Comitato dei pisolini", "Little lookouts": "Piccoli curiosi",
  "Tiny mischief": "Piccole monellerie", "Quiet company": "Compagnia discreta",
  "Treasure keepers": "Custodi dei tesori", "Stretch club": "Club degli stiracchiamenti",
  "Cosy gatherings": "Coccole in compagnia", "Good-luck greeters": "Benvenuti portafortuna",
};
export function tagName(tag: string, locale: Locale) { return text(locale,tag,italianTags[tag]??tag); }

const italianErrors: Record<string, string> = {
  "Let us know what to call you.": "Dicci come ti chiami.",
  "Please keep your name to 100 characters.": "Il nome può contenere al massimo 100 caratteri.",
  "Please keep your name under 100 characters.": "Il nome può contenere al massimo 100 caratteri.",
  "Add a complete email address, like you@example.com.": "Inserisci un indirizzo email completo, per esempio nome@esempio.it.",
  "Add a phone number with 7–15 digits, including your country code.": "Inserisci un numero di telefono da 7 a 15 cifre, incluso il prefisso internazionale.",
  "Choose what you’d like to chat about.": "Scegli di cosa vorresti parlare.",
  "Please keep the organization name to 150 characters.": "Il nome dell’organizzazione può contenere al massimo 150 caratteri.",
  "Add a little note so we know how to help.": "Scrivi un piccolo messaggio: ci aiuterà a capire come accompagnarti.",
  "Please keep your note to 3,000 characters.": "Il messaggio può contenere al massimo 3.000 caratteri.",
  "Tell us which country your pieces would travel to.": "Dicci in quale Paese arriveranno le tue creazioni.",
  "Please use a country name under 100 characters.": "Il nome del Paese può contenere al massimo 100 caratteri.",
  "Add your city or region so we can estimate delivery.": "Indica la città o la regione per aiutarci a stimare la spedizione.",
  "Please keep the city or region under 120 characters.": "La città o la regione può contenere al massimo 120 caratteri.",
  "Please keep the postal code under 32 characters.": "Il codice postale può contenere al massimo 32 caratteri.",
  "Please keep your note under 2,000 characters.": "Il messaggio può contenere al massimo 2.000 caratteri.",
  "Choose a valid calendar date.": "Scegli una data valida.",
  "Choose today or a future date. We’ll confirm what is possible.": "Scegli oggi o una data futura. Ti confermeremo cosa è possibile.",
  "Your browser couldn’t save this basket. Keep this tab open to retain your selections.": "Il browser non ha potuto salvare la selezione. Tieni aperta questa scheda per conservarla.",
};
export function translateError(message: string, locale: Locale) { return text(locale,message,italianErrors[message]??message); }
