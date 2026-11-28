"use client";
import { motion } from "framer-motion";
import { departments } from "@/data/products";
import { useAppContext, type ActiveDepartment } from "@/context/AppContext";
import { useScrollToSection } from "../shared/SmoothScroll";

/** Category quick-links row under the main navbar (desktop). */
export default function Links() {
  const { activeDepartment, setActiveDepartment } = useAppContext();
  const scrollTo = useScrollToSection();

  const go = (id: ActiveDepartment) => {
    setActiveDepartment(id);
    scrollTo("catalog");
  };

  const items: { id: ActiveDepartment; label: string }[] = [
    { id: "all", label: "All Departments" },
    ...departments.map((d) => ({ id: d.id as ActiveDepartment, label: d.short })),
  ];

  return (
    <motion.ul
      initial="hidden"
      animate="show"
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } } }}
      className="flex h-full items-center gap-1 overflow-x-auto text-[0.8rem] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {items.map((it) => {
        const active = activeDepartment === it.id;
        return (
          <motion.li
            key={it.id}
            variants={{ hidden: { opacity: 0, y: -6 }, show: { opacity: 1, y: 0 } }}
            className="relative"
          >
            <button
              onClick={() => go(it.id)}
              aria-current={active ? "true" : undefined}
              className={`relative isolate whitespace-nowrap rounded-full px-3.5 py-1.5 font-semibold transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600 ${
                active
                  ? "text-neutral-900"
                  : it.id === "clearance"
                    ? "text-brand-600 hover:text-brand-700"
                    : "text-neutral-500 hover:text-neutral-900"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="nav-active-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-neutral-200/70"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              {it.label}
            </button>
          </motion.li>
        );
      })}
    </motion.ul>
  );
}
