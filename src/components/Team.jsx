import { useLanguage } from "../LanguageContext";
import useReveal from "../useReveal";

export default function Team() {
  const { content } = useLanguage();
  const ref = useReveal();

  return (
    <section id="ekip" className="section section--cream-dark" ref={ref}>
      <div className="section-inner">
        <h2 className="section-title reveal">{content.team.title}</h2>
        <div className="cards-grid">
          {content.team.members.map((m, i) => (
            <div className={`card reveal reveal-delay-${i + 1}`} key={m.name}>
              <h3 className="card-title">{m.name}</h3>
              <p className="card-role">{m.role}</p>
              <p className="card-text">{m.bio}</p>
            </div>
          ))}
        </div>
        <div className="partners reveal reveal-delay-4">
          <p className="partners-label">{content.team.partnersTitle}</p>
          <p className="partners-name">{content.team.partners}</p>
        </div>
      </div>
    </section>
  );
}
