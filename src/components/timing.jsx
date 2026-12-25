import { timings } from "../data/clinic.js";
import { useLanguage } from "../context/LanguageContext.jsx";

// Weekly timings, one row per day. Day names and the word "Closed"
// come from the translation files; the times themselves are data.
function Timings() {
  const { t } = useLanguage();

  return (
    <section className="timings" id="timings">
      <h2>{t.timingsTitle}</h2>
      <ul className="timings-list">
        {timings.map((day) => (
          <li key={day.day} className="timings-row">
            <span className="timings-day">{t.days[day.day]}</span>
            <span className="timings-hours">
              {day.closed ? t.closedLabel : `${day.open} - ${day.close}`}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Timings;
