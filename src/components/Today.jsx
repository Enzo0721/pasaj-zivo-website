import { useLanguage } from "../LanguageContext";
import useReveal from "../useReveal";

export default function Today() {
  const { content } = useLanguage();
  const ref = useReveal();

  return (
    <section id="bugun" className="section section--cream" ref={ref}>
      <div className="section-inner">
        <h2 className="section-title reveal">{content.today.title}</h2>
        <p className="section-text reveal reveal-delay-1">{content.today.p1}</p>
        <div className="section-divider reveal reveal-delay-2" />
        <p className="section-text reveal reveal-delay-3">{content.today.p2}</p>
      </div>
    </section>
  );
}
