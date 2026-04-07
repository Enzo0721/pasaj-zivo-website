import { useLanguage } from "../LanguageContext";
import useReveal from "../useReveal";

export default function Upcoming() {
  const { content } = useLanguage();
  const u = content.upcoming;
  const ref = useReveal();

  return (
    <section id="yaklasan" className="section section--cream-dark" ref={ref}>
      <div className="section-inner">
        <h2 className="section-title reveal">{u.title}</h2>
        {u.items.length === 0 ? (
          <p className="section-text reveal reveal-delay-1">{u.empty}</p>
        ) : (
          <div className="cards-grid">
            {u.items.map((item, i) => (
              <div className={`card reveal reveal-delay-${(i % 4) + 1}`} key={i}>
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{
                      width: "100%",
                      marginBottom: "1rem",
                      display: "block",
                    }}
                  />
                )}
                <h3 className="card-title">{item.title}</h3>
                {item.date && (
                  <p className="card-role">{item.date}</p>
                )}
                <p className="card-text">{item.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
