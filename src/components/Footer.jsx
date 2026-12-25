import { clinic } from "../data/clinic.js";
import { useLanguage } from "../context/LanguageContext.jsx";

// Bottom of the page: the required "Sample website" notice + contact.
function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="site-footer">
      <p className="sample-notice">{t.footerSample}</p>
      <p className="footer-clinic">{clinic.name}</p>
      <p className="footer-phone">
        {t.footerPhone}: {clinic.phone}
      </p>
    </footer>
  );
}

export default Footer;
