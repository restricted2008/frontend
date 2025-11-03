import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

// Import translations
import en from '../features/localization/locales/en.json'
import hi from '../features/localization/locales/hi.json'
import ta from '../features/localization/locales/ta.json'
import te from '../features/localization/locales/te.json'
import kn from '../features/localization/locales/kn.json'
import mr from '../features/localization/locales/mr.json'
import gu from '../features/localization/locales/gu.json'
import pa from '../features/localization/locales/pa.json'
import bn from '../features/localization/locales/bn.json'
import or from '../features/localization/locales/or.json'
import as from '../features/localization/locales/as.json'
import ml from '../features/localization/locales/ml.json'
import ur from '../features/localization/locales/ur.json'

const resources = {
  en: { translation: en },
  hi: { translation: hi },
  ta: { translation: ta },
  te: { translation: te },
  kn: { translation: kn },
  mr: { translation: mr },
  gu: { translation: gu },
  pa: { translation: pa },
  bn: { translation: bn },
  or: { translation: or },
  as: { translation: as },
  ml: { translation: ml },
  ur: { translation: ur }
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: false,
    interpolation: {
      escapeValue: false
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage']
    }
  })

export default i18n

