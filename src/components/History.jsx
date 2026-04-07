import { useLanguage } from "../LanguageContext";
import useReveal from "../useReveal";

export default function History() {
  const { content } = useLanguage();
  const ref = useReveal();

  return (
    <section id="tarih" className="section section--cream-dark" ref={ref}>
      <div className="section-inner">
        <h2 className="section-title reveal">{content.history.title}</h2>
        <p className="section-text reveal reveal-delay-1">{content.history.p1}</p>
        <div className="section-divider reveal reveal-delay-2" />
        <p className="section-text reveal reveal-delay-3">{content.history.p2}</p>
      </div>
    </section>
  );
}
