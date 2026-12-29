import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import AffiliateDisclosure from "./AffiliateDisclosure";
import "./MetaPixelConsent.css";

const PIXEL_ID = "912907324955977";
const CONSENT_KEY = "slp-meta-ads-consent";

type Consent = "accepted" | "rejected" | null;
type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[][];
  loaded?: boolean;
  version?: string;
};

declare global {
  interface Window {
    fbq?: Fbq;
  }
}

let initialized = false;

function readConsent(): Consent {
  try {
    const choice = window.localStorage.getItem(CONSENT_KEY);
    return choice === "accepted" || choice === "rejected" ? choice : null;
  } catch {
    return null;
  }
}

function enablePixel() {
  if (initialized) return;

  if (!window.fbq) {
    const fbq: Fbq = ((...args: unknown[]) => {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue?.push(args);
    }) as Fbq;
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = "2.0";
    window.fbq = fbq;

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }

  window.fbq?.("init", PIXEL_ID);
  initialized = true;
}

export default function MetaPixelConsent() {
  const { language } = useLanguage();
  const [location] = useLocation();
  const [consent, setConsent] = useState<Consent>(readConsent);
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  useEffect(() => {
    if (consent !== "accepted") return;
    enablePixel();
    // The base pixel runs once; React route changes need their own PageView.
    window.fbq?.("track", "PageView");
  }, [consent, location]);

  function saveConsent(choice: Exclude<Consent, null>) {
    if (choice === "rejected" && consent === "accepted") {
      window.fbq?.("consent", "revoke");
      for (const name of ["_fbp", "_fbc"]) {
        document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax`;
        document.cookie = `${name}=; Max-Age=0; Path=/; Domain=.studylikeapro.art; SameSite=Lax`;
      }
    }
    if (choice === "accepted" && consent === "rejected" && initialized) {
      window.fbq?.("consent", "grant");
    }
    try {
      window.localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Keep this page's choice even if storage is disabled.
    }
    setConsent(choice);
    setPreferencesOpen(false);
  }

  const spanish = language === "es";
  return (
    <>
      {(consent === null || preferencesOpen) && (
        <aside className="slp-consent" aria-label={spanish ? "Preferencias de privacidad" : "Privacy preferences"}>
          <p>
            {spanish
              ? "Queremos ofrecerte una mejor experiencia. Con tu permiso, usamos cookies para entender cómo se usa esta web y mejorar nuestros anuncios."
              : "We want to give you a better experience. With your permission, we use cookies to understand how this website is used and improve our ads."}
          </p>
          <details>
            <summary>{spanish ? "Preferencias" : "Preferences"}</summary>
            <p>
              {spanish
                ? "El píxel de Meta recibe información sobre las páginas que visitás y puede usar cookies para medir nuestros anuncios. Esta web no envía ventas de Hotmart. Guardamos tu elección en este navegador y podés cambiarla aquí cuando quieras. Consultas: skills@hola.studylikeapro.art."
                : "The Meta Pixel receives information about the pages you visit and may use cookies to measure our ads. This website does not send Hotmart sales. Your choice is saved in this browser, and you can change it here at any time. Questions: skills@hola.studylikeapro.art."}
            </p>
          </details>
          <div className="slp-consent-actions">
            <button type="button" onClick={() => saveConsent("rejected")}>{spanish ? "Rechazar" : "Decline"}</button>
            <button type="button" onClick={() => saveConsent("accepted")}>{spanish ? "Aceptar" : "Accept"}</button>
          </div>
        </aside>
      )}
      {consent !== null && !preferencesOpen && (
        <div className="slp-privacy-link-wrap">
          <AffiliateDisclosure />
          <button type="button" className="slp-privacy-button" onClick={() => setPreferencesOpen(true)}>
            {spanish ? "Privacidad" : "Privacy"}
          </button>
        </div>
      )}
    </>
  );
}
