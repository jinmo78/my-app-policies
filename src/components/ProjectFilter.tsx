"use client";

import { useState, type ReactNode } from "react";
import { categories, type Category } from "@/lib/portfolio";
import type { Dictionary } from "@/lib/dictionary";

type Props = {
  labels: Dictionary["site"]["categories"];
  title: string;
  items: { id: string; group: Category; card: ReactNode }[];
};

export default function ProjectFilter({labels, title, items}: Props) {
  const [choice, select] = useState<Category | "all">("all");
  const visible = items.filter(item => choice === "all" || item.group === choice);
  return <>
    <div className="filters" role="group" aria-label={title}>
      {(["all", ...categories] as const).map(key =>
        <button key={key} aria-pressed={key === choice} onClick={() => select(key)}>
          {labels[key]}
        </button>
      )}
    </div>
    <ul className="projects" aria-live="polite">
      {visible.map(item => <li key={item.id}>{item.card}</li>)}
    </ul>
  </>;
}
