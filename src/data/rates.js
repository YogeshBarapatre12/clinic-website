// Sample rate list — INVENTED services and prices.
// Each rate has: an id, a category (for filtering later),
// a name in all three languages, and a price in rupees.
// NOTE: Hindi and Marathi text is a DRAFT until a fluent reader checks it.
export const rates = [
  {
    id: "general-consultation",
    category: "consultation",
    name: {
      en: "General consultation",
      hi: "सामान्य परामर्श",
      mr: "सामान्य तपासणी",
    },
    price: 300,
  },
  {
    id: "follow-up",
    category: "consultation",
    name: {
      en: "Follow-up visit",
      hi: "फॉलो-अप विज़िट",
      mr: "फॉलो-अप भेट",
    },
    price: 150,
  },
  {
    id: "bp-check",
    category: "procedure",
    name: {
      en: "Blood pressure check",
      hi: "रक्तचाप जाँच",
      mr: "रक्तदाब तपासणी",
    },
    price: 100,
  },
  {
    id: "small-dressing",
    category: "procedure",
    name: {
      en: "Small dressing",
      hi: "छोटी ड्रेसिंग",
      mr: "लहान ड्रेसिंग",
    },
    price: 200,
  },
  {
    id: "ecg",
    category: "diagnostic",
    name: {
      en: "ECG",
      hi: "ईसीजी",
      mr: "ईसीजी",
    },
    price: 400,
  },
];
