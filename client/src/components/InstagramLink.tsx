import { Instagram, Mail } from "lucide-react";

export default function InstagramLink({ compact = false }: { compact?: boolean }) {
  return (
    <a
      className={`site-instagram${compact ? " site-instagram--compact" : ""}`}
      href="https://www.instagram.com/studylikeapro.art/"
      target="_blank"
      rel="noreferrer"
      aria-label="Instagram de Study Like a Pro"
    >
      <Instagram size={compact ? 17 : 20} strokeWidth={1.7} />
      {!compact && <span>Instagram</span>}
    </a>
  );
}

export function ContactLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className="site-social-links" aria-label="Contacto de Study Like a Pro">
      <InstagramLink compact={compact} />
      <a
        className="site-email"
        href="mailto:skills@hola.studylikeapro.art"
        aria-label="Enviar un correo a skills@hola.studylikeapro.art"
        title="skills@hola.studylikeapro.art"
      >
        <Mail size={compact ? 17 : 20} strokeWidth={1.7} />
      </a>
    </div>
  );
}
