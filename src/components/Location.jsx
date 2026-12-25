import { clinic } from "../data/clinic.js";
import { useLanguage } from "../context/LanguageContext.jsx";

// Clinic address + a map link and a call button.
// The tel: link is built from the single phone number in clinic.js.
function Location() {
  const { t } = useLanguage();
  const { address } = clinic;
  const telHref = "tel:" + clinic.phone.replace(/\s/g, "");

  return (
    <section className="location" id="location">
      <h2>{t.locationTitle}</h2>
      <address className="clinic-address">
        {address.line1}, {address.area}
        <br />
        {address.city}, {address.state} - {address.pincode}
      </address>
      <div className="location-actions">
        <a
          className="btn btn-primary"
          href={clinic.mapLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.openMaps}
        </a>
        <a className="btn btn-outline" href={telHref}>
          {t.callNow}
        </a>
      </div>
    </section>
  );
}

export default Location;
