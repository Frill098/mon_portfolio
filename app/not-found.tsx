import type { Metadata } from "next";
import { NotFoundTerminal } from "@/components/layout/NotFoundTerminal";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <NotFoundTerminal />;
}
