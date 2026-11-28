"use client";
import { motion } from "framer-motion";
import { departments, products } from "@/data/products";
import { useAppContext, type ActiveDepartment } from "@/context/AppContext";
import DepartmentIcon from "../shared/DepartmentIcon";
import { useScrollToSection } from "../shared/SmoothScroll";

/** Department buttons grid — Step Inn's version of GrocerGo's "Sections" row. */
export default function Sections() {
  const { activeDepartment, setActiveDepartment } = useAppContext();
  const scrollTo = useScrollToSection();

  const counts = products.reduce<Record<string, number>>((acc, p) => {
    acc[p.department] = (acc[p.department] ?? 0) + 1;
    return acc;
  }, {});

  const go = (id: ActiveDepartment) => {
    setActiveDepartment(id);
    scrollTo("catalog");
  };

  return (
    <section id="departments" aria-labelledby="departments-title" className="mx-auto w-full max-w-[1440px] px-8 pt-20 lg:pt-14 md:px-4 md:pt-10">
      <div className="flex items-end justify-between gap-6 md:flex-col md:items-start md:gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-400">Departments</p>
          <h2 id="departments-title" className="mt-2 text-display-sm font-extrabold text-neutral-900">
            Shop by aisle
          </h2>
        </div>
        <p className="max-w-[40ch] text-sm leading-relaxed text-neutral-500">
          Seven departments in one building — pick one to jump straight to it in the catalog.
        </p>
      </div>

      <motion.ul
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
        className="mt-8 grid grid-cols-7 gap-3 xl:grid-cols-4 md:grid-cols-2"
      >
        {departments.map((d) => {
          const active = activeDepartment === d.id;
          const clearance = d.id === "clearance";
          return (
            <motion.li
              key={d.id}
              variants={{
                hidden: { opacity: 0, y: 18 },
                show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
              }}
            >
              <button
                onClick={() => go(d.id)}
                aria-pressed={active}
                className={`group flex h-full w-full flex-col items-start gap-4 rounded-3xl border p-5 text-left transition duration-300 ease-out-expo hover:-translate-y-1 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 md:p-4 ${
                  active
                    ? "border-neutral-900 bg-neutral-900 text-neutral-50"
                    : "border-neutral-200/60 bg-neutral-50 hover:border-neutral-300 hover:shadow-[0_16px_40px_-24px_rgb(23_23_23/0.35)]"
                }`}
              >
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 ease-out-expo group-hover:scale-105 ${
                    active
                      ? "bg-neutral-800 text-neutral-50"
                      : clearance
                        ? "bg-brand-50 text-brand-600"
                        : "bg-neutral-100 text-neutral-700"
                  }`}
                >
                  <DepartmentIcon id={d.id} />
                </span>
                <span>
                  <span className={`block text-sm font-bold leading-snug ${active ? "text-neutral-50" : "text-neutral-900"}`}>
                    {d.name}
                  </span>
                  <span className={`mt-1 block text-xs ${active ? "text-neutral-400" : "text-neutral-500"}`}>
                    {counts[d.id] ?? 0} products
                  </span>
                </span>
              </button>
            </motion.li>
          );
        })}
      </motion.ul>
    </section>
  );
}
