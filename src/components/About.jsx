import { useLanguage } from "../LanguageContext";
import useReveal from "../useReveal";

export default function About() {
  const { content } = useLanguage();
  const a = content.about;
  const ref = useReveal();

  return (
    <section id="hakkinda" className="section section--cream" ref={ref}>
      <div className="section-inner">
        <h2 className="section-title reveal">{a.title}</h2>
        <p className="section-text reveal reveal-delay-1">{a.intro}</p>

        <div className="section-divider reveal reveal-delay-2" />

        <h3 className="section-subtitle reveal">{a.historyTitle}</h3>
        <p className="section-text reveal reveal-delay-1">{a.historyP1}</p>
        <p className="section-text reveal reveal-delay-2">{a.historyP2}</p>

        <div className="section-divider reveal" />

        <h3 className="section-subtitle reveal">{a.todayTitle}</h3>
        <p className="section-text reveal reveal-delay-1">{a.todayP1}</p>
        <p className="section-text reveal reveal-delay-2">{a.todayP2}</p>

        <div className="section-divider reveal" />

        <h3 className="section-subtitle reveal">{a.offeringsTitle}</h3>
        <div className="cards-grid">
          {a.offerings.map((item, i) => (
            <div className={`card reveal reveal-delay-${(i % 4) + 1}`} key={item.title}>
              <h4 className="card-title">{item.title}</h4>
              <p className="card-text">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
