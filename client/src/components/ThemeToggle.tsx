import { Moon, Sun } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme, type ThemeMode } from "@/contexts/ThemeContext";

const modes: ThemeMode[] = ["system", "light", "dark"];

export default function ThemeToggle() {
  const { mode, setMode } = useTheme();
  const { language } = useLanguage();
  const labels = language === "en" ? ["Automatic theme", "Light theme", "Dark theme"] : ["Tema automático", "Tema claro", "Tema oscuro"];

  return (
    <div className="theme-toggle" role="group" aria-label={language === "en" ? "Appearance" : "Apariencia"}>
      {modes.map((option, index) => (
        <button type="button" key={option} onClick={() => setMode(option)} aria-label={labels[index]} title={labels[index]} aria-pressed={mode === option}>
          {option === "system" ? <span aria-hidden="true">A</span> : option === "light" ? <Sun size={14} aria-hidden="true" /> : <Moon size={14} aria-hidden="true" />}
        </button>
      ))}
    </div>
  );
}
