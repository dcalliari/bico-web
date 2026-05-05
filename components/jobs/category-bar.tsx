"use client";

import { useState } from "react";
import { ArrayCategorias } from "../data/array-de-categorias";

export function Categorias() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <div className="bg-surface sticky top-[57px] z-40 border-b border-outline-variant/30">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex gap-2 py-3 overflow-x-auto scroll-snap-x no-scrollbar">
          {ArrayCategorias.map((cat) => (
            <button
              key={cat.label}
              onClick={() =>
                setActiveCategory(activeCategory === cat.label ? null : cat.label)
              }
              className={`scroll-snap-start shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold label-category transition-all duration-200 ${
                activeCategory === cat.label
                  ? "text-on-primary"
                  : "bg-surface-high text-on-surface-variant hover:bg-surface-highest hover:text-on-surface"
              }`}
              style={
                activeCategory === cat.label
                  ? { background: "#f97316", color: "#ffffff" }
                  : {}
              }
            >
              <span>{cat.emoji}</span>
              {cat.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}