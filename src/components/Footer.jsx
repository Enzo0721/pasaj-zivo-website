import { useLanguage } from "../LanguageContext";

export default function Footer() {
  const { content } = useLanguage();

  return (
    <footer className="section section--brown" style={{ padding: "2.5rem 4rem" }}>
      <div
        className="section-inner"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: "0.85rem",
          letterSpacing: "0.03em",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-heading)",
            letterSpacing: "0.15em",
            fontWeight: 300,
            fontSize: "1rem",
          }}
        >
          {content.footer.text}
        </span>
        <span style={{ color: "var(--color-brown-light)", fontWeight: 300 }}>
          &copy; {new Date().getFullYear()}
        </span>
      </div>
    </footer>
  );
}
