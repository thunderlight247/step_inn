"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import MenuRounded from "@mui/icons-material/MenuRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import PhoneOutlined from "@mui/icons-material/PhoneOutlined";
import PlaceOutlined from "@mui/icons-material/PlaceOutlined";
import { departments } from "@/data/products";
import { business } from "@/data/business";
import { useAppContext, type ActiveDepartment } from "@/context/AppContext";
import DepartmentIcon from "../shared/DepartmentIcon";
import { useLenis, useScrollToSection } from "../shared/SmoothScroll";
import Portal from "../shared/Portal";

/** Left slide-in department menu for tablet/mobile (GrocerGo MobileDrawer pattern). */
export default function MobileDrawer() {
  const [open, setOpen] = useState(false);
  const { activeDepartment, setActiveDepartment } = useAppContext();
  const scrollTo = useScrollToSection();
  const lenis = useLenis();
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    panelRef.current?.focus();
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open, lenis]);

  const go = (id: ActiveDepartment | "location") => {
    setOpen(false);
    if (id === "location") {
      window.setTimeout(() => scrollTo("location"), 50);
      return;
    }
    setActiveDepartment(id);
    window.setTimeout(() => scrollTo("catalog"), 50);
  };

  const items: { id: ActiveDepartment; label: string }[] = [
    { id: "all", label: "All Departments" },
    ...departments.map((d) => ({ id: d.id as ActiveDepartment, label: d.name })),
  ];

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Open departments menu"
        aria-expanded={open}
        className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full text-neutral-700 transition hover:bg-neutral-200/60 active:scale-95 lg:flex"
      >
        <MenuRounded />
      </button>

      <Portal>
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="drawer-overlay"
              className="fixed inset-0 z-[60] bg-neutral-900/40"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.aside
              key="drawer-panel"
              ref={panelRef}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-label="Departments"
              data-lenis-prevent
              className="fixed left-0 top-0 z-[61] flex h-full w-[min(86vw,22rem)] flex-col overflow-y-auto bg-neutral-50 shadow-2xl outline-none"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center justify-between border-b border-neutral-200/60 px-5 py-4">
                <span className="text-lg font-extrabold tracking-tight text-neutral-900">
                  Step <span className="text-brand-600">Inn</span>
                </span>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="rounded-full p-2 text-neutral-500 transition hover:bg-neutral-200/60 hover:text-neutral-900"
                >
                  <CloseRounded />
                </button>
              </div>

              <p className="px-5 pb-2 pt-5 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-neutral-400">
                Departments
              </p>
              <motion.ul
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: 0.1 } } }}
                className="flex flex-col px-3"
              >
                {items.map((it) => (
                  <motion.li key={it.id} variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0 } }}>
                    <button
                      onClick={() => go(it.id)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold transition ${
                        activeDepartment === it.id
                          ? "bg-neutral-200/70 text-neutral-900"
                          : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                      }`}
                    >
                      <DepartmentIcon
                        id={it.id}
                        fontSize="small"
                        className={it.id === "clearance" ? "text-brand-600" : "text-neutral-400"}
                      />
                      {it.label}
                    </button>
                  </motion.li>
                ))}
              </motion.ul>

              <div className="mt-auto space-y-2 border-t border-neutral-200/60 p-5 text-sm">
                <button
                  onClick={() => go("location")}
                  className="flex w-full items-center gap-2 text-neutral-600 transition hover:text-neutral-900"
                >
                  <PlaceOutlined fontSize="small" /> Hours &amp; Location
                </button>
                <a
                  href={`tel:${business.primaryPhone.tel}`}
                  className="flex items-center gap-2 text-neutral-600 transition hover:text-neutral-900"
                >
                  <PhoneOutlined fontSize="small" /> {business.primaryPhone.display}
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
      </Portal>
    </>
  );
}
