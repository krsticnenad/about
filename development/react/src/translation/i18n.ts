// src/i18n.js
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import namespaces from "./namespaces";
import resources from "./resources";
import LanguageDetector from "i18next-browser-languagedetector";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: resources,
    fallbackLng: "sr-Cyrl",
    supportedLngs: ["sr-Cyrl", "sr-Latn"],
    ns: namespaces,
    defaultNS: "common",
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
    },
  });

export default i18n;
