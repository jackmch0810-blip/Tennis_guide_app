import en from "../../app/i18n/locales/en.json";
import de from "../../app/i18n/locales/de.json";
import sk from "../../app/i18n/locales/sk.json";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import i18next from "i18next";

const resources = {
  en: {
    translation: en,
  },
  de: {
    translation: de,
  },
  sk: { translation: sk },
};

i18n.use(initReactI18next).init({
  debug: true,
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
  resources,
  // ...
});

export default i18next;
