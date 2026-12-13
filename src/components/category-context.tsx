"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { CATEGORIES, type Category } from "@/content/categories";

type CategoryContextValue = {
  category: Category;
  index: number;
  setIndex: (index: number) => void;
};

const CategoryContext = createContext<CategoryContextValue | null>(null);

export function useCategory() {
  const ctx = useContext(CategoryContext);
  if (!ctx) {
    throw new Error("useCategory must be used inside <CategoryProvider>");
  }
  return ctx;
}

/** Share the trade across the planner, pipeline and automation example. */
export function CategoryProvider({ children }: { children: React.ReactNode }) {
  const [index, setIndex] = useState(0);

  const value = useMemo(
    () => ({ category: CATEGORIES[index], index, setIndex }),
    [index],
  );

  return (
    <CategoryContext.Provider value={value}>
      {children}
    </CategoryContext.Provider>
  );
}
