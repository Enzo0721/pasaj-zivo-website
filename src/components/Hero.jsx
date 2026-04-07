import { useLanguage } from "../LanguageContext";
import "./Hero.css";

export default function Hero() {
  const { content } = useLanguage();

  return (
    <section className="hero">
      <h1 className="hero-title">{content.hero.title}</h1>
      <div className="hero-line" />
      <p className="hero-tagline">{content.hero.tagline}</p>
    </section>
  );
}
