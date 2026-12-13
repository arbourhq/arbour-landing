"use client";

import { ChevronDown } from "lucide-react";
import { CATEGORIES } from "@/content/categories";
import { useCategory } from "@/components/category-context";

export function CategorySelect() {
  const { category, index, setIndex } = useCategory();
  return (
    <span className="relative inline-flex items-baseline gap-1 whitespace-nowrap font-semibold text-bottle underline decoration-bottle/40 underline-offset-4 hover:decoration-bottle">
      <span aria-hidden>
        {category.name === "Bands & DJs"
          ? "bands & DJs"
          : category.name === "Cake"
            ? "cake makers"
            : category.name.toLowerCase()}
      </span>
      <ChevronDown
        aria-hidden
        size="0.85em"
        strokeWidth={2.5}
        className="self-center"
      />
      <select
        aria-label="Vendor category"
        value={index}
        className="absolute inset-x-0 top-1/2 h-11 w-full -translate-y-1/2 cursor-pointer opacity-0"
        onChange={(event) => setIndex(Number(event.target.value))}
      >
        {CATEGORIES.map((c, i) => (
          <option key={c.name} value={i}>
            {c.name}
          </option>
        ))}
      </select>
    </span>
  );
}
