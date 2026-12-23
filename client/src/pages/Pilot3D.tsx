/* Style direction: Study Like a Pro — inventario 3D horizontal, mobile first y progresivo. */
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ProgressiveInventoryObject, { preloadInventoryModel } from "@/components/ProgressiveInventoryObject";
import { canPrefetchModel, scheduleModelWarmup, MOBILE_SCENE_QUERY } from "@/lib/inventoryLoading";
import { ContactLinks } from "@/components/InstagramLink";
import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/contexts/LanguageContext";
import ThemeToggle from "@/components/ThemeToggle";

const TEXT_SWAP_DURATION = 150;

function TextSwap({ text, as }: { text: string; as: "h1" | "small" }) {
  const [displayedText, setDisplayedText] = useState(text);
  const [phase, setPhase] = useState<"idle" | "exit" | "enter">("idle");

  useEffect(() => {
    if (text === displayedText) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplayedText(text);
      setPhase("idle");
      return;
    }

    setPhase("exit");
    let frame = 0;
    const timer = window.setTimeout(() => {
      setDisplayedText(text);
      setPhase("enter");
      frame = window.requestAnimationFrame(() => {
        frame = window.requestAnimationFrame(() => setPhase("idle"));
      });
    }, TEXT_SWAP_DURATION);

    return () => {
      window.clearTimeout(timer);
      window.cancelAnimationFrame(frame);
    };
  }, [text]);

  const className = `t-text-swap${phase === "exit" ? " is-exit" : phase === "enter" ? " is-enter-start" : ""}`;
  return as === "h1"
    ? <h1 className={className}>{displayedText}</h1>
    : <small className={className}>{displayedText}</small>;
}

const inventory = [
  { number: "01", title: "Recursos gratuitos", subtitle: "Free Resources", short: "Free Resources", description: "Plantillas, guías y herramientas gratuitas para estudiar mejor, organizarte y pasar a la acción.", model: "/models/production/free-resources.glb", preview: "/models/previews/free-resources-transparent.webp", size: 3.12 },
  { number: "02", title: "Cursos", subtitle: "Courses", short: "Courses", description: "No necesitás otra pestaña abierta. Necesitás una skill que te sirva, una ruta clara y cero humo.", model: "/models/production/students-pair.glb", preview: "/models/previews/students-pair-transparent.webp", size: 3.36 },
  { number: "03", title: "Empezá Pro", subtitle: "Start Smart", short: "Start Smart", description: "Elige una dirección, practica con criterio y empieza a usarla de verdad.", model: "/models/production/start-smart.glb", preview: "/models/previews/start-smart-transparent.webp", size: 3.58 },
  { number: "04", title: "Ninja Mode", subtitle: "War Mode", short: "Ninja Mode", description: "Entrá en flow, afiná la técnica y dominá la herramienta hasta que parezca que siempre supiste usarla.", model: "/models/production/ninja-mode.glb", preview: "/models/previews/ninja-mode-transparent.webp", size: 3.58 },
] as const;

function canPrefetch() {
  const connection = (navigator as Navigator & { connection?: { effectiveType?: string; saveData?: boolean } }).connection;
  return canPrefetchModel(connection);
}

const inventoryRoutes = ["/free-resources", "/courses", "/start-smart", "/ninja-mode"] as const;

const inventoryEnglish = [
  "Free templates, guides and tools to study better, get organized and take action.",
  "You don't need another open tab. You need a useful skill, a clear path and zero noise.",
  "Choose a direction, practise with purpose and start using it for real.",
  "Get into flow, sharpen your technique and master the tool until it feels natural.",
] as const;

export default function Pilot3D() {
  const { language } = useLanguage();
  const [mobile, setMobile] = useState(() => window.matchMedia(MOBILE_SCENE_QUERY).matches);
  const [enabled, setEnabled] = useState(false);
  const [loadedModel, setLoadedModel] = useState("");
  const [neighborsEnabled, setNeighborsEnabled] = useState(false);
  const [nextReady, setNextReady] = useState(false);
  const [active, setActive] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const touchStart = useRef<{ x: number; y: number; canNavigate: boolean } | null>(null);
  const lastTouchEndAt = useRef(0);
  const objectPointerStart = useRef<{ x: number; y: number } | null>(null);
  const objectWasDragged = useRef(false);
  const current = inventory[activeIndex];
  const total = String(inventory.length).padStart(2, "0");
  const previous = inventory[(activeIndex - 1 + inventory.length) % inventory.length];
  const next = inventory[(activeIndex + 1) % inventory.length];
  const previousLabel = language === "en" ? previous.short : previous.title;
  const nextLabel = language === "en" ? next.short : next.title;
  const displayTitle = language === "en" && current.subtitle ? current.subtitle : current.title;
  const displaySubtitle = language === "en" ? current.title : current.subtitle;

  const move = (direction: number) => {
    setDirection(direction >= 0 ? 1 : -1);
    setActiveIndex((value) => (value + direction + inventory.length) % inventory.length);
    setActive(true);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.target instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName)) return;
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const media = window.matchMedia(MOBILE_SCENE_QUERY);
    const resize = () => setMobile(media.matches);
    media.addEventListener("change", resize);
    resize();
    // Let the lightweight poster and navigation paint before importing WebGL.
    const timer = window.setTimeout(() => { if (canPrefetch()) setEnabled(true); }, 200);
    return () => { media.removeEventListener("change", resize); window.clearTimeout(timer); };
  }, []);

  // Only the next model, 2.5s AFTER the active model is ready, on an eligible connection.
  useEffect(() => {
    setNeighborsEnabled(false);
    setNextReady(false);
    if (loadedModel !== current.model || !canPrefetch()) return;
    return scheduleModelWarmup(() => {
      void preloadInventoryModel(next.model).catch(() => {});
      setNeighborsEnabled(true);
    }, () => (navigator as Navigator & { connection?: { effectiveType?: string; saveData?: boolean } }).connection, () => !document.hidden);
  }, [loadedModel, current.model, next.model]);

  const onTouchStart = (event: React.TouchEvent) => {
    const target = event.target as HTMLElement;
    const touch = event.touches[0];
    if (!touch) return;
    touchStart.current = {
      x: touch.clientX,
      y: touch.clientY,
      canNavigate: !target.closest(".pilot-active-slot, .pilot-controls, a, button:not(.pilot-neighbor)"),
    };
  };
  const onTouchEnd = (event: React.TouchEvent) => {
    const start = touchStart.current;
    const touch = event.changedTouches[0];
    if (!start || !touch) return;
    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    lastTouchEndAt.current = Date.now();
    const isHorizontalSwipe = Math.abs(deltaX) > 42 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25;
    if (start.canNavigate && isHorizontalSwipe) {
      move(deltaX < 0 ? 1 : -1);
    }
    touchStart.current = null;
  };
  const onTouchCancel = () => { touchStart.current = null; };

  const onObjectPointerDown = (event: React.PointerEvent) => {
    objectPointerStart.current = { x: event.clientX, y: event.clientY };
    objectWasDragged.current = false;
  };

  const onObjectPointerMove = (event: React.PointerEvent) => {
    if (!objectPointerStart.current) return;
    const distance = Math.hypot(
      event.clientX - objectPointerStart.current.x,
      event.clientY - objectPointerStart.current.y,
    );
    if (distance > 8) objectWasDragged.current = true;
  };

  const onObjectPointerUp = () => {
    objectPointerStart.current = null;
  };

  return (
    <main className="pilot-page">
      <header className="pilot-header">
        <a href="/" className="pilot-brand" aria-label="Volver a Study Like a Pro"><img src="/brand/study-like-a-pro-sky.png" alt="Study Like a Pro" /></a>
        <ThemeToggle />
        <div className="pilot-header-language"><LanguageToggle /></div>
      </header>

      <section className="pilot-stage" data-object={current.number} aria-label={language === "en" ? `Item ${current.number}: ${displayTitle}` : `Objeto ${current.number}: ${displayTitle}`} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} onTouchCancel={onTouchCancel}>
        <div className="pilot-object-heading">
          <span>{current.number} / {total}</span>
          <TextSwap as="h1" text={displayTitle} />
          {displaySubtitle && <TextSwap as="small" text={displaySubtitle} />}
        </div>
        <div className="pilot-neighbors">
          <button type="button" className="pilot-neighbor pilot-neighbor--previous" onClick={() => {
            if (Date.now() - lastTouchEndAt.current < 750) return;
            move(-1);
          }} aria-label={language === "en" ? `Go to ${previousLabel}` : `Ir a ${previousLabel}`} data-direction-label={language === "en" ? "Previous" : "Anterior"}>
            <ProgressiveInventoryObject key={previous.model} active={active} enabled={!mobile && canPrefetch() && neighborsEnabled && nextReady} label={language === "en" ? `Preview of ${previousLabel}` : `Vista previa de ${previousLabel}`} modelSize={previous.size} preview url={previous.model} poster={previous.preview} />
            <span>{previous.number} · {previous.short}</span>
          </button>
          <button type="button" className="pilot-neighbor pilot-neighbor--next" onClick={() => {
            if (Date.now() - lastTouchEndAt.current < 750) return;
            move(1);
          }} aria-label={language === "en" ? `Go to ${nextLabel}` : `Ir a ${nextLabel}`} data-direction-label={language === "en" ? "Next" : "Siguiente"}>
            <ProgressiveInventoryObject key={next.model} active={active} enabled={!mobile && canPrefetch() && neighborsEnabled} onReady={() => setNextReady(true)} label={language === "en" ? `Preview of ${nextLabel}` : `Vista previa de ${nextLabel}`} modelSize={next.size} preview url={next.model} poster={next.preview} />
            <span>{next.number} · {next.short}</span>
          </button>
        </div>
        <div
          key={current.number}
          className={`pilot-active-slot pilot-active-slot--${direction > 0 ? "forward" : "back"} is-clickable`}
          onClick={() => {
            if (objectWasDragged.current) {
              objectWasDragged.current = false;
              return;
            }
            window.location.href = inventoryRoutes[activeIndex];
          }}
          onPointerDown={onObjectPointerDown}
          onPointerMove={onObjectPointerMove}
          onPointerUp={onObjectPointerUp}
          onPointerCancel={onObjectPointerUp}
          role="link"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") window.location.href = inventoryRoutes[activeIndex];
          }}
          aria-label={`Abrir ${current.title}. Arrastrá para explorar el modelo en 3D.`}
        >
          <ProgressiveInventoryObject active={active} enabled={enabled} onReady={() => setLoadedModel(current.model)} label={`Modelo 3D de ${current.title}`} modelSize={current.size} url={current.model} poster={current.preview} />
        </div>
        <div className="pilot-controls">
          <button type="button" onClick={() => move(-1)} aria-label="Objeto anterior"><ArrowLeft size={16} /></button>
          <button type="button" className="pilot-toggle" onClick={() => { if (!enabled) setEnabled(true); else setActive((value) => !value); }} aria-pressed={enabled && active}>{!enabled ? "ACTIVAR 3D" : active ? "PAUSE" : "PLAY"}</button>
          <button type="button" onClick={() => move(1)} aria-label="Siguiente objeto"><ArrowRight size={16} /></button>
        </div>
        <div className="pilot-inventory-dots" aria-label={`Objeto ${activeIndex + 1} de ${inventory.length}`}>{inventory.map((item, index) => <i className={index === activeIndex ? "is-active" : ""} key={item.number} />)}</div>
      </section>

      <footer className="pilot-footer">
        <p className="pilot-footer-description">{language === "en" ? inventoryEnglish[activeIndex] : current.description}</p>
        <div className="pilot-footer-mobile-copy">
          <p className="pilot-footer-short">{language === "en" ? "Clarity, no noise" : "Claridad sin humo"}</p>
        </div>
        <ContactLinks compact />
        <a href="/" className="pilot-link pilot-link-desktop">{language === "en" ? "Back to inventory" : "Volver al inventario"} <ArrowUpRight size={14} /></a>
        <a href="/" className="pilot-link pilot-link-mobile">Skills? Get 'Em <ArrowUpRight size={14} /></a>
      </footer>
    </main>
  );
}
