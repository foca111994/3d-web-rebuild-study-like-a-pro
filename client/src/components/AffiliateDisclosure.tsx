import { useEffect, useId, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import "./AffiliateDisclosure.css";

export default function AffiliateDisclosure() {
  const { language } = useLanguage();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const spanish = language === "es";

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <aside className="slp-affiliate-disclosure" aria-label={spanish ? "Transparencia sobre cursos" : "Course transparency"}>
      {open && (
        <div id={panelId} className="slp-affiliate-panel">
          <button type="button" className="slp-affiliate-close" onClick={() => { setOpen(false); triggerRef.current?.focus(); }} aria-label={spanish ? "Cerrar aviso" : "Close notice"}>×</button>
          <strong>{spanish ? "Claro y sin vueltas." : "Clear and simple."}</strong>
          <p>{spanish
            ? "Study Like a Pro recomienda cursos de terceros. Algunos enlaces son de afiliados: si comprás a través de ellos, podemos recibir una comisión. El curso y la compra se gestionan en la plataforma del productor."
            : "Study Like a Pro recommends third-party courses. Some links are affiliate links: if you buy through them, we may earn a commission. The course and purchase are handled on the producer’s platform."}</p>
        </div>
      )}
      <button type="button" ref={triggerRef} className="slp-affiliate-trigger" aria-label={spanish ? "Aviso de afiliación: información sobre enlaces de afiliados" : "Affiliate disclosure: information about affiliate links"} aria-expanded={open} aria-controls={open ? panelId : undefined} onClick={() => setOpen(!open)}>
        {spanish ? "Aviso de afiliación" : "Affiliate disclosure"}
      </button>
    </aside>
  );
}
