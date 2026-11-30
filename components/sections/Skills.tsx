"use client";

import { PointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { SkillCategory } from "@/lib/types";
import { SkillIcon } from "@/components/ui/SkillIcon";
import { SPRING_EASE } from "@/lib/constants";

interface SkillsProps {
  skillCategories: SkillCategory[];
}

const MAX_TILT_DEG = 7;
const LAYER_DEPTHS_PX = [10, 46, 10, 46, 10];
const LAYER_SPANS = [
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-3",
  "lg:col-span-3",
];
const TILT_SPRING = { stiffness: 90, damping: 18, mass: 0.6 };

function toFileName(title: string): string {
  const slug = title
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `${slug}.ts`;
}

function SkillLayer({ category, index }: { category: SkillCategory; index: number }) {
  return (
    <div
      className={`relative ${LAYER_SPANS[index % LAYER_SPANS.length]}`}
      style={{ transform: `translateZ(${LAYER_DEPTHS_PX[index % LAYER_DEPTHS_PX.length]}px)`, transformStyle: "preserve-3d" }}
    >
      {/* Ombre portée : le calque semble flotter au-dessus de la grille */}
      <div
        aria-hidden="true"
        className="absolute inset-3 rounded-lg bg-violet-500/25 blur-xl"
        style={{ transform: "translateZ(-40px)" }}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ ease: SPRING_EASE, duration: 0.6, delay: index * 0.08 }}
        className="relative h-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-sm shadow-lg overflow-hidden"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Barre de fenêtre */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-zinc-950/60">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" aria-hidden="true" />
          <span className="ml-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
            {toFileName(category.title)}
          </span>
        </div>

        <div className="p-5" style={{ transformStyle: "preserve-3d" }}>
          <p className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
            {"// "}
            {category.title} · {category.skills.length}
          </p>
          <p className="mt-1 mb-3 font-mono text-sm text-violet-600 dark:text-violet-400">
            const stack = [
          </p>

          <ul className="flex flex-wrap gap-2 pl-3" style={{ transformStyle: "preserve-3d" }}>
            {category.skills.map((skill) => (
              <li
                key={skill.name}
                className="group/chip transition-transform duration-300 hover:[transform:translateZ(34px)_scale(1.06)]"
              >
                <span className="inline-flex items-center gap-2 rounded-md border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 px-2.5 py-1.5 font-mono text-xs text-zinc-700 dark:text-zinc-200 shadow-xs transition-colors group-hover/chip:border-violet-500 group-hover/chip:text-violet-700 dark:group-hover/chip:text-violet-300 group-hover/chip:shadow-lg group-hover/chip:shadow-violet-500/30">
                  <SkillIcon name={skill.name} className="w-3.5 h-3.5 shrink-0" />
                  {skill.name}
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-3 font-mono text-sm text-violet-600 dark:text-violet-400">
            ] as const;
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default function Skills({ skillCategories }: SkillsProps) {
  const categories = skillCategories.filter(
    (c) => c.skills?.length > 0 && c.title.trim().length > 0
  );
  const totalSkills = categories.reduce((sum, c) => sum + c.skills.length, 0);

  const prefersReducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(useTransform(pointerX, [-1, 1], [-MAX_TILT_DEG, MAX_TILT_DEG]), TILT_SPRING);
  const rotateX = useSpring(useTransform(pointerY, [-1, 1], [MAX_TILT_DEG, -MAX_TILT_DEG]), TILT_SPRING);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    pointerY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const resetTilt = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section id="skills" className="py-28 bg-zinc-50 dark:bg-zinc-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ ease: SPRING_EASE, duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400 mb-3">
            Compétences
          </p>
          <h2 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Ce que je maîtrise
          </h2>
          <p className="mt-4 font-mono text-sm text-zinc-500 dark:text-zinc-400">
            <span className="text-violet-600 dark:text-violet-400">$</span> stack --list
            <span className="text-zinc-400 dark:text-zinc-500"> → {totalSkills} technologies, {categories.length} couches</span>
          </p>
        </motion.div>

        {/* Scène 3D : la souris incline l'ensemble des couches */}
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
          style={{ perspective: "1600px" }}
        >
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-6 gap-6"
            style={{
              rotateX: prefersReducedMotion ? 0 : rotateX,
              rotateY: prefersReducedMotion ? 0 : rotateY,
              transformStyle: "preserve-3d",
            }}
          >
            {categories.map((category, index) => (
              <SkillLayer key={category.title} category={category} index={index} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
