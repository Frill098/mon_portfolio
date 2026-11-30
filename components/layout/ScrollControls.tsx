"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowDown, ArrowUp, Command } from "lucide-react";
import { OPEN_COMMAND_PALETTE_EVENT } from "@/components/layout/CommandPalette";

const SHOW_TOP_AFTER_PX = 400;
const BOTTOM_THRESHOLD_PX = 200;

const buttonCls =
  "grid h-11 w-11 place-items-center rounded-full border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 text-zinc-700 dark:text-zinc-200 shadow-lg backdrop-blur-sm hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-400 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-violet-500 transition-colors";

// Barre de progression de lecture + boutons « haut », « bas » et palette de commandes
export function ScrollControls() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  const [canGoUp, setCanGoUp] = useState(false);
  const [canGoDown, setCanGoDown] = useState(true);

  useEffect(() => {
    const update = () => {
      const { scrollY, innerHeight } = window;
      const pageHeight = document.documentElement.scrollHeight;
      setCanGoUp(scrollY > SHOW_TOP_AFTER_PX);
      setCanGoDown(scrollY + innerHeight < pageHeight - BOTTOM_THRESHOLD_PX);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scrollTo = (top: number) => window.scrollTo({ top, behavior: "smooth" });

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-violet-500 via-fuchsia-500 to-sky-500"
        style={{ scaleX: progress }}
      />

      <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-center gap-2">
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event(OPEN_COMMAND_PALETTE_EVENT))}
          aria-label="Ouvrir la palette de commandes (Ctrl + K)"
          title="Palette de commandes (Ctrl + K)"
          className={buttonCls}
        >
          <Command className="h-4 w-4" aria-hidden="true" />
        </button>
        <AnimatePresence initial={false}>
          {canGoUp && (
            <motion.button
              key="up"
              type="button"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              onClick={() => scrollTo(0)}
              aria-label="Remonter tout en haut"
              title="Tout en haut"
              className={buttonCls}
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </motion.button>
          )}
          {canGoDown && (
            <motion.button
              key="down"
              type="button"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              onClick={() => scrollTo(document.documentElement.scrollHeight)}
              aria-label="Descendre tout en bas"
              title="Tout en bas"
              className={buttonCls}
            >
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
