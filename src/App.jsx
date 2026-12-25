import { LanguageProvider } from "./context/LanguageContext.jsx";
import Header from "./components/Header.jsx";
import About from "./components/About.jsx";
import Doctors from "./components/Doctors.jsx";
import Timings from "./components/timing.jsx";
import RateList from "./components/RateList.jsx";
import AppointmentForm from "./components/AppointmentForm.jsx";
import Location from "./components/Location.jsx";
import Footer from "./components/Footer.jsx";
import "./App.css";

// LanguageProvider wraps everything so every section can read the
// current language. Sections appear in the order from the plan.
function App() {
  return (
    <LanguageProvider>
      <Header />
      <main className="page">
        <About />
        <Doctors />
        <Timings />
        <RateList />
        <AppointmentForm />
        <Location />
      </main>
      <Footer />
    </LanguageProvider>
  );
}

export default App;
