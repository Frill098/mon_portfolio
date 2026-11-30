"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "next-themes";
import { CornerDownLeft, Search } from "lucide-react";
import { APP_CONFIG } from "@/lib/constants";
import { personalInfo, socialLinks } from "@/data/personal";

export const OPEN_COMMAND_PALETTE_EVENT = "open-command-palette";

interface PaletteCommand {
  id: string;
  group: "Navigation" | "Actions" | "Liens";
  label: string;
  hint?: string;
  run: () => void;
}

function normalize(text: string): string {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

// Palette de commandes façon éditeur de code : Ctrl + K (ou ⌘ + K) pour l'ouvrir
export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();

  const close = () => setIsOpen(false);

  const commands = useMemo<PaletteCommand[]>(() => {
    const goToSection = (id: string) => {
      if (pathname !== "/") {
        router.push(`/#${id}`);
        return;
      }
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };
    const openExternal = (url: string) => window.open(url, "_blank", "noopener,noreferrer");

    return [
      ...APP_CONFIG.navigation.map((item) => ({
        id: `nav-${item.id}`,
        group: "Navigation" as const,
        label: `Aller à « ${item.label} »`,
        hint: `#${item.id}`,
        run: () => goToSection(item.id),
      })),
      {
        id: "theme",
        group: "Actions",
        label: resolvedTheme === "dark" ? "Passer en mode clair" : "Passer en mode sombre",
        run: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
      },
      {
        id: "cv",
        group: "Actions",
        label: "Télécharger mon CV",
        hint: "PDF",
        run: () => openExternal(personalInfo.cvUrl),
      },
      {
        id: "email",
        group: "Actions",
        label: "Copier mon adresse email",
        hint: APP_CONFIG.site.email,
        run: () => {
          navigator.clipboard?.writeText(APP_CONFIG.site.email).then(
            () => setCopied(true),
            () => openExternal(`mailto:${APP_CONFIG.site.email}`)
          );
        },
      },
      ...socialLinks.map((link) => ({
        id: `link-${link.platform}`,
        group: "Liens" as const,
        label: `Ouvrir ${link.platform === "github" ? "GitHub" : link.platform === "linkedin" ? "LinkedIn" : link.platform}`,
        run: () => openExternal(link.url),
      })),
      {
        id: "legal",
        group: "Liens",
        label: "Mentions légales",
        run: () => router.push("/mentions-legales"),
      },
    ];
  }, [pathname, router, resolvedTheme, setTheme]);

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return commands;
    return commands.filter((c) => normalize(`${c.label} ${c.hint ?? ""} ${c.group}`).includes(q));
  }, [commands, query]);

  const runCommand = (command: PaletteCommand) => {
    command.run();
    if (command.id !== "email") close();
  };

  // Raccourci global et ouverture depuis le bouton flottant
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((open) => !open);
      }
    };
    const onOpen = () => setIsOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_COMMAND_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_COMMAND_PALETTE_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    setQuery("");
    setActiveIndex(0);
    setCopied(false);
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(id);
  }, [isOpen]);

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") close();
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    }
    if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      runCommand(filtered[activeIndex]);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-start justify-center bg-black/50 px-4 pt-[15vh] backdrop-blur-sm"
          onClick={close}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Palette de commandes"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="w-full max-w-lg overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-zinc-200 dark:border-zinc-800 px-4">
              <Search className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => { setQuery(e.target.value); setActiveIndex(0); }}
                onKeyDown={onInputKeyDown}
                placeholder="Tapez une commande ou une section…"
                aria-label="Rechercher une commande"
                className="h-12 w-full bg-transparent font-mono text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 outline-hidden"
              />
              <kbd className="rounded border border-zinc-200 dark:border-zinc-700 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">Échap</kbd>
            </div>

            <ul className="max-h-80 overflow-y-auto p-2" role="listbox">
              {filtered.length === 0 && (
                <li className="px-3 py-6 text-center font-mono text-sm text-zinc-500">
                  command not found: {query}
                </li>
              )}
              {filtered.map((command, index) => {
                const isActive = index === activeIndex;
                const showGroup = index === 0 || filtered[index - 1].group !== command.group;
                const label = command.id === "email" && copied ? "Adresse copiée ✓" : command.label;
                return (
                  <li key={command.id} role="option" aria-selected={isActive}>
                    {showGroup && (
                      <p className="px-3 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
                        {command.group}
                      </p>
                    )}
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => runCommand(command)}
                      className={`flex w-full items-center justify-between gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors ${
                        isActive
                          ? "bg-violet-600 text-white"
                          : "text-zinc-700 dark:text-zinc-300"
                      }`}
                    >
                      <span>{label}</span>
                      <span className={`flex items-center gap-2 font-mono text-xs ${isActive ? "text-violet-100" : "text-zinc-400"}`}>
                        {command.hint}
                        {isActive && <CornerDownLeft className="h-3.5 w-3.5" aria-hidden="true" />}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
