import { useLanguage } from "../LanguageContext";
import useReveal from "../useReveal";

export default function Offerings() {
  const { content } = useLanguage();
  const ref = useReveal();

  return (
    <section id="sundukları" className="section section--cream-dark" ref={ref}>
      <div className="section-inner">
        <h2 className="section-title reveal">{content.offerings.title}</h2>
        <div className="cards-grid">
          {content.offerings.items.map((item, i) => (
            <div className={`card reveal reveal-delay-${(i % 4) + 1}`} key={item.title}>
              <h3 className="card-title">{item.title}</h3>
              <p className="card-text">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
