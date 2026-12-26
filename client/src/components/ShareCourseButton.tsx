import { Share2 } from "lucide-react";
import { useState } from "react";

const SHARE_VERSION = "share=20261226-ribbon-v1";

export default function ShareCourseButton({ title, slug }: { title: string; slug: string }) {
  const [copied, setCopied] = useState(false);
  const shareUrl = `https://studylikeapro.art/${slug}/?${SHARE_VERSION}`;

  const shareCourse = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `${title} | Study Like a Pro`,
          text: "Una skill real para el mundo real.",
          url: shareUrl,
        });
      } catch {
        // The user can close the native share sheet without an error state.
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Copiá este enlace para compartir el curso:", shareUrl);
    }
  };

  return (
    <button
      className={`course-share-button course-share-button--icon${copied ? " is-copied" : ""}`}
      type="button"
      onClick={shareCourse}
      aria-label={copied ? "Enlace copiado" : `Compartir ${title}`}
      title={copied ? "Enlace copiado" : "Compartir curso"}
    >
      <Share2 size={16} aria-hidden="true" />
      <span className="sr-only">{copied ? "Copiado" : "Compartir"}</span>
    </button>
  );
}
