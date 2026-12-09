import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import enTranslation from "../../public/locales/en.json";

const SUPPORTED_LANGS = ["en"];
const RTL_LANGS = [];

  function applyDocumentDirection() {
    if (typeof document === "undefined") return;
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
  }

  i18n
    .use(initReactI18next)
    .init({
      lng: "en",
      fallbackLng: "en",
      supportedLngs: SUPPORTED_LANGS,
      keySeparator: false,
      nsSeparator: false,
      resources: {
        en: { translation: enTranslation },
      },
      interpolation: {
        escapeValue: false,
      },
      react: {
        useSuspense: false,
      },
    });

  applyDocumentDirection();

  /* Apply immediately if language is already resolved */
  if (i18n.language) {
    applyDocumentDirection(i18n.language);
  }

  export { SUPPORTED_LANGS, RTL_LANGS };
  export default i18n;
