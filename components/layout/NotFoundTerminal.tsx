"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Command, Home } from "lucide-react";
import { OPEN_COMMAND_PALETTE_EVENT } from "@/components/layout/CommandPalette";
import { SPRING_EASE } from "@/lib/constants";

const LINE_DELAY_S = 0.35;

// Page 404 façon terminal : la commande échoue, puis propose des sorties
export function NotFoundTerminal() {
  const pathname = usePathname() || "/inconnu";

  const lines = [
    { prompt: true, text: `cd ${pathname}` },
    { prompt: false, text: `bash: cd: ${pathname}: No such file or directory`, tone: "error" },
    { prompt: true, text: "git log --oneline -- page" },
    { prompt: false, text: "fatal: cette page n'a jamais été commitée", tone: "error" },
    { prompt: true, text: "suggest --fix" },
    { prompt: false, text: "→ cd ~           # retour à l'accueil", tone: "hint" },
    { prompt: false, text: "→ Ctrl + K       # chercher une section", tone: "hint" },
  ] as const;

  const toneCls = (tone?: string) =>
    tone === "error"
      ? "text-red-500 dark:text-red-400"
      : tone === "hint"
        ? "text-emerald-600 dark:text-emerald-400"
        : "text-zinc-800 dark:text-zinc-200";

  return (
    <main className="min-h-screen grid place-items-center px-4 pt-24 pb-16 bg-zinc-50 dark:bg-zinc-950">
      <div className="w-full max-w-2xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ease: SPRING_EASE, duration: 0.6 }}
          className="font-mono text-7xl sm:text-8xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
        >
          4<span className="text-violet-600 dark:text-violet-400">0</span>4
        </motion.p>
        <p className="mt-2 mb-8 font-mono text-sm text-zinc-500 dark:text-zinc-400">
          {"// "}Error: PageNotFound — exit code 404
        </p>

        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xl overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-2.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-950/60">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400" aria-hidden="true" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" aria-hidden="true" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" aria-hidden="true" />
            <span className="ml-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">daga@portfolio: ~</span>
          </div>

          <div className="p-5 font-mono text-sm leading-7 overflow-x-auto">
            {lines.map((line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 + i * LINE_DELAY_S, duration: 0.2 }}
                className={`whitespace-pre ${toneCls("tone" in line ? line.tone : undefined)}`}
              >
                {line.prompt && <span className="text-violet-600 dark:text-violet-400">$ </span>}
                {line.text}
              </motion.p>
            ))}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 + lines.length * LINE_DELAY_S }}
              className="text-zinc-800 dark:text-zinc-200"
            >
              <span className="text-violet-600 dark:text-violet-400">$ </span>
              <span className="inline-block w-2 h-4 align-middle bg-violet-500 animate-pulse" aria-hidden="true" />
            </motion.p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-violet-600 hover:bg-violet-700 text-white font-mono text-sm transition-colors"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            cd ~
          </Link>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(OPEN_COMMAND_PALETTE_EVENT))}
            className="inline-flex items-center gap-2 h-11 px-5 rounded-md border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-400 font-mono text-sm transition-colors"
          >
            <Command className="w-4 h-4" aria-hidden="true" />
            Ctrl + K
          </button>
        </div>
      </div>
    </main>
  );
}
