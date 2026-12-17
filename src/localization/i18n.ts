import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './en.json'
import de from './de.json'
import fr from './fr.json'
import ar from './ar.json'
import es from './es.json'
import pt from './pt.json'
import pl from './pl.json'
import ru from './ru.json'
import zh from './zh.json'
import ja from './ja.json'
import ko from './ko.json'
import nl from './nl.json'
import sw from './sw.json'
import fi from './fi.json'
import hu from './hu.json'
import ro from './ro.json'
import it from './it.json'
import hi from './hi.json'
import ur from './ur.json'

const LANGUAGES = {
  en: {
    translation: en
  },
  de: {
    translation: de
  },
  fr: {
    translation: fr
  },
  ar: {
    translation: ar
  },
  es: {
    translation: es
  },
  pt: {
    translation: pt
  },
  pl: {
    translation: pl
  },
  ru: {
    translation: ru
  },
  zh: {
    translation: zh
  },
  ja: {
    translation: ja
  },
  ko: {
    translation: ko
  },
  nl: {
    translation: nl
  },
  sw: {
    translation: sw
  },
  fi: {
    translation: fi
  },
  hu: {
    translation: hu
  },
  ro: {
    translation: ro
  },
  it: {
    translation: it
  },
  hi: {
    translation: hi
  },
  ur: {
    translation: ur
  },
}

i18n.use(initReactI18next).init({
  resources: LANGUAGES,
  fallbackLng: "en",
  defaultNS: ['translation'],
  react: {
    useSuspense: false
  },
  interpolation: {
    escapeValue: false
  }
})

export default i18n
