import { useState } from "react";
import { clinic } from "../data/clinic.js";
import { useLanguage } from "../context/LanguageContext.jsx";

// wa.me needs digits only (no + or spaces). Built once from the single
// phone number in clinic.js.
const whatsappNumber = clinic.phone.replace(/\D/g, "");

// Today's date as YYYY-MM-DD (local), used to block past dates.
function todayString() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function AppointmentForm() {
  const { t } = useLanguage();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [errors, setErrors] = useState({});

  const today = todayString();

  // Check the three required rules: name filled, phone is 10 digits,
  // date is not in the past. (We never ask about illness or symptoms.)
  function validate() {
    const next = {};
    if (name.trim() === "") next.name = t.errName;
    if (!/^\d{10}$/.test(phone.trim())) next.phone = t.errPhone;
    if (date === "" || date < today) next.date = t.errDate;
    return next;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return; // stop if anything is wrong

    const intro = t.waIntro.replace("{clinic}", clinic.name);
    const message =
      `${intro}\n` +
      `${t.waName}: ${name}\n` +
      `${t.waPhone}: ${phone}\n` +
      `${t.waDate}: ${date}\n` +
      `${t.waTime}: ${time}`;

    // The ONLY thing submit does: open WhatsApp with a ready-made message.
    // Nothing is saved or sent anywhere else.
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section className="appointment" id="appointment">
      <h2>{t.appointmentTitle}</h2>
      <form className="appointment-form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="appt-name">{t.labelName}</label>
          <input
            id="appt-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "appt-name-error" : undefined}
          />
          {errors.name && (
            <span id="appt-name-error" className="field-error">
              {errors.name}
            </span>
          )}
        </div>

        <div className="field">
          <label htmlFor="appt-phone">{t.labelPhone}</label>
          <input
            id="appt-phone"
            type="tel"
            inputMode="numeric"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "appt-phone-error" : undefined}
          />
          {errors.phone && (
            <span id="appt-phone-error" className="field-error">
              {errors.phone}
            </span>
          )}
        </div>

        <div className="field">
          <label htmlFor="appt-date">{t.labelDate}</label>
          <input
            id="appt-date"
            type="date"
            min={today}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? "appt-date-error" : undefined}
          />
          {errors.date && (
            <span id="appt-date-error" className="field-error">
              {errors.date}
            </span>
          )}
        </div>

        <div className="field">
          <label htmlFor="appt-time">{t.labelTime}</label>
          <input
            id="appt-time"
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
        </div>

        <button type="submit" className="appointment-submit">
          {t.submitBtn}
        </button>
      </form>
    </section>
  );
}

export default AppointmentForm;
