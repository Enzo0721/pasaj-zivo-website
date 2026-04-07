import { useEffect, useRef } from "react";
import { useLanguage } from "./LanguageContext";

export default function useReveal() {
  const ref = useRef(null);
  const { lang } = useLanguage();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = el.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [lang]);

  return ref;
}
