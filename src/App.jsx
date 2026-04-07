import { LanguageProvider } from "./LanguageContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Space from "./components/Space";
import Upcoming from "./components/Upcoming";
import Events from "./components/Events";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";
import "./components/Section.css";

export default function App() {
  return (
    <LanguageProvider>
      <Navbar />
      <Hero />
      <About />
      <Space />
      <Upcoming />
      <Events />
      <Contact />
      <Footer />
    </LanguageProvider>
  );
}
