import { clinic } from "../data/clinic.js";
import { useLanguage } from "../context/LanguageContext.jsx";

// Short introduction. Text comes from the translation files;
// {clinic} is filled in with the name kept in clinic.js.
function About() {
  const { t } = useLanguage();
  const body = t.aboutBody.replace("{clinic}", clinic.name);

  return (
    <section className="about" id="about">
      <h2>{t.aboutTitle}</h2>
      <p>{body}</p>
    </section>
  );
}

export default About;
