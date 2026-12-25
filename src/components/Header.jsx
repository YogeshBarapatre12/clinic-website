import { clinic } from "../data/clinic.js";
import { useLanguage } from "../context/LanguageContext.jsx";
import { translations, languageOrder } from "../translations/index.js";

// Top of the page: clinic name (from data) + tagline (from translations)
// + the language switch buttons.
function Header() {
  const { lang, setLang, t } = useLanguage();

  return (
    <header className="site-header">
      <div className="brand-bar">
        <div className="brand">
          <span className="brand-name">{clinic.name}</span>
          <span className="brand-tagline">{t.tagline}</span>
        </div>

        <div className="lang-switch" role="group" aria-label="Choose language">
          {languageOrder.map((code) => (
            <button
              key={code}
              type="button"
              className={"lang-btn" + (code === lang ? " is-active" : "")}
              aria-pressed={code === lang}
              onClick={() => setLang(code)}
            >
              {translations[code].langName}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}

export default Header;
