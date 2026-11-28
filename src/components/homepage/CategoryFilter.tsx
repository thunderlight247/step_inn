"use client";
import { motion } from "framer-motion";
import { departments } from "@/data/products";
import type { ActiveDepartment } from "@/context/AppContext";
import DepartmentIcon from "../shared/DepartmentIcon";

type Props = {
  active: ActiveDepartment;
  onChange: (id: ActiveDepartment) => void;
  counts: Record<string, number>;
};

export default function CategoryFilter({ active, onChange, counts }: Props) {
  const options: { id: ActiveDepartment; label: string }[] = [
    { id: "all", label: "All" },
    ...departments.map((d) => ({ id: d.id as ActiveDepartment, label: d.short })),
  ];

  return (
    <div
      role="tablist"
      aria-label="Filter by department"
      className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {options.map((o) => {
        const selected = active === o.id;
        return (
          <button
            key={o.id}
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(o.id)}
            className={`relative isolate flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${
              selected
                ? "border-neutral-900 text-neutral-50"
                : "border-neutral-200/80 text-neutral-600 hover:border-neutral-300 hover:text-neutral-900"
            }`}
          >
            {selected && (
              <motion.span
                layoutId="catalog-filter-pill"
                className="absolute inset-0 -z-10 rounded-full bg-neutral-900"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <DepartmentIcon
              id={o.id}
              sx={{ fontSize: 16 }}
              className={!selected && o.id === "clearance" ? "text-brand-600" : undefined}
            />
            {o.label}
            <span className={`text-xs tabular-nums ${selected ? "text-neutral-400" : "text-neutral-400"}`}>
              {counts[o.id] ?? 0}
            </span>
          </button>
        );
      })}
    </div>
  );
}
