import { useLanguage } from "../LanguageContext";
import useReveal from "../useReveal";

export default function Contact() {
  const { content } = useLanguage();
  const c = content.contact;
  const ref = useReveal();

  return (
    <section id="iletisim" className="section section--cream" ref={ref}>
      <div className="contact-layout">
        <div className="contact-col reveal">
          <span className="contact-label">{c.addressTitle}</span>
          <p className="contact-value">{c.address}</p>
        </div>

        <div className="contact-col reveal reveal-delay-1">
          <span className="contact-label">E-posta</span>
          <p className="contact-value">
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
        </div>

        <div className="contact-col reveal reveal-delay-2">
          <span className="contact-label">Instagram</span>
          <p className="contact-value">
            <a
              href="https://www.instagram.com/pasajzivo/"
              target="_blank"
              rel="noopener noreferrer"
            >
              @pasajzivo
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
