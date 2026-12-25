// Sample clinic details — everything here is INVENTED for a demo site.

// The clinic's one contact number lives here, in a single place.
// The Call and WhatsApp buttons (Step 7) will reuse this same value,
// so we never type the number in two places.
export const clinic = {
  name: "City Care Clinic",
  tagline: "Family clinic in Nagpur",
  phone: "+910000000000", // placeholder — swap for a real TEST number in Step 7
  address: {
    line1: "123 Shivaji Road",
    area: "Dharampeth",
    city: "Nagpur",
    state: "Maharashtra",
    pincode: "440010",
  },
  mapLink: "https://www.google.com/maps/search/?api=1&query=Nagpur",
};

// Weekly timings as a list, one object per day.
// `closed: true` marks a day the clinic is shut (shown clearly on the page).
export const timings = [
  { day: "Monday", open: "9:00 AM", close: "8:00 PM", closed: false },
  { day: "Tuesday", open: "9:00 AM", close: "8:00 PM", closed: false },
  { day: "Wednesday", open: "9:00 AM", close: "8:00 PM", closed: false },
  { day: "Thursday", open: "9:00 AM", close: "8:00 PM", closed: false },
  { day: "Friday", open: "9:00 AM", close: "8:00 PM", closed: false },
  { day: "Saturday", open: "9:00 AM", close: "2:00 PM", closed: false },
  { day: "Sunday", open: "", close: "", closed: true },
];
