import { doctors } from "../data/doctors.js";
import { useLanguage } from "../context/LanguageContext.jsx";

// Shows the list of doctors from doctors.js.
// Only the labels translate; names/qualifications are data.
function Doctors() {
  const { t } = useLanguage();

  return (
    <section className="doctors" id="doctors">
      <h2>{t.doctorsTitle}</h2>
      <ul className="doctor-list">
        {doctors.map((doc) => (
          <li key={doc.id} className="doctor-card">
            <h3 className="doctor-name">{doc.name}</h3>
            <p className="doctor-qualification">{doc.qualification}</p>
            <p className="doctor-speciality">{doc.speciality}</p>
            <p className="doctor-reg">
              {t.regLabel}: {doc.registrationNumber}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Doctors;
