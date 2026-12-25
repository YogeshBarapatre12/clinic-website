import { useState } from "react";
import { rates } from "../data/rates.js";
import { useLanguage } from "../context/LanguageContext.jsx";

// The list of categories that actually exist, taken once from the data.
const categoryKeys = [...new Set(rates.map((rate) => rate.category))];

function RateList() {
  const { lang, t } = useLanguage();

  // Two pieces of state: the search text, and the chosen category.
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  // Filter by search text AND category together.
  const visibleRates = rates.filter((rate) => {
    const name = rate.name[lang].toLowerCase();
    const matchesSearch = name.includes(query.toLowerCase());
    const matchesCategory = category === "all" || rate.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <section className="rates" id="rates">
      <h2>{t.ratesTitle}</h2>

      <div className="rates-controls">
        <input
          type="search"
          className="rates-search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.searchPlaceholder}
          aria-label={t.searchPlaceholder}
        />
        <select
          className="rates-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label={t.colCategory}
        >
          <option value="all">{t.allCategories}</option>
          {categoryKeys.map((key) => (
            <option key={key} value={key}>
              {t.categories[key]}
            </option>
          ))}
        </select>
      </div>

      {visibleRates.length === 0 ? (
        <p className="rates-empty">{t.noResults}</p>
      ) : (
        <table className="rates-table">
          <thead>
            <tr>
              <th>{t.colService}</th>
              <th>{t.colCategory}</th>
              <th>{t.colPrice}</th>
            </tr>
          </thead>
          <tbody>
            {visibleRates.map((rate) => (
              <tr key={rate.id}>
                <td>{rate.name[lang]}</td>
                <td>{t.categories[rate.category]}</td>
                <td>₹{rate.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default RateList;
